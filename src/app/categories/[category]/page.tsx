'use client';

import { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Search, Star, ExternalLink, Filter, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { aiTools, categories } from '@/data/ai-tools';
import type { AITool } from '@/data/ai-tools';

export default function CategoryPage() {
  const params = useParams();
  const router = useRouter();
  const categorySlug = params.category as string;
  
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<string>('rating');
  const [selectedPricing, setSelectedPricing] = useState<string>('all');

  // Convert slug back to category name
  const categoryName = categorySlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  
  const categoryTools = useMemo(() => {
    return aiTools.filter(tool => tool.category === categoryName);
  }, [categoryName]);

  const filteredAndSortedTools = useMemo(() => {
    let filtered = categoryTools.filter(tool => {
      const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tool.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesPricing = selectedPricing === 'all' || tool.pricing === selectedPricing;
      
      return matchesSearch && matchesPricing;
    });

    // Sort tools
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'newest':
          return b.yearFounded - a.yearFounded;
        case 'users':
          const getUserCount = (count?: string) => {
            if (!count) return 0;
            const num = parseFloat(count.replace(/[^\d.]/g, ''));
            if (count.includes('K')) return num * 1000;
            if (count.includes('M')) return num * 1000000;
            if (count.includes('B')) return num * 1000000000;
            return num;
          };
          return getUserCount(b.userCount) - getUserCount(a.userCount);
        default:
          return 0;
      }
    });

    return filtered;
  }, [categoryTools, searchTerm, sortBy, selectedPricing]);

  const categoryStats = useMemo(() => {
    if (categoryTools.length === 0) return null;
    
    const avgRating = categoryTools.reduce((sum, tool) => sum + tool.rating, 0) / categoryTools.length;
    const totalUsers = categoryTools.reduce((sum, tool) => {
      if (!tool.userCount) return sum;
      const num = parseFloat(tool.userCount.replace(/[^\d.]/g, ''));
      if (tool.userCount.includes('K')) return sum + (num * 1000);
      if (tool.userCount.includes('M')) return sum + (num * 1000000);
      if (tool.userCount.includes('B')) return sum + (num * 1000000000);
      return sum + num;
    }, 0);

    const pricingBreakdown = categoryTools.reduce((acc, tool) => {
      acc[tool.pricing] = (acc[tool.pricing] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      avgRating: avgRating.toFixed(1),
      totalUsers: totalUsers > 1000000 ? `${(totalUsers / 1000000).toFixed(1)}M+` : 
                 totalUsers > 1000 ? `${(totalUsers / 1000).toFixed(1)}K+` : 
                 `${totalUsers}+`,
      pricingBreakdown
    };
  }, [categoryTools]);

  if (!categories.includes(categoryName)) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Category not found
          </h1>
          <Button onClick={() => router.push('/categories')} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Categories
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => router.push('/categories')}
            className="text-slate-600 dark:text-slate-400 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Categories
          </Button>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                {categoryName}
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                {categoryTools.length} AI tools for {categoryName.toLowerCase()}
              </p>
            </div>
            
            {categoryStats && (
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{categoryStats.avgRating} avg rating</span>
                </div>
                <div className="text-slate-600 dark:text-slate-400">
                  {categoryStats.totalUsers} total users
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Pricing Breakdown */}
        {categoryStats && (
          <Card className="mb-8 bg-white dark:bg-slate-800">
            <CardContent className="p-6">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Pricing Breakdown</h3>
              <div className="flex flex-wrap gap-4">
                {Object.entries(categoryStats.pricingBreakdown).map(([pricing, count]) => (
                  <div key={pricing} className="flex items-center gap-2">
                    <Badge 
                      variant={pricing === 'free' ? 'default' : pricing === 'freemium' ? 'secondary' : 'outline'}
                    >
                      {pricing.charAt(0).toUpperCase() + pricing.slice(1)}
                    </Badge>
                    <span className="text-sm text-slate-600 dark:text-slate-400">({count})</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search and Filters */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 mb-8 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder={`Search ${categoryName.toLowerCase()} tools...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-3">
              <Select value={selectedPricing} onValueChange={setSelectedPricing}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Pricing" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Pricing</SelectItem>
                  <SelectItem value="free">Free</SelectItem>
                  <SelectItem value="freemium">Freemium</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="enterprise">Enterprise</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="users">Most Users</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4">
            <span className="text-sm text-slate-600 dark:text-slate-400">
              {filteredAndSortedTools.length} tools found
            </span>
          </div>
        </div>

        {/* Tools Grid */}
        {filteredAndSortedTools.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <Search className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                No tools found
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Try adjusting your search terms or filters
              </p>
              <Button onClick={() => {
                setSearchTerm('');
                setSelectedPricing('all');
              }} variant="outline">
                Clear Filters
              </Button>
            </div>
          </div>
        )}

        {/* Related Categories */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
            Related Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories
              .filter(cat => cat !== categoryName)
              .slice(0, 8)
              .map((category) => (
                <Link key={category} href={`/categories/${category.toLowerCase().replace(' ', '-')}`}>
                  <Card className="p-4 text-center hover:shadow-lg transition-all duration-300 hover:border-violet-200 dark:hover:border-violet-800 cursor-pointer">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/20 dark:to-purple-900/20 flex items-center justify-center">
                      <span className="text-sm font-bold text-violet-600 dark:text-violet-400">
                        {category.charAt(0)}
                      </span>
                    </div>
                    <h3 className="font-medium text-slate-900 dark:text-white text-sm">{category}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      {aiTools.filter(tool => tool.category === category).length} tools
                    </p>
                  </Card>
                </Link>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function ToolCard({ tool }: { tool: AITool }) {
  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-slate-200 dark:border-slate-700 overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/20 dark:to-purple-900/20 flex items-center justify-center">
              <span className="text-lg font-bold text-violet-600 dark:text-violet-400">
                {tool.name.charAt(0)}
              </span>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                {tool.name}
              </h3>
              <Badge variant="secondary" className="text-xs mt-1">
                {tool.subcategory}
              </Badge>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{tool.rating}</span>
          </div>
        </div>
        
        <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-3">
          {tool.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {tool.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
          {tool.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{tool.tags.length - 3}
            </Badge>
          )}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-2">
            <Badge 
              variant={tool.pricing === 'free' ? 'default' : tool.pricing === 'freemium' ? 'secondary' : 'outline'}
              className="text-xs"
            >
              {tool.pricing}
            </Badge>
            {tool.userCount && (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {tool.userCount}
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" asChild>
              <Link href={`/tools/${tool.id}`}>
                View Details
              </Link>
            </Button>
            <Button size="sm" variant="ghost" asChild>
              <a href={tool.website} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}