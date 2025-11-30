import { MetadataRoute } from 'next'
import { aiTools, categories } from '@/data/ai-tools'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ai-tools-hub.vercel.app'

  // Basic pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/categories`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/best/free-ai-tools`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
  ]

  // Category pages
  const categoryPages = categories.map(category => ({
    url: `${baseUrl}/categories/${category.toLowerCase().replace(' ', '-')}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  // Tool detail pages
  const toolPages = aiTools.map(tool => ({
    url: `${baseUrl}/tools/${tool.id}`,
    lastModified: new Date(tool.lastUpdated),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...categoryPages, ...toolPages]
}