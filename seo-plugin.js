// Build-time SEO: default meta + clinic schema in index.html, per-page HTML (correct title/description
// for Google and social previews without running JavaScript), sitemap.xml and robots.txt.
import fs from 'fs'
import path from 'path'
import { ROUTES, PRIORITY, SITE_URL, DEFAULT_IMAGE, clinicSchema } from './src/seo-routes.js'

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://rnigtfljqgsqucnwuofj.supabase.co'

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') }

function headTags({ title, description, url, image = DEFAULT_IMAGE, type = 'website' }) {
  return `<title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:site_name" content="Mind Motion Matrix" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:type" content="${type}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${esc(image)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${esc(image)}" />`
}

const MARK = /<!--SEO-->[\s\S]*?<!--\/SEO-->/

function withHead(html, tags, extraJsonLd) {
  let out = html.replace(MARK, `<!--SEO-->\n    ${tags}\n    <!--/SEO-->`)
  if (extraJsonLd) out = out.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(extraJsonLd)}</script>\n  </head>`)
  return out
}

async function fetchRows(table, query, key) {
  if (!key) return []
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, { headers: { apikey: key, Authorization: `Bearer ${key}` } })
    return r.ok ? await r.json() : []
  } catch { return [] }
}

function anonKey() {
  if (process.env.VITE_SUPABASE_ANON_KEY) return process.env.VITE_SUPABASE_ANON_KEY
  try {
    const src = fs.readFileSync(path.resolve('src/lib/supabase.js'), 'utf8')
    return (src.match(/ANON_KEY\s*\|\|\s*'([^']+)'/) || [])[1]
  } catch { return undefined }
}

export default function seoPlugin() {
  let outDir = 'dist'
  return {
    name: 'mmm-seo',
    configResolved(c) { outDir = c.build.outDir },
    transformIndexHtml(html) {
      const home = ROUTES['/']
      html = html.replace(/<title>[\s\S]*?<\/title>\s*/, '').replace(/\s*<meta name="description"[^>]*>/, '').replace(/\s*<meta name="keywords"[^>]*>/, '')
      return html.replace('</head>', `  <!--SEO-->\n    ${headTags({ ...home, url: SITE_URL + '/' })}\n    <!--/SEO-->\n    <meta name="robots" content="index, follow, max-image-preview:large" />\n    <script type="application/ld+json">${JSON.stringify(clinicSchema())}</script>\n  </head>`)
    },
    async closeBundle() {
      const indexPath = path.resolve(outDir, 'index.html')
      if (!fs.existsSync(indexPath)) return
      const base = fs.readFileSync(indexPath, 'utf8')
      const today = new Date().toISOString().slice(0, 10)
      const urls = []
      const key = anonKey()

      // FAQ schema from the live FAQ list
      const faqs = await fetchRows('faqs', 'select=question,answer&visible=eq.true&order=sort_order', key)
      const faqLd = faqs.length ? {
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
      } : null

      for (const [route, meta] of Object.entries(ROUTES)) {
        const url = SITE_URL + (route === '/' ? '/' : route)
        urls.push({ loc: url, priority: PRIORITY[route] || '0.4' })
        if (route === '/') continue
        const html = withHead(base, headTags({ ...meta, url }), route === '/faq' ? faqLd : null)
        fs.writeFileSync(path.resolve(outDir, route.slice(1) + '.html'), html)
      }

      // Blog posts
      const posts = await fetchRows('blog_posts', 'select=slug,title,excerpt,content,cover_image,published_at,updated_at&published=eq.true', key)
      if (posts.length) fs.mkdirSync(path.resolve(outDir, 'blog'), { recursive: true })
      for (const p of posts) {
        if (!p.slug) continue
        const url = `${SITE_URL}/blog/${encodeURIComponent(p.slug)}`
        const safe = /^[a-z0-9-]+$/i.test(p.slug)
        const text = String(p.excerpt || p.content || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 155)
        const article = {
          '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: text,
          image: p.cover_image || DEFAULT_IMAGE, datePublished: p.published_at, dateModified: p.updated_at || p.published_at,
          author: { '@type': 'Person', name: 'Dr. Kirthi Kakade', url: SITE_URL + '/about' },
          publisher: { '@type': 'Organization', name: 'Mind Motion Matrix', logo: { '@type': 'ImageObject', url: DEFAULT_IMAGE } },
          mainEntityOfPage: url,
        }
        const html = withHead(base, headTags({ title: `${p.title} | Dr. Kirthi Kakade — Mind Motion Matrix`, description: text, url, image: p.cover_image || DEFAULT_IMAGE, type: 'article' }), article)
        if (safe) fs.writeFileSync(path.resolve(outDir, 'blog', p.slug + '.html'), html)
        urls.push({ loc: url, priority: '0.6', lastmod: (p.updated_at || p.published_at || '').slice(0, 10) })
      }

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        urls.map(u => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod || today}</lastmod><priority>${u.priority}</priority></url>`).join('\n') +
        `\n</urlset>\n`
      fs.writeFileSync(path.resolve(outDir, 'sitemap.xml'), sitemap)
      fs.writeFileSync(path.resolve(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
      console.log(`[seo] ${urls.length} URLs in sitemap, ${faqs.length} FAQs, ${posts.length} blog posts`)
    },
  }
}
