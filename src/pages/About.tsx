import { Award, Users, Code, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import profileData from '@/data/profile.json';
import timelineData from '@/data/timeline.json';
import skillsData from '@/data/skills.json';

export default function About() {
  const iconMap = {
    'Leadership': Users,
    'Architecture': Code,
    'Delivery': TrendingUp,
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Bio Section */}
        <section className="mb-20 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            About Me
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            {profileData.bio}
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Award className="h-5 w-5 text-accent" />
            <span>15+ years of technical leadership • 8 teams led • 47+ systems shipped</span>
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8">Career Timeline</h2>
          <div className="space-y-6">
            {timelineData.map((item, idx) => (
              <Card
                key={idx}
                className="animate-fade-in hover:shadow-soft transition-all"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <CardTitle className="text-xl">{item.role}</CardTitle>
                    <span className="text-sm text-muted-foreground font-mono">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-primary font-medium">{item.company}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {item.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex gap-3 text-sm text-muted-foreground">
                        <span className="text-accent mt-1">▸</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Skills Matrix */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8">Skills & Expertise</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {skillsData.map((category, idx) => {
              const Icon = iconMap[category.category as keyof typeof iconMap];
              return (
                <Card
                  key={category.category}
                  className="animate-fade-in"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Icon className="h-5 w-5 text-primary" />
                      {category.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {category.skills.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between mb-2">
                            <span className="text-sm font-medium">{skill.name}</span>
                            <span className="text-sm text-muted-foreground font-mono">
                              {skill.level}%
                            </span>
                          </div>
                          <Progress value={skill.level} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Leadership Philosophy */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Leadership Philosophy</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: 'Developer-First Culture',
                description: 'Great products come from empowered engineers. I invest heavily in developer experience, clear technical vision, and removing blockers.',
              },
              {
                title: 'Sustainable Excellence',
                description: 'Speed and quality are not opposites. The right processes, tools, and culture enable teams to move fast without burning out.',
              },
              {
                title: 'Data-Driven Decisions',
                description: 'Metrics guide strategy. From DORA metrics to business KPIs, I use data to validate hypotheses and measure progress.',
              },
              {
                title: 'Build vs Buy',
                description: 'Strategic technology choices matter. I evaluate build/buy decisions based on competitive advantage, speed, and total cost of ownership.',
              },
            ].map((item, idx) => (
              <Card
                key={item.title}
                className="animate-fade-in"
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
        </section>
      </div>
    </div>
  );
}
