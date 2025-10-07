import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Lightbulb, Video, Users, Rocket } from "lucide-react";

export default function Home() {
  const socialLinks = {
    youtube: "https://youtube.com/@techidiyapam",
    github: "https://github.com/siddarth",
    linkedin: "https://linkedin.com/in/siddarth"
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <Hero
        name="Siddarth"
        tagline="Fresh Tech Served with Local Flavour."
        intro="Technology communicator and YouTube host simplifying complex tech topics like AI, Edge Computing, Cloud, and Web3 for everyone through my show Tech Idiyapam."
        profileImage="https://lh3.googleusercontent.com/d/1xfKCmq_y6gXFTPJhImusv6rUsJ5s3RWl"
        socialLinks={socialLinks}
      />
      
      <About
        bio="Passionate about technology storytelling, I simplify complex topics like AI, mathematics, physics, and engineering, connecting cutting-edge tech to real life. Through my show Tech Idiyapam, I serve fresh tech insights with local flavour, making innovation accessible to everyone."
        milestones={[
          {
            icon: <Lightbulb className="w-6 h-6 text-primary" />,
            title: "Tech Educator",
            description: "Simplifying complex concepts for diverse audiences"
          },
          {
            icon: <Video className="w-6 h-6 text-primary" />,
            title: "Content Creator",
            description: "Producing engaging tech content on YouTube"
          },
          {
            icon: <Users className="w-6 h-6 text-primary" />,
            title: "Community Builder",
            description: "Connecting tech enthusiasts worldwide"
          },
          {
            icon: <Rocket className="w-6 h-6 text-primary" />,
            title: "Innovation Advocate",
            description: "Exploring AI, Cloud, Web3 & emerging tech"
          }
        ]}
      />
      
      <Projects
        videos={[
          {
            id: "1",
            title: "Understanding AI and Machine Learning in Simple Terms",
            thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
            url: "https://youtube.com",
            views: "50K"
          },
          {
            id: "2",
            title: "Cloud Computing Explained: AWS, Azure, and GCP",
            thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
            url: "https://youtube.com",
            views: "35K"
          },
          {
            id: "3",
            title: "Web3 and Blockchain: The Future of the Internet",
            thumbnail: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop",
            url: "https://youtube.com",
            views: "42K"
          },
          {
            id: "4",
            title: "Edge Computing: Processing Data Where It Matters",
            thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop",
            url: "https://youtube.com",
            views: "28K"
          },
          {
            id: "5",
            title: "Quantum Computing: The Next Tech Revolution",
            thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop",
            url: "https://youtube.com",
            views: "38K"
          },
          {
            id: "6",
            title: "Cybersecurity Basics: Protecting Your Digital Life",
            thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
            url: "https://youtube.com",
            views: "45K"
          }
        ]}
        codingProjects={[
          {
            id: "1",
            title: "AI Learning Platform",
            description: "Interactive platform for learning AI concepts with hands-on coding examples and real-world applications",
            technologies: ["React", "Python", "TensorFlow"],
            url: "https://github.com"
          },
          {
            id: "2",
            title: "Tech Glossary API",
            description: "RESTful API providing simple explanations for complex tech terms in multiple languages",
            technologies: ["Node.js", "Express", "MongoDB"],
            url: "https://github.com"
          }
        ]}
      />
      
      <Contact />
      
      <Footer socialLinks={socialLinks} />
    </div>
  );
}
