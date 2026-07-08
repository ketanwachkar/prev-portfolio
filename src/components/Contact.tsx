export default function Contact() {
  return (
    <section className="py-section-gap max-w-container-max mx-auto px-margin-safe" id="contact">
      <div className="relative glass-panel rounded-[2rem] p-12 md:p-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[100px] pointer-events-none"></div>
        <div className="grid lg:grid-cols-2 gap-20 relative z-10">
          <div>
            <h2 className="font-headline-lg text-headline-lg mb-6">
              Let&apos;s build the <span className="text-primary">future</span> together.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-12">
              Have a project in mind or just want to chat about the latest web
              trends? Drop me a message and I&apos;ll get back to you within 24
              hours.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-primary">
                <span className="material-symbols-outlined p-3 glass-panel rounded-full">mail</span>
                <span className="font-label-mono">ketanwachkar@gmail.com</span>
              </div>
              <div className="flex items-center gap-4 text-secondary">
                <span className="material-symbols-outlined p-3 glass-panel rounded-full">location_on</span>
                <span className="font-label-mono" data-location="Indore, India">Indore, India</span>
              </div>
            </div>
          </div>
          <form action="https://formsubmit.co/ketanwachkar@gmail.com" method="POST" className="space-y-6">
            {/* Add a honeypot field to prevent spam (optional but recommended by formsubmit) */}
            <input type="text" name="_honey" style={{ display: "none" }} />
            {/* Disable captcha for seamless experience */}
            <input type="hidden" name="_captcha" value="false" />

            <div className="space-y-2">
              <label className="font-label-mono text-xs uppercase text-outline">Full Name</label>
              <input
                className="w-full bg-surface-container-high/50 border border-white/5 rounded-xl px-6 py-4 focus:border-primary focus:ring-0 transition-all outline-none"
                placeholder="Name"
                type="text"
                name="name"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="font-label-mono text-xs uppercase text-outline">Email Address</label>
              <input
                className="w-full bg-surface-container-high/50 border border-white/5 rounded-xl px-6 py-4 focus:border-primary focus:ring-0 transition-all outline-none"
                placeholder="yourEmail@example.com"
                type="email"
                name="email"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="font-label-mono text-xs uppercase text-outline">Project Details</label>
              <textarea
                className="w-full bg-surface-container-high/50 border border-white/5 rounded-xl px-6 py-4 focus:border-primary focus:ring-0 transition-all outline-none"
                placeholder="Tell me about your project..."
                rows={4}
                name="message"
                required
              ></textarea>
            </div>
            <button className="w-full py-4 bg-primary text-on-primary font-headline-md rounded-xl hover:shadow-[0_0_30px_rgba(173,198,255,0.4)] transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
              Send Message
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
