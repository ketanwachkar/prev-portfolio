const profiles = [
  {
    title: "React.js Developer",
    icon: "code_blocks",
    description: "Building scalable, interactive, and high-performance single-page applications using React and modern hooks."
  },
  {
    title: "Next.js Developer",
    icon: "api",
    description: "Crafting SEO-friendly, server-side rendered, and statically generated web apps for optimal performance."
  },
  {
    title: "Web Performance Specialist",
    icon: "speed",
    description: "Optimizing Core Web Vitals, reducing bundle sizes, and ensuring blazing-fast page load speeds."
  },
  {
    title: "SEO Executive",
    icon: "search_insights",
    description: "Implementing on-page and technical strategies to improve search engine rankings and organic visibility."
  },
  {
    title: "Technical SEO Specialist",
    icon: "troubleshoot",
    description: "Auditing website architecture, crawlability, and indexability to ensure optimal search bot performance."
  },
  {
    title: "System Design Enthusiast",
    icon: "architecture",
    description: "Architecting robust, scalable, and maintainable frontend systems and component libraries."
  },
  {
    title: "Digital Growth Specialist",
    icon: "trending_up",
    description: "Leveraging data-driven strategies and analytics to scale digital presence and user acquisition."
  },
  {
    title: "Content Writer",
    icon: "edit_document",
    description: "Creating compelling, technically accurate, and SEO-optimized content to engage target audiences."
  },
  {
    title: "Social Media Manager",
    icon: "share",
    description: "Strategizing and executing campaigns across platforms to build brand awareness and community engagement."
  },
  {
    title: "Ads Campaign Manager",
    icon: "campaign",
    description: "Designing and optimizing targeted PPC and social media ad campaigns for maximum ROI."
  },
  {
    title: "Performance Marketing",
    icon: "monitoring",
    description: "Analyzing metrics and KPIs to continuously refine marketing funnels and conversion rates."
  },
  {
    title: "Web Solutions Specialist",
    icon: "language",
    description: "Delivering end-to-end web consultancy, from architecture planning to deployment and maintenance."
  },
  {
    title: "Creative Frontend Developer",
    icon: "brush",
    description: "Bridging the gap between design and engineering with pixel-perfect, highly animated user interfaces."
  },
  {
    title: "Digital Strategy Consultant",
    icon: "lightbulb",
    description: "Providing comprehensive digital roadmaps aligned with business goals and market trends."
  }
];

export default function Experience() {
  return (
    <section className="py-section-gap max-w-container-max mx-auto px-margin-safe" id="profiles">
      <div className="text-center mb-16">
        <span className="font-label-mono text-label-mono text-primary uppercase tracking-[0.2em]">My Expertise</span>
        <h2 className="font-headline-lg text-headline-lg mt-2">
          Professional Profiles
        </h2>
        <p className="text-on-surface-variant max-w-2xl mx-auto mt-4 font-body-lg">
          A diverse set of skills spanning across modern web development, performance optimization, and digital growth strategies.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {profiles.map((profile, index) => (
          <div 
            key={index} 
            className="glass-panel p-6 rounded-2xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full opacity-0 animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="w-12 h-12 rounded-xl bg-surface border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
              <span className="material-symbols-outlined text-primary">{profile.icon}</span>
            </div>
            <h3 className="font-headline-md text-xl text-on-surface mb-2">{profile.title}</h3>
            <p className="text-on-surface-variant text-sm flex-grow">
              {profile.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
