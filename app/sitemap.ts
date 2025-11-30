export default function sitemap() {
    const baseUrl = 'https://www.yamatoseikaarai.com'
  
    return [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 1,
      }
    ]
  }
  