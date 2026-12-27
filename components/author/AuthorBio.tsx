//components/author/AuthorBio.tsx
'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Github, Linkedin, Twitter, Calendar, Award, Briefcase } from 'lucide-react';

interface AuthorBioProps {
  name: string;
  slug: string;
  bio: string;
  expertise: string[];
  certifications: string[];
  yearsExperience: number;
  avatarUrl?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
  verified?: boolean;
}

export default function AuthorBio({
  name,
  bio,
  expertise,
  certifications,
  yearsExperience,
  avatarUrl,
  socialLinks,
  verified = false,
}: AuthorBioProps) {
  return (
    <Card className="border-2 border-primary/10 bg-gradient-to-br from-background to-muted/20">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="relative">
            <Avatar className="h-24 w-24 border-4 border-primary/20">
              <AvatarImage src={avatarUrl} alt={name} />
              <AvatarFallback className="text-2xl bg-primary/10">
                {name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            {verified && (
              <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white rounded-full p-1">
                <Award className="h-4 w-4" />
              </div>
            )}
          </div>

          <div className="flex-1 space-y-3">
            <div>
              <h3 className="text-2xl font-bold text-foreground">
                {name}
                {verified && (
                  <Badge className="ml-2 bg-blue-500 hover:bg-blue-600">
                    Verified Expert
                  </Badge>
                )}
              </h3>
              <p className="text-muted-foreground text-sm mt-1">
                <Briefcase className="inline h-3 w-3 mr-1" />
                {yearsExperience}+ years experience in tech repair & troubleshooting
              </p>
            </div>

            <p className="text-foreground/80 leading-relaxed">{bio}</p>

            {expertise.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {expertise.map((exp, idx) => (
                  <Badge 
                    key={idx} 
                    variant="secondary"
                    className="bg-primary/10 text-primary hover:bg-primary/20"
                  >
                    {exp}
                  </Badge>
                ))}
              </div>
            )}

            {certifications.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert, idx) => (
                  <Badge 
                    key={idx} 
                    variant="outline"
                    className="border-green-500/50 text-green-700 dark:text-green-400"
                  >
                    <Award className="h-3 w-3 mr-1" />
                    {cert}
                  </Badge>
                ))}
              </div>
            )}

            {socialLinks && (
              <div className="flex gap-3 pt-2">
                {socialLinks.twitter && (
                  <a 
                    href={socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                )}
                {socialLinks.linkedin && (
                  <a 
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                )}
                {socialLinks.github && (
                  <a 
                    href={socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}