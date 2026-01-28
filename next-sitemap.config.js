/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.saarthisangha.com/',
  generateRobotsTxt: true,
  sitemapSize: 7000,
  changefreq: 'daily',
  priority: 0.7,
  exclude: ['/admin/*', '/professional/*'], // Optional
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' }
    ],
    additionalSitemaps: [
      'https://www.saarthisangha.com/blog-sitemap.xml',
    ],
  },
}
