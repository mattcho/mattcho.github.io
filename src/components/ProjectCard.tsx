import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  onViewDetails: (slug: string) => void;
}

export function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  return (
    <Card className="group h-full flex flex-col hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
      <CardHeader>
        <div className="flex flex-wrap gap-2 mb-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <CardTitle className="text-xl group-hover:text-primary transition-colors">
          {project.title}
        </CardTitle>
        <CardDescription className="text-sm">
          {project.role} • {project.company} • {project.period?.start}
          {project.period?.end && ` - ${project.period.end}`}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground mb-4">{project.summary}</p>
        
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 gap-3">
            {project.metrics.slice(0, 4).map((metric, idx) => (
              <div key={idx} className="rounded-lg bg-muted/50 p-2">
                <p className="text-xs text-muted-foreground">{metric.name}</p>
                <p className="text-sm font-semibold font-mono">{metric.value}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
      
      <CardFooter>
        <Button
          variant="ghost"
          className="w-full group/btn"
          onClick={() => onViewDetails(project.slug)}
        >
          View Details
          <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      </CardFooter>
    </Card>
  );
}
