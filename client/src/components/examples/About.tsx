import About from '../About';
import { Lightbulb, Video, Users, Rocket } from "lucide-react";

export default function AboutExample() {
  return (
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
  );
}
