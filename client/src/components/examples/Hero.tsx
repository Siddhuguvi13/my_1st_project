import Hero from '../Hero';

export default function HeroExample() {
  return (
    <Hero
      name="Siddarth"
      tagline="Fresh Tech Served with Local Flavour."
      intro="Technology communicator and YouTube host simplifying complex tech topics like AI, Edge Computing, Cloud, and Web3 for everyone through Tech Idiyapam."
      profileImage="https://api.dicebear.com/7.x/avataaars/svg?seed=Siddarth&backgroundColor=b6e3f4"
      socialLinks={{
        youtube: "https://youtube.com",
        github: "https://github.com",
        linkedin: "https://linkedin.com"
      }}
    />
  );
}
