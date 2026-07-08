import Image from "next/image";

export default function About() {
  return (
    <>
      {/* About Section */}
      <section className="py-section-gap max-w-container-max mx-auto px-margin-safe" id="about">
        <div className="grid lg:grid-cols-2 gap-gutter items-center">
          <div className="space-y-8">
            <h2 className="font-headline-lg text-headline-lg">
              Bridging Design <br /><span className="text-primary">&amp; Engineering</span>
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
              I am a specialized Frontend Engineer with a focus on building
              complex, high-performance web applications using{" "}
              <span className="text-primary">React.js</span> and{" "}
              <span className="text-secondary">Next.js</span>. My approach blends
              technical precision with cinematic visual storytelling, often
              integrating{" "}
              <span className="text-tertiary">AI-assisted development</span>{" "}
              workflows to push the boundaries of what&apos;s possible on the web.
            </p>
            <div className="flex gap-4">
              <div className="glass-panel p-6 rounded-2xl flex-1 text-center">
                <div className="font-display-lg text-headline-lg text-primary">
                  4+
                </div>
                <div className="font-label-mono text-label-mono uppercase tracking-widest text-outline">
                  Years Exp
                </div>
              </div>
              <div className="glass-panel p-6 rounded-2xl flex-1 text-center">
                <div className="font-display-lg text-headline-lg text-secondary">
                  25+
                </div>
                <div className="font-label-mono text-label-mono uppercase tracking-widest text-outline">
                  Projects
                </div>
              </div>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000">
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden glass-panel">
              <Image
                alt="Ketan Wachkar"
                className="w-full h-full object-cover transition-all duration-700 hover:scale-105 shadow-[0_0_40px_rgba(173,198,255,0.15)]"
                src="https://lh3.googleusercontent.com/aida/ADBb0uhYwoosJwHQBoCK5LtnBrqHZZyNn04A3tJWqgCsaoveCZVSMzRsJhNiuQ-cw7_k3HP1zEu_823dhy9W3yUxkwUkOJlLqruvGHn8_VtUQxSd-1Rv9T8DOGUqTgwZ_OkF2OrWfXswGSCqlAa4-T5EDDkucMAlT7nyRh_INTCuKZSTn0OmZT5LBb6tF_fATnLyFF-t_8kyl2bjbEJGU3qKBvi-NM37-wACk7C48S_9FVqsiJcZV_HiF2RK0PebUwUdzP04uAATJO1p9g"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-section-gap overflow-hidden bg-surface-container-highest/10">
        <div className="max-w-container-max mx-auto px-margin-safe mb-12 text-center">
          <h2 className="font-headline-lg text-headline-lg">Technical Arsenal</h2>
        </div>
        <div className="flex overflow-hidden space-x-12 select-none group">
          <div className="flex space-x-12 animate-marquee py-4">
            <span className="text-display-lg font-headline-lg text-outline/20 hover:text-primary transition-colors cursor-default">REACT.JS</span>
            <span className="text-display-lg font-headline-lg text-outline/20 hover:text-secondary transition-colors cursor-default">NEXT.JS</span>
            <span className="text-display-lg font-headline-lg text-outline/20 hover:text-tertiary transition-colors cursor-default">TYPESCRIPT</span>
            <span className="text-display-lg font-headline-lg text-outline/20 hover:text-primary transition-colors cursor-default">TAILWIND</span>
            <span className="text-display-lg font-headline-lg text-outline/20 hover:text-secondary transition-colors cursor-default">THREE.JS</span>
          </div>
          <div aria-hidden="true" className="flex space-x-12 animate-marquee py-4">
            <span className="text-display-lg font-headline-lg text-outline/20 hover:text-primary transition-colors cursor-default">REACT.JS</span>
            <span className="text-display-lg font-headline-lg text-outline/20 hover:text-secondary transition-colors cursor-default">NEXT.JS</span>
            <span className="text-display-lg font-headline-lg text-outline/20 hover:text-tertiary transition-colors cursor-default">TYPESCRIPT</span>
            <span className="text-display-lg font-headline-lg text-outline/20 hover:text-primary transition-colors cursor-default">TAILWIND</span>
            <span className="text-display-lg font-headline-lg text-outline/20 hover:text-secondary transition-colors cursor-default">THREE.JS</span>
          </div>
        </div>
      </section>
    </>
  );
}
