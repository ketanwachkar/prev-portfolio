"use client";

import Image from "next/image";
import { useRef } from "react";

export default function Projects() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (sliderRef.current && progressBarRef.current) {
      const scrollPercent =
        (sliderRef.current.scrollLeft /
          (sliderRef.current.scrollWidth - sliderRef.current.clientWidth)) *
        100;
      progressBarRef.current.style.width = `${Math.min(
        100,
        Math.max(10, scrollPercent)
      )}%`;
    }
  };

  const scrollByAmount = (amount: number) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  const projects = [
    {
      title: "iGaming Platform",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCqABWnXnqsrVEobWrlb1zctofW_zOSqexXX0rcQze54t4pQlV9ZtvCdbiDwofF7WDy7bP-dUZxg2Hsh23yc0wtvxWlTNo0BKjLUCExMawPml18eJB-ND6wH2jyDt6xPoJbpyQ9p3M7DVsEwneuFmbY2xtoZ8Ql2t2exclJR-Hic5Q9C6Kf7AsmyijbBg8QUVzlTVoA0fdsLi86hT-CqX5ioZzoYhnaK5fH_4eb9-cDSDHpwtPq4ZGRygM1n1bMTOxccCvQfTt7r0k",
      tags: ["WebSockets", "Real-time"],
      tagColors: ["primary", "tertiary"],
      description:
        "Next-gen iGaming ecosystem with real-time odds and seamless betting workflows.",
    },
    {
      title: "Premium Casino Suite",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAH5L_Ur7Y7oNNDftkuxFdajamWuBO8DFtJkfbFhNUQhxHZdTlZOy34HUyFgZrQRCcBf1dnGB6wiNXjUUZwS3h_OQ1Hp3FwO8aSZIxQkmFn3COKYoVjOKmTyMFqqBTCqDzvGQM-Edky2ImYY6R1ZV9ic-Xeqyaq2UyePk4RfdNeX5cXlyvqa4PmhmvLQVdw8p9XNOEQKVlyKb_QudH_wKaOQZvj0QV9e2Ft2PKOMBTcVTmk2oZVPjEiNQ1QMgeLTnWH4PQvu1IR8fQ",
      tags: ["Next.js", "Live Dealer"],
      tagColors: ["primary", "secondary"],
      description:
        "A luxurious digital casino experience featuring interactive tables and live dealer integration.",
    },
    {
      title: "Wind Turbine Digital Twin",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuACNQ-JuK9j74qMsHGrfWk4ueYm0GAL6_vWuU5XUZ5R_0pSO8xCy17005sqmbOxYfUewYMW-LEGptUd0BKaSMHaOtMeE1vZp0szXiTFscrYXYwrIHLsJVUrX01u7x8jLgA5Oj_9Y15nyE6mSaVRQWHSo44q7pyHE2AA6vgk34FKl0AzZoAnLxHuaY-mcndXRqusCxBsMBzX63g4tP8jUMm6NSLcyF82zuSXTkM1cuoGmiq0rWbgQTn7rp8CIk_xATzLdcullrXJCag",
      tags: ["Three.js", "Digital Twin"],
      tagColors: ["primary", "secondary"],
      description:
        "Real-time monitoring system using 3D visualization and IoT telemetry.",
    },
  ];

  return (
    <section className="py-section-gap bg-surface-container-lowest/50" id="projects">
      <div className="max-w-container-max mx-auto px-margin-safe overflow-hidden">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="font-label-mono text-label-mono text-secondary uppercase tracking-[0.2em]">
              Portfolio
            </span>
            <h2 className="font-headline-lg text-headline-lg mt-2">
              Featured Works
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex gap-2">
              <button
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary/10 hover:border-primary/50 transition-all text-on-surface-variant hover:text-primary"
                onClick={() => scrollByAmount(-400)}
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary/10 hover:border-primary/50 transition-all text-on-surface-variant hover:text-primary"
                onClick={() => scrollByAmount(400)}
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
            <a
              className="hidden md:flex font-label-mono text-label-mono text-primary items-center gap-2 group"
              href="#"
            >
              VIEW ALL PROJECTS
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_right_alt
              </span>
            </a>
          </div>
        </div>
        <div
          className="relative overflow-x-auto no-scrollbar"
          id="project-slider"
          ref={sliderRef}
          onScroll={handleScroll}
        >
          <div className="project-track">
            {/* Set 1 */}
            {projects.map((project, idx) => (
              <div
                key={`p1-${idx}`}
                className="min-w-[85%] md:min-w-[60%] snap-center group relative rounded-3xl overflow-hidden glass-panel border-white/5 shrink-0"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={project.image}
                    fill
                    sizes="(max-width: 768px) 100vw, 80vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80"></div>
                </div>
                <div className="absolute bottom-0 p-8 w-full">
                  <div className="flex gap-2 mb-4">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={`px-3 py-1 bg-${project.tagColors[tIdx]}/20 text-${project.tagColors[tIdx]} font-label-mono text-xs rounded-full`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-2">
                    {project.title}
                  </h3>
                  <p className="text-on-surface-variant max-w-md">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
            {/* Duplicate Set for Seamless Loop */}
            {projects.map((project, idx) => (
              <div
                key={`p2-${idx}`}
                className="min-w-[85%] md:min-w-[60%] snap-center group relative rounded-3xl overflow-hidden glass-panel border-white/5 shrink-0"
              >
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={project.image}
                    fill
                    sizes="(max-width: 768px) 100vw, 80vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80"></div>
                </div>
                <div className="absolute bottom-0 p-8 w-full">
                  <div className="flex gap-2 mb-4">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={`px-3 py-1 bg-${project.tagColors[tIdx]}/20 text-${project.tagColors[tIdx]} font-label-mono text-xs rounded-full`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-2">
                    {project.title}
                  </h3>
                  <p className="text-on-surface-variant max-w-md">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full max-w-md mx-auto h-1 bg-white/5 rounded-full overflow-hidden mt-8">
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary w-1/3 rounded-full shadow-[0_0_10px_rgba(173,198,255,0.5)] transition-all duration-300"
            id="progress-bar"
            ref={progressBarRef}
          ></div>
        </div>
      </div>
    </section>
  );
}
