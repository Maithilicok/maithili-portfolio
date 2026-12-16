import React, { useState } from 'react';
import { Award, Users, ShieldCheck, Sparkles, Trophy, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Leadership() {
  const [hoveredHonorIdx, setHoveredHonorIdx] = useState(null);
  const positions = [
    {
      title: "Vice President",
      organization: "Google Developer Groups on Campus (GDGC) – DYPCOE",
      period: "Sep 2025 – Present",
      location: "Pune, MH",
      icon: <Users className="h-5 w-5 text-blue-400" />,
      bullets: [
        "Spearheaded DevSummit — a national-scale flagship technical summit featuring 20+ keynote speakers from top tech firms across India; directed end-to-end operations, speaker logistics, and real-time contingency execution.",
        "Engineered & led a 40-member cross-functional organizing team to execute 10+ hands-on workshops, hackathons, and expert masterclasses, achieving 500+ cumulative active participants."
      ]
    },
    {
      title: "Student Council Coordinator",
      organization: "Internal Quality Assurance Cell (IQAC) – DYPCOE",
      period: "Sep 2025 – Present",
      location: "Pune, MH",
      icon: <ShieldCheck className="h-5 w-5 text-emerald-400" />,
      bullets: [
        "Orchestrated institutional quality benchmark reports, student feedback aggregation systems, and annual AQAR documentation for NAAC & NBA accreditation compliance.",
        "Facilitated executive policy alignment between student leadership bodies, academic departments, and senior college management."
      ]
    },
    {
      title: "Design Coordinator & Creative Lead",
      organization: "GDGC & ITESA | Magnitude Hackathon",
      period: "2024 – 2025",
      location: "Pune, MH",
      icon: <Sparkles className="h-5 w-5 text-purple-400" />,
      bullets: [
        "Architected complete brand identity, visual design systems, and digital promotional assets for a 24-hour national hackathon across 4 student developer clubs.",
        "Led creative media strategy and UI/UX branding for hackathon dashboards, banners, and digital participant guides."
      ]
    }
  ];

  const honors = [
    {
      title: "Avishkaar Research Competition Winner",
      org: "Inter-College Technical Research Symposium",
      desc: "Awarded First Prize for innovative AI-assisted web architecture & research prototype."
    },
    {
      title: "All-Rounder Student Excellence Award",
      org: "DYPCOE Department of Information Technology",
      desc: "Recognized for exceptional technical leadership, academics, and hackathon achievements."
    },
    {
      title: "Event Manager Award",
      org: "National Institute of Event Management (NIEM), Pune",
      desc: "Awarded Event Manager recognition by NIEM Pune for outstanding event organization, leadership, and operational execution.",
      image: "/images/awards/niem-award.jpg",
      imagePosition: "object-[center_26%]"
    },
    {
      title: "IQAC Student Coordinator Award",
      org: "DYPCOE Quality Assurance Council",
      desc: "Honored for excellence in student governance & accreditation reporting.",
      image: "/images/awards/iqac-award.jpg",
      imagePosition: "object-[center_22%]"
    }
  ];

  return (
    <section id="leadership" className="bg-[#09090B] py-16 px-4 md:px-[4%] border-b border-[#1C1C1F]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="font-space-grotesk text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white flex items-center gap-3">
            <span>Positions of Responsibility</span>
            <Trophy className="h-7 w-7 text-amber-400" />
          </h2>
          <p className="text-secondary text-sm md:text-base mt-2">
            Engineering leadership, initiative management, and institutional governance.
          </p>
        </div>

        {/* Leadership Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {positions.map((pos, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#121215] border border-[#1C1C1F] hover:border-[#39393D] transition-all flex flex-col justify-between shadow-lg group hover:-translate-y-1 duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {pos.icon}
                  </div>
                  <span className="text-[11px] font-geist-mono text-zinc-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                    {pos.period}
                  </span>
                </div>

                <h3 className="font-space-grotesk font-bold text-lg text-white group-hover:text-blue-400 transition-colors">
                  {pos.title}
                </h3>
                <h4 className="text-xs font-geist-mono text-blue-400 mt-1 mb-4">
                  {pos.organization}
                </h4>

                <ul className="space-y-2.5 mb-4">
                  {pos.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="text-xs text-secondary leading-relaxed flex items-start gap-2">
                      <span className="text-blue-400 mt-1 shrink-0">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-[#1C1C1F] text-[11px] font-geist-mono text-zinc-500 flex justify-between items-center">
                <span>{pos.location}</span>
                <span className="text-emerald-400 font-medium">Verified Role</span>
              </div>
            </div>
          ))}
        </div>

        {/* Honors & Achievements */}
        <div className="pt-8 border-t border-[#1C1C1F]">
          <h3 className="font-space-grotesk text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Award className="h-5 w-5 text-purple-400" />
            <span>Honors & Technical Recognition</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {honors.map((item, hIdx) => {
              const hasImage = Boolean(item.image);
              const isHovered = hasImage && hoveredHonorIdx === hIdx;
              const alignClass =
                hIdx === honors.length - 1
                  ? 'left-1/2 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0'
                  : 'left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 lg:left-1/2 lg:-translate-x-1/2';

              return (
                <div
                  key={hIdx}
                  onMouseEnter={hasImage ? () => setHoveredHonorIdx(hIdx) : undefined}
                  onMouseLeave={hasImage ? () => setHoveredHonorIdx(null) : undefined}
                  onFocus={hasImage ? () => setHoveredHonorIdx(hIdx) : undefined}
                  onBlur={hasImage ? () => setHoveredHonorIdx(null) : undefined}
                  tabIndex={hasImage ? 0 : undefined}
                  className={`group relative rounded-xl transition-all duration-300 ${
                    isHovered ? 'z-30' : 'z-10'
                  } ${hasImage ? 'focus:outline-none' : 'hover:-translate-y-1'}`}
                >
                  {/* Base Card */}
                  <div className="relative h-full overflow-hidden p-4 rounded-xl bg-[#121215] border border-[#1C1C1F] group-hover:border-purple-500/35 transition-all duration-300">
                    {hasImage && (
                      <>
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className={`pointer-events-none select-none absolute inset-0 w-full h-full object-cover ${item.imagePosition || 'object-center'} grayscale contrast-[1.15] opacity-[0.15] transition-all duration-500 ease-out`}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#121215]/75 to-[#121215]/55" />
                      </>
                    )}

                    <div className="relative z-10">
                      <Star className="h-4 w-4 text-purple-400 mb-2" />
                      <h4 className="font-space-grotesk font-bold text-sm text-white mb-1">
                        {item.title}
                      </h4>
                      <p className="text-[11px] font-geist-mono text-purple-300 mb-2">
                        {item.org}
                      </p>
                      <p className="text-xs text-secondary leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Expanded Neat In-Place Card on Hover */}
                  <AnimatePresence>
                    {isHovered && (
                      <div
                        className={`absolute top-1/2 -translate-y-1/2 ${alignClass} w-[min(360px,calc(100vw-2rem))] z-30`}
                      >
                        <motion.div
                          initial={{ opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="rounded-2xl bg-[#121215] border border-[#27272A] ring-1 ring-purple-500/25 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.92),0_0_28px_-12px_rgba(168,85,247,0.28)] overflow-hidden"
                        >
                          <div className="p-2.5 pb-0">
                            <div className="relative aspect-[3/2] w-full rounded-xl overflow-hidden border border-white/10 bg-[#09090B]">
                              <img
                                src={item.image}
                                alt={item.title}
                                className={`w-full h-full object-cover ${item.imagePosition || 'object-center'}`}
                              />
                              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/30 via-transparent to-transparent" />
                            </div>
                          </div>

                          <div className="p-4 pt-3">
                            <div className="flex items-center gap-2 mb-1">
                              <Star className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                              <h4 className="font-space-grotesk font-bold text-sm text-white leading-snug">
                                {item.title}
                              </h4>
                            </div>
                            <p className="text-[11px] font-geist-mono text-purple-300 leading-relaxed mb-2">
                              {item.org}
                            </p>
                            <p className="text-xs text-secondary leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
