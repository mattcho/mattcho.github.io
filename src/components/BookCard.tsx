import { Star, BookOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Book } from '@/types';

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  const statusColors = {
    'reading': 'bg-accent/20 text-accent-foreground',
    'read': 'bg-primary/20 text-primary',
    'to-read': 'bg-secondary text-secondary-foreground',
  };

  return (
    <Card className="h-full hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
      <CardContent className="p-4">
        <div className="flex gap-4">
          {book.coverUrl ? (
            <img
              src={book.coverUrl}
              alt={`${book.title} cover`}
              className="w-20 h-28 object-cover rounded-md shadow-sm"
            />
          ) : (
            <div className="w-20 h-28 bg-muted rounded-md flex items-center justify-center">
              <BookOpen className="h-8 w-8 text-muted-foreground" />
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm mb-1 line-clamp-2">{book.title}</h3>
            <p className="text-xs text-muted-foreground mb-2">{book.author}</p>
            
            <div className="flex flex-wrap gap-1 mb-2">
              <Badge className={`text-xs ${statusColors[book.status]}`}>
                {book.status === 'to-read' ? 'To Read' : book.status === 'reading' ? 'Reading' : 'Read'}
              </Badge>
              {book.rating && book.rating > 0 && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <span className="font-medium">{book.rating}</span>
                </div>
              )}
            </div>
            
            {book.tags && book.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {book.tags.slice(0, 2).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
            
            {book.finishedAt && (
              <p className="text-xs text-muted-foreground mt-2">
                Finished: {new Date(book.finishedAt).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>
        
        {book.notes && (
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground line-clamp-2">{book.notes}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
