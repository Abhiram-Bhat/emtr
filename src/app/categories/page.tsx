'use client';

import Link from 'next/link';
import { ArrowRight, Zap, Users, Star, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { aiTools, categories } from '@/data/ai-tools';

export default function CategoriesPage() {
  const categoryStats = categories.map(category => {
    const categoryTools = aiTools.filter(tool => tool.category === category);
    const avgRating = categoryTools.reduce((sum, tool) => sum + tool.rating, 0) / categoryTools.length;
    const totalUsers = categoryTools.reduce((sum, tool) => {
      if (!tool.userCount) return sum;
      const num = parseFloat(tool.userCount.replace(/[^\d.]/g, ''));
      if (tool.userCount.includes('K')) return sum + (num * 1000);
      if (tool.userCount.includes('M')) return sum + (num * 1000000);
      if (tool.userCount.includes('B')) return sum + (num * 1000000000);
      return sum + num;
    }, 0);

    return {
      category,
      toolCount: categoryTools.length,
      avgRating: avgRating.toFixed(1),
      totalUsers: totalUsers > 1000000 ? `${(totalUsers / 1000000).toFixed(1)}M+` : 
                 totalUsers > 1000 ? `${(totalUsers / 1000).toFixed(1)}K+` : 
                 `${totalUsers}+`,
      topTools: categoryTools
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3)
    };
  });

  const featuredCategories = categoryStats.filter(stat => stat.toolCount >= 4);
  const emergingCategories = categoryStats
    .filter(stat => {
      const categoryTools = aiTools.filter(tool => tool.category === stat.category);
      return categoryTools.some(tool => tool.yearFounded >= 2023);
    })
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            AI Tool Categories
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Explore AI tools organized by category. From text generation to video creation, 
            find the perfect AI tools for your specific needs.
          </p>
        </div>

        {/* Featured Categories */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-8">
            <Star className="w-5 h-5 text-violet-600 dark:text-violet-400" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Featured Categories
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCategories.map((stat) => (
              <Card key={stat.category} className="group hover:shadow-xl transition-all duration-300 border-slate-200 dark:border-slate-700 overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/20 dark:to-purple-900/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Zap className="w-8 h-8 text-violet-600 dark:text-violet-400" />
                    </div>
                    <Badge variant="secondary" className="text-sm">
                      {stat.toolCount} tools
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                    {stat.category}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">
                    Discover {stat.toolCount} AI tools in {stat.category.toLowerCase()}, 
                    rated {stat.avgRating} on average by {stat.totalUsers} users.
                  </p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{stat.avgRating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{stat.totalUsers}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-400">Popular tools:</p>
                    <div className="flex flex-wrap gap-1">
                      {stat.topTools.map((tool) => (
                        <Badge key={tool.id} variant="outline" className="text-xs">
                          {tool.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button className="w-full group-hover:bg-violet-600 transition-colors" asChild>
                    <Link href={`/categories/${stat.category.toLowerCase().replace(' ', '-')}`}>
                      Explore {stat.category}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Emerging Categories */}
        {emergingCategories.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Emerging Categories
              </h2>
              <Badge variant="secondary" className="text-sm">New & Trending</Badge>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {emergingCategories.map((stat) => (
                <Card key={stat.category} className="group hover:shadow-lg transition-all duration-300 border-emerald-200 dark:border-emerald-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900/20 dark:to-teal-900/20 flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <Badge variant="outline" className="text-xs border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">
                        Trending
                      </Badge>
                    </div>
                    
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {stat.category}
                    </h3>
                    
                    <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">
                      {stat.toolCount} innovative tools with cutting-edge AI technology
                    </p>
                    
                    <Button variant="outline" className="w-full group-hover:border-emerald-300 group-hover:text-emerald-600 dark:group-hover:border-emerald-700 dark:group-hover:text-emerald-400 transition-colors" asChild>
                      <Link href={`/categories/${stat.category.toLowerCase().replace(' ', '-')}`}>
                        Discover New Tools
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* All Categories Grid */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
            All Categories
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categoryStats.map((stat) => (
              <Link key={stat.category} href={`/categories/${stat.category.toLowerCase().replace(' ', '-')}`}>
                <Card className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:border-violet-200 dark:hover:border-violet-800 cursor-pointer group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/20 dark:to-purple-900/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Zap className="w-8 h-8 text-violet-600 dark:text-violet-400" />
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{stat.category}</h3>
                  <div className="flex items-center justify-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <span>{stat.toolCount} tools</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span>{stat.avgRating}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl text-violet-100 mb-8 max-w-2xl mx-auto">
            Browse all our AI tools or explore by specific features and use cases
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="rounded-full px-8 py-3 text-base" asChild>
              <Link href="/tools">
                Browse All Tools
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 py-3 text-base border-white text-white hover:bg-white hover:text-violet-600">
              Submit Your Tool
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}