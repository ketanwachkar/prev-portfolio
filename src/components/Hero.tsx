import Link from "next/link";

const roles = [
  "React.js Developer",
  "Next.js Developer",
  "Web Performance Specialist",
  "SEO Executive",
  "Technical SEO Specialist",
  "System Design Enthusiast",
  "Digital Growth Specialist",
  "Content Writer",
  "Social Media Manager",
  "Ads Campaign Manager",
  "Performance Marketing Executive",
  "Web Solutions Specialist",
  "Creative Frontend Developer",
  "Digital Strategy Consultant"
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden mesh-gradient">
      {/* Animated Background Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]"></div>
      
      <div className="max-w-container-max mx-auto px-margin-safe text-center relative z-10 hero-glow-border p-12 md:p-20 rounded-[3rem] glass-panel">
        <div className="inline-block px-4 py-1 mb-6 rounded-full glass-panel border-primary/20">
          <span className="font-label-mono text-label-mono text-primary flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Available for you
          </span>
        </div>
        
        <h1 className="font-display-lg text-display-lg max-w-4xl mx-auto mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
          Frontend Developer Crafting Interactive Digital Experiences
        </h1>
        
        <div className="font-label-mono text-headline-md text-secondary mb-12 h-12 overflow-hidden relative flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex animate-marquee-seamless whitespace-nowrap w-max" style={{ animationDuration: '40s' }}>
            <div className="flex gap-8 pr-8">
              {roles.map((role, index) => (
                <span key={index} className="flex items-center gap-8">
                  {role}
                  <span className="w-2 h-2 rounded-full bg-primary/50" />
                </span>
              ))}
            </div>
            <div className="flex gap-8 pr-8" aria-hidden="true">
              {roles.map((role, index) => (
                <span key={`dup-${index}`} className="flex items-center gap-8">
                  {role}
                  <span className="w-2 h-2 rounded-full bg-primary/50" />
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="#projects"
            className="px-8 py-4 bg-primary text-on-primary font-headline-md text-body-lg rounded-xl hover:shadow-[0_0_30px_rgba(173,198,255,0.4)] transition-all flex items-center gap-3 active:scale-95"
          >
            View Projects
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
          <a
            href="/resume/Ketan_Wachkar.pdf"
            download="Ketan_Wachkar.pdf"
            className="px-8 py-4 glass-panel text-on-surface font-headline-md text-body-lg rounded-xl hover:bg-white/5 transition-all flex items-center gap-3 active:scale-95"
          >
            Download Resume
            <span className="material-symbols-outlined">download</span>
          </a>
        </div>
      </div>
      
      {/* Floating Code Snippet Overlay */}
      <div className="absolute hidden xl:block top-1/3 left-10 glass-panel p-4 rounded-xl rotate-[-6deg] opacity-40 hover:opacity-100 transition-opacity">
        <pre className="font-label-mono text-xs text-primary">
          {`const developer = {
  name: "Ketan",
  role: "Frontend Architect",
  passion: "3D Web & AI"
};`}
        </pre>
      </div>
      <div className="absolute hidden xl:block bottom-1/4 right-10 glass-panel p-4 rounded-xl rotate-[6deg] opacity-40 hover:opacity-100 transition-opacity">
        <pre className="font-label-mono text-xs text-secondary">
          {`<Canvas>
  <Experience />
  <OrbitControls />
</Canvas>`}
        </pre>
      </div>
    </section>
  );
}
