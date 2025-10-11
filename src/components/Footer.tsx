import { Github, Linkedin, Twitter, BookOpen } from 'lucide-react';
import profileData from '@/data/profile.json';

export function Footer() {
  const socials = [
    { icon: Github, href: profileData.socials.github, label: 'GitHub' },
    { icon: Linkedin, href: profileData.socials.linkedin, label: 'LinkedIn' },
    { icon: Twitter, href: profileData.socials.x, label: 'X (Twitter)' },
    { icon: BookOpen, href: profileData.socials.goodreads, label: 'Goodreads' },
  ].filter(social => social.href);

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-6">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} {profileData.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
