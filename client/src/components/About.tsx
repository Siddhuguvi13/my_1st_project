import { Card } from "@/components/ui/card";
import { useInView } from "react-intersection-observer";
import { Lightbulb, Video, Users, Rocket } from "lucide-react";

interface Milestone {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface AboutProps {
  bio: string;
  milestones: Milestone[];
}

export default function About({ bio, milestones }: AboutProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="py-16 md:py-24 px-6 md:px-8 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`transition-all duration-700 delay-100 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12" data-testid="text-about-heading">
            About Me
          </h2>
          
          <p className="text-base md:text-lg text-foreground/80 max-w-3xl mx-auto text-center mb-16" data-testid="text-bio">
            {bio}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((milestone, index) => (
              <Card
                key={index}
                className={`p-6 hover-elevate transition-all duration-500 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
                data-testid={`card-milestone-${index}`}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  {milestone.icon}
                </div>
                <h3 className="font-semibold mb-2" data-testid={`text-milestone-title-${index}`}>
                  {milestone.title}
                </h3>
                <p className="text-sm text-muted-foreground" data-testid={`text-milestone-desc-${index}`}>
                  {milestone.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
