import Projects from '../Projects';

export default function ProjectsExample() {
  return (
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
        }
      ]}
      codingProjects={[
        {
          id: "1",
          title: "AI Learning Platform",
          description: "Interactive platform for learning AI concepts with hands-on coding examples",
          technologies: ["React", "Python", "TensorFlow"],
          url: "https://github.com"
        },
        {
          id: "2",
          title: "Tech Glossary API",
          description: "RESTful API providing simple explanations for complex tech terms",
          technologies: ["Node.js", "Express", "MongoDB"],
          url: "https://github.com"
        }
      ]}
    />
  );
}
