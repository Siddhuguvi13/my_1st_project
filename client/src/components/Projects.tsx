import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useInView } from "react-intersection-observer";
import { Play, ExternalLink, Code } from "lucide-react";

interface VideoProject {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
  views?: string;
}

interface CodingProject {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  url?: string;
}

interface ProjectsProps {
  videos: VideoProject[];
  codingProjects: CodingProject[];
}

export default function Projects({ videos, codingProjects }: ProjectsProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="projects" className="py-16 md:py-24 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12" data-testid="text-projects-heading">
            Projects & Videos
          </h2>
          
          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-6" data-testid="text-youtube-heading">
              Latest from Tech Idiyapam
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video, index) => (
                <Card
                  key={video.id}
                  className={`overflow-hidden hover-elevate transition-all duration-500 ${
                    inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 100}ms` }}
                  data-testid={`card-video-${index}`}
                >
                  <a href={video.url} target="_blank" rel="noopener noreferrer" className="block group">
                    <div className="relative aspect-video bg-muted">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover"
                        data-testid={`img-video-thumbnail-${index}`}
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Play className="w-12 h-12 text-white" />
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold mb-1 line-clamp-2" data-testid={`text-video-title-${index}`}>
                        {video.title}
                      </h4>
                      {video.views && (
                        <p className="text-sm text-muted-foreground" data-testid={`text-video-views-${index}`}>
                          {video.views} views
                        </p>
                      )}
                    </div>
                  </a>
                </Card>
              ))}
            </div>
          </div>
          
          {codingProjects.length > 0 && (
            <div>
              <h3 className="text-2xl font-semibold mb-6" data-testid="text-coding-heading">
                Coding Projects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {codingProjects.map((project, index) => (
                  <Card
                    key={project.id}
                    className={`p-6 hover-elevate transition-all duration-500 ${
                      inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${(videos.length + index + 1) * 100}ms` }}
                    data-testid={`card-coding-${index}`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Code className="w-5 h-5 text-primary" />
                      </div>
                      {project.url && (
                        <Button variant="ghost" size="icon" asChild data-testid={`button-project-link-${index}`}>
                          <a href={project.url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                    <h4 className="font-semibold mb-2" data-testid={`text-project-title-${index}`}>
                      {project.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-4" data-testid={`text-project-desc-${index}`}>
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full"
                          data-testid={`text-project-tech-${index}-${techIndex}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
