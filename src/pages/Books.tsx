import { useState, useMemo } from 'react';
import { Search, Filter, TrendingUp, BookOpen, Star } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookCard } from '@/components/BookCard';
import booksData from '@/data/books.json';
import type { BookStatus, Book } from '@/types';

export default function Books() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<BookStatus | 'all'>('all');

  const books = booksData as Book[];

  // Extract unique categories
  const allCategories = useMemo(() => {
    const cats = new Set(books.flatMap((book) => book.categories || []));
    return Array.from(cats).sort();
  }, [books]);

  // Filter books
  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        searchQuery === '' ||
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === null ||
        book.categories?.includes(selectedCategory);

      const matchesTab =
        activeTab === 'all' || book.status === activeTab;

      return matchesSearch && matchesCategory && matchesTab;
    });
  }, [books, searchQuery, selectedCategory, activeTab]);

  // Calculate stats
  const stats = useMemo(() => {
    const readBooks = books.filter((b) => b.status === 'read');
    const currentYear = new Date().getFullYear();
    const booksThisYear = readBooks.filter((b) => {
      if (!b.finishedAt) return false;
      return new Date(b.finishedAt).getFullYear() === currentYear;
    });

    const totalPages = readBooks.reduce((sum, b) => sum + (b.pages || 0), 0);
    const avgRating = readBooks.filter(b => b.rating).reduce((sum, b) => sum + (b.rating || 0), 0) / readBooks.filter(b => b.rating).length;

    return {
      totalRead: readBooks.length,
      readThisYear: booksThisYear.length,
      totalPages,
      avgRating: avgRating ? avgRating.toFixed(1) : '—',
    };
  }, [books]);

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Bookshelf
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Books I'm reading, have read, and plan to read. Focused on engineering leadership, systems thinking, and technical depth.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 animate-fade-in">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Total Read
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">{stats.totalRead}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                This Year
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">{stats.readThisYear}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Total Pages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">{stats.totalPages.toLocaleString()}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Star className="h-4 w-4" />
                Avg Rating
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono">{stats.avgRating}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4 animate-fade-in">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by title or author..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === null ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(null)}
              >
                All Categories
              </Button>
              {allCategories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Books Tabs */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as BookStatus | 'all')}>
          <TabsList className="mb-8">
            <TabsTrigger value="all">
              All ({books.length})
            </TabsTrigger>
            <TabsTrigger value="reading">
              Reading ({books.filter(b => b.status === 'reading').length})
            </TabsTrigger>
            <TabsTrigger value="read">
              Read ({books.filter(b => b.status === 'read').length})
            </TabsTrigger>
            <TabsTrigger value="to-read">
              To Read ({books.filter(b => b.status === 'to-read').length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            {filteredBooks.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredBooks.map((book, idx) => (
                  <div
                    key={book.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${idx * 0.03}s` }}
                  >
                    <BookCard book={book} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No books found matching your criteria.</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
