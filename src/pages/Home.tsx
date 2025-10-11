import { ArrowRight, Download, Mail, Book, Users, Rocket, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProjectCard } from '@/components/ProjectCard';
import profileData from '@/data/profile.json';
import projectsData from '@/data/projects.json';

export default function Home() {
  const featuredProjects = projectsData.filter(p => p.featured);

  const stats = [
    { icon: TrendingUp, label: 'Years Experience', value: profileData.stats.yearsExperience },
    { icon: Users, label: 'Teams Led', value: profileData.stats.teamsLed },
    { icon: Rocket, label: 'Systems Shipped', value: profileData.stats.systemsShipped },
    { icon: Book, label: 'Books Read (YTD)', value: profileData.stats.booksReadYTD },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-subtle opacity-50" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center animate-fade-in-up">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                {profileData.name}
              </span>
            </h1>
            <p className="mb-4 text-xl md:text-2xl font-medium text-foreground">
              {profileData.role}
            </p>
            <p className="mb-2 text-sm text-muted-foreground">
              {profileData.location}
            </p>
            <p className="mb-8 text-lg text-muted-foreground max-w-2xl mx-auto">
              {profileData.headline}
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild className="shadow-elegant">
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/contact">
                  <Mail className="mr-2 h-5 w-5" />
                  Get in Touch
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 border-y border-border bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                <div className="text-3xl md:text-4xl font-bold font-mono bg-gradient-primary bg-clip-text text-transparent mb-2">
                  {stat.value}+
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">Featured Projects</h2>
              <p className="text-muted-foreground">Highlights from my technical leadership journey</p>
            </div>
            <Button variant="ghost" asChild className="hidden sm:flex">
              <Link to="/projects">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <div
                key={project.slug}
                className="animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <ProjectCard
                  project={project}
                  onViewDetails={(slug) => {
                    window.location.href = `/projects#${slug}`;
                  }}
                />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Button variant="outline" asChild>
              <Link to="/projects">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Leadership Highlights */}
      <section className="py-20 md:py-24 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Technical Leadership Highlights
          </h2>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {[
              {
                title: 'Platform Architecture',
                description: 'Designed and scaled distributed systems from seed to IPO, handling millions of users with 99.99% uptime.',
              },
              {
                title: 'Engineering Culture',
                description: 'Built high-velocity teams through developer-first platforms, clear career ladders, and sustainable practices.',
              },
              {
                title: 'Cost Optimization',
                description: 'Reduced infrastructure costs by 40%+ through ARM migration, right-sizing, and architectural improvements.',
              },
              {
                title: 'SRE Excellence',
                description: 'Established SRE practices achieving DORA elite metrics: deploy frequency, lead time, MTTR, and change failure rate.',
              },
              {
                title: 'ML Systems',
                description: 'Architected production ML platforms processing billions of predictions daily with sub-100ms latency.',
              },
              {
                title: 'Organizational Growth',
                description: 'Scaled engineering organizations from 12 to 120+ engineers while maintaining quality and velocity.',
              },
            ].map((item, idx) => (
              <Card
                key={item.title}
                className="animate-fade-in hover:shadow-soft transition-all"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <CardHeader>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center bg-gradient-primary shadow-glow border-0">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl md:text-3xl text-primary-foreground">
                Let's Build Something Great
              </CardTitle>
              <CardDescription className="text-primary-foreground/80 text-base">
                Looking for technical leadership or advisory? Let's connect.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button size="lg" variant="secondary" asChild className="shadow-lg">
                <Link to="/contact">
                  Start a Conversation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
