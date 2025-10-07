import { Button } from "@/components/ui/button";
import { Youtube, Github, Linkedin } from "lucide-react";
import { useInView } from "react-intersection-observer";

interface HeroProps {
  name: string;
  tagline: string;
  intro: string;
  profileImage: string;
  socialLinks: {
    youtube?: string;
    github?: string;
    linkedin?: string;
  };
}

export default function Hero({ name, tagline, intro, profileImage, socialLinks }: HeroProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="home"
      ref={ref}
      className="min-h-[90vh] flex items-center justify-center px-6 md:px-8 bg-gradient-to-b from-primary/5 to-background"
    >
      <div
        className={`max-w-4xl mx-auto text-center transition-all duration-700 ${
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <img
          src={profileImage}
          alt={name}
          className="w-32 h-32 md:w-40 md:h-40 rounded-full mx-auto mb-6 object-cover border-4 border-primary/20"
          data-testid="img-profile"
        />
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4" data-testid="text-name">
          {name}
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground font-medium mb-6" data-testid="text-tagline">
          {tagline}
        </p>
        
        <p className="text-base md:text-lg text-foreground/80 max-w-2xl mx-auto mb-8" data-testid="text-intro">
          {intro}
        </p>
        
        <div className="flex items-center justify-center gap-4 flex-wrap">
          {socialLinks.youtube && (
            <Button
              variant="default"
              size="default"
              asChild
              data-testid="link-youtube"
            >
              <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer">
                <Youtube className="w-5 h-5 mr-2" />
                YouTube
              </a>
            </Button>
          )}
          
          {socialLinks.github && (
            <Button
              variant="outline"
              size="default"
              asChild
              data-testid="link-github"
            >
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2" />
                GitHub
              </a>
            </Button>
          )}
          
          {socialLinks.linkedin && (
            <Button
              variant="outline"
              size="default"
              asChild
              data-testid="link-linkedin"
            >
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
