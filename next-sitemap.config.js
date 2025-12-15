/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  generateRobotsTxt: true,
  exclude: ['/api/*'],
  alternateRefs: [
    {
      href: 'http://localhost:3000/en',
      hreflang: 'en',
    },
    {
      href: 'http://localhost:3000/vi',
      hreflang: 'vi',
    },
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
};

