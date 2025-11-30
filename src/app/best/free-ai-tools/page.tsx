'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Star, ExternalLink, Filter, ArrowUpDown, Zap, Shield, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { aiTools } from '@/data/ai-tools';
import type { AITool } from '@/data/ai-tools';

export default function BestFreeToolsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<string>('rating');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const freeTools = useMemo(() => {
    return aiTools.filter(tool => tool.pricing === 'free' || tool.pricing === 'freemium');
  }, []);

  const filteredAndSortedTools = useMemo(() => {
    let filtered = freeTools.filter(tool => {
      const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tool.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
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
  }, [freeTools, searchTerm, sortBy, selectedCategory]);

  const categories = useMemo(() => {
    const cats = new Set(freeTools.map(tool => tool.category));
    return Array.from(cats);
  }, [freeTools]);

  const topFreeTools = filteredAndSortedTools.slice(0, 6);
  const freemiumTools = filteredAndSortedTools.filter(tool => tool.pricing === 'freemium');
  const completelyFreeTools = filteredAndSortedTools.filter(tool => tool.pricing === 'free');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <Badge variant="secondary" className="text-sm">Free Tools</Badge>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Best Free AI Tools
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Discover the best free AI tools that won't cost you a dime. From completely free 
            solutions to powerful freemium plans with generous free tiers.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center p-6">
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">
              {freeTools.length}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Free Tools</div>
          </Card>
          <Card className="text-center p-6">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              {completelyFreeTools.length}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Completely Free</div>
          </Card>
          <Card className="text-center p-6">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-2">
              {freemiumTools.length}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Freemium</div>
          </Card>
          <Card className="text-center p-6">
            <div className="text-2xl font-bold text-violet-600 dark:text-violet-400 mb-2">
              {(filteredAndSortedTools.reduce((sum, tool) => sum + tool.rating, 0) / filteredAndSortedTools.length || 0).toFixed(1)}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Avg Rating</div>
          </Card>
        </div>

        {/* Top Free Tools */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
            Top Rated Free Tools
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topFreeTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 mb-8 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder="Search free AI tools..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-3">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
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
              {filteredAndSortedTools.length} free tools found
            </span>
          </div>
        </div>

        {/* All Free Tools */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
            All Free Tools
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* No Results */}
        {filteredAndSortedTools.length === 0 && (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <Search className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                No free tools found
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Try adjusting your search terms or filters
              </p>
              <Button onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }} variant="outline">
                Clear Filters
              </Button>
            </div>
          </div>
        )}

        {/* CTA */}
        <section className="mt-16 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Need More Advanced Features?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Explore our premium tools with advanced features, higher limits, and priority support
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="rounded-full px-8 py-3 text-base" asChild>
              <Link href="/tools?pricing=paid">
                View Premium Tools
                <DollarSign className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 py-3 text-base border-white text-white hover:bg-white hover:text-emerald-600" asChild>
              <Link href="/categories">Browse Categories</Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

function ToolCard({ tool }: { tool: AITool }) {
  const isCompletelyFree = tool.pricing === 'free';
  
  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-slate-200 dark:border-slate-700 overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900/20 dark:to-teal-900/20 flex items-center justify-center">
              <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {tool.name.charAt(0)}
              </span>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {tool.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">
                  {tool.category}
                </Badge>
                {isCompletelyFree && (
                  <Badge variant="default" className="text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400">
                    <Shield className="w-3 h-3 mr-1" />
                    Free Forever
                  </Badge>
                )}
              </div>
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
              variant={isCompletelyFree ? 'default' : 'secondary'}
              className="text-xs"
            >
              {isCompletelyFree ? 'Free' : 'Freemium'}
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