'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Star, ExternalLink, Filter, Grid, List, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { aiTools, categories, pricingTypes } from '@/data/ai-tools';
import type { AITool } from '@/data/ai-tools';

export default function ToolsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPricing, setSelectedPricing] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

  const allFeatures = useMemo(() => {
    const features = new Set<string>();
    aiTools.forEach(tool => tool.features.forEach(feature => features.add(feature)));
    return Array.from(features);
  }, []);

  const filteredAndSortedTools = useMemo(() => {
    let filtered = aiTools.filter(tool => {
      const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           tool.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
      const matchesPricing = selectedPricing === 'all' || tool.pricing === selectedPricing;
      const matchesFeatures = selectedFeatures.length === 0 || 
                              selectedFeatures.some(feature => tool.features.includes(feature));
      
      return matchesSearch && matchesCategory && matchesPricing && matchesFeatures;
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
  }, [searchTerm, selectedCategory, selectedPricing, sortBy, selectedFeatures]);

  const toggleFeature = (feature: string) => {
    setSelectedFeatures(prev => 
      prev.includes(feature) 
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    );
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedPricing('all');
    setSelectedFeatures([]);
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            AI Tools Directory
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            Discover and explore {aiTools.length} AI tools across {categories.length} categories
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 mb-8 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder="Search tools by name, description, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12"
              />
            </div>

            {/* Desktop Filters */}
            <div className="hidden lg:flex gap-3">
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

              <Select value={selectedPricing} onValueChange={setSelectedPricing}>
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Pricing" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Pricing</SelectItem>
                  {pricingTypes.map(pricing => (
                    <SelectItem key={pricing} value={pricing}>
                      {pricing.charAt(0).toUpperCase() + pricing.slice(1)}
                    </SelectItem>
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

            {/* Mobile Filters & View Controls */}
            <div className="flex gap-2">
              {/* Mobile Filter Sheet */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon" className="lg:hidden">
                    <Filter className="w-4 h-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  
                  <div className="space-y-6 mt-6">
                    <div>
                      <label className="text-sm font-medium mb-3 block">Category</label>
                      <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          {categories.map(category => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-3 block">Pricing</label>
                      <Select value={selectedPricing} onValueChange={setSelectedPricing}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Pricing</SelectItem>
                          {pricingTypes.map(pricing => (
                            <SelectItem key={pricing} value={pricing}>
                              {pricing.charAt(0).toUpperCase() + pricing.slice(1)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-3 block">Sort By</label>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="rating">Rating</SelectItem>
                          <SelectItem value="name">Name</SelectItem>
                          <SelectItem value="newest">Newest</SelectItem>
                          <SelectItem value="users">Most Users</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-3 block">Features</label>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {allFeatures.slice(0, 10).map(feature => (
                          <div key={feature} className="flex items-center space-x-2">
                            <Checkbox
                              id={feature}
                              checked={selectedFeatures.includes(feature)}
                              onCheckedChange={() => toggleFeature(feature)}
                            />
                            <label htmlFor={feature} className="text-sm">{feature}</label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button onClick={clearFilters} variant="outline" className="w-full">
                      Clear Filters
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>

              {/* View Mode Toggle */}
              <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="px-3"
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="px-3"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm text-slate-600 dark:text-slate-400">
              {filteredAndSortedTools.length} tools found
            </span>
            {(selectedCategory !== 'all' || selectedPricing !== 'all' || selectedFeatures.length > 0) && (
              <Button variant="ghost" size="sm" onClick={clearFilters} className="text-slate-500 hover:text-slate-700">
                Clear all filters
              </Button>
            )}
          </div>
        </div>

        {/* Tools Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAndSortedTools.map((tool) => (
              <ToolListItem key={tool.id} tool={tool} />
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredAndSortedTools.length === 0 && (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <Search className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                No tools found
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Try adjusting your search terms or filters
              </p>
              <Button onClick={clearFilters} variant="outline">
                Clear Filters
              </Button>
            </div>
          </div>
        )}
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
                {tool.category}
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
                {tool.userCount} users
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

function ToolListItem({ tool }: { tool: AITool }) {
  return (
    <Card className="hover:shadow-lg transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/20 dark:to-purple-900/20 flex items-center justify-center flex-shrink-0">
            <span className="text-xl font-bold text-violet-600 dark:text-violet-400">
              {tool.name.charAt(0)}
            </span>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white text-lg mb-1">
                  {tool.name}
                </h3>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <Badge variant="secondary">{tool.category}</Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{tool.rating}</span>
                  </div>
                  {tool.userCount && (
                    <span>{tool.userCount} users</span>
                  )}
                  <Badge 
                    variant={tool.pricing === 'free' ? 'default' : tool.pricing === 'freemium' ? 'secondary' : 'outline'}
                    className="text-xs"
                  >
                    {tool.pricing}
                  </Badge>
                </div>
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
            
            <p className="text-slate-600 dark:text-slate-300 mb-3">
              {tool.description}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {tool.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}