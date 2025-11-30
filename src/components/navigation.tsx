'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X, Sparkles, Zap, Code, Image, Music, Video, PenTool, Settings, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/theme-toggle';

const navigation = [
  { name: 'Home', href: '/', icon: Sparkles },
  { name: 'Tools', href: '/tools', icon: Zap },
  { name: 'Categories', href: '/categories', icon: Globe },
];

const featuredCategories = [
  { name: 'Text Generation', href: '/categories/text-generation', icon: PenTool },
  { name: 'Image Generation', href: '/categories/image-generation', icon: Image },
  { name: 'Code Generation', href: '/categories/code-generation', icon: Code },
  { name: 'Audio', href: '/categories/audio', icon: Music },
  { name: 'Video', href: '/categories/video', icon: Video },
];

export default function Navigation() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 dark:text-white">
              AI Tools Hub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
            <ThemeToggle />
          </div>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search AI tools..."
                className="pl-10 w-64 h-9 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700"
                onFocus={() => setIsSearchOpen(true)}
                onBlur={() => setTimeout(() => setIsSearchOpen(false), 200)}
              />
              {isSearchOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 p-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">Quick search suggestions:</p>
                  <div className="space-y-2">
                    <Link href="/tools?search=chatgpt" className="block px-3 py-2 text-sm rounded hover:bg-slate-50 dark:hover:bg-slate-700">
                      ChatGPT
                    </Link>
                    <Link href="/tools?search=image+generation" className="block px-3 py-2 text-sm rounded hover:bg-slate-50 dark:hover:bg-slate-700">
                      Image generation tools
                    </Link>
                    <Link href="/tools?search=code+assistant" className="block px-3 py-2 text-sm rounded hover:bg-slate-50 dark:hover:bg-slate-700">
                      Code assistants
                    </Link>
                  </div>
                </div>
              )}
            </div>
            
            <Button variant="outline" size="sm" asChild>
              <Link href="/tools">Explore All</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle>Navigation</SheetTitle>
              </SheetHeader>
              
              <div className="space-y-6 mt-6">
                {/* Mobile Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <Input
                    placeholder="Search AI tools..."
                    className="pl-10"
                  />
                </div>

                {/* Main Navigation */}
                <div className="space-y-2">
                  {navigation.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/20'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>

                {/* Theme Toggle */}
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Theme</span>
                  <ThemeToggle />
                </div>

                {/* Featured Categories */}
                <div>
                  <h3 className="text-sm font-medium text-slate-900 dark:text-white mb-3">Popular Categories</h3>
                  <div className="space-y-2">
                    {featuredCategories.map((category) => {
                      const Icon = category.icon;
                      return (
                        <Link
                          key={category.name}
                          href={category.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                          <Icon className="w-4 h-4" />
                          {category.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  <Button className="w-full" asChild>
                    <Link href="/tools" onClick={() => setMobileMenuOpen(false)}>
                      Explore All Tools
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="lg:hidden px-4 py-3 border-t border-slate-200 dark:border-slate-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Search AI tools..."
            className="pl-10 w-full"
          />
        </div>
      </div>
    </nav>
  );
}