import { Button } from "@/components/ui/button";
import { Youtube, Github, Linkedin, Heart } from "lucide-react";

interface FooterProps {
  socialLinks: {
    youtube?: string;
    github?: string;
    linkedin?: string;
  };
}

export default function Footer({ socialLinks }: FooterProps) {
  return (
    <footer className="py-8 px-6 md:px-8 border-t">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left" data-testid="text-copyright">
            © 2025 Siddarth — Built with <Heart className="inline w-4 h-4 text-destructive fill-destructive" /> using Replit AI
          </p>
          
          <div className="flex items-center gap-2">
            {socialLinks.youtube && (
              <Button variant="ghost" size="icon" asChild data-testid="link-footer-youtube">
                <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer">
                  <Youtube className="w-5 h-5" />
                </a>
              </Button>
            )}
            
            {socialLinks.github && (
              <Button variant="ghost" size="icon" asChild data-testid="link-footer-github">
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              </Button>
            )}
            
            {socialLinks.linkedin && (
              <Button variant="ghost" size="icon" asChild data-testid="link-footer-linkedin">
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
