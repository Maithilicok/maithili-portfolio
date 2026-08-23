import React, { useState } from 'react';
import { ExternalLink, Github, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

export default function Projects({ onNavigateAllProjects }) {
  // Featured 3 projects with verified GitHub links
  const featuredProjects = [
    {
      id: "ideaslate",
      name: "IdeaSlate",
      title: "IdeaSlate — Real-Time Collaborative Canvas",
      description: "An infinite visual workspace where teams brainstorm, diagram, and collaborate in real-time with shape recognition & live state sync.",
      image: "/images/ideaslate_user.png",
      tags: ["Canvas API", "Socket.IO", "React.js", "Node.js", "Multi-User Sync"],
      liveUrl: "https://idea-slate-collaborative-whiteboard.vercel.app/",
      githubUrl: "https://github.com/Maithilicok/IdeaSlate---Collaborative-Whiteboard",
      bgGradient: "bg-gradient-to-br from-purple-950 via-indigo-950 to-black",
      glowHover: "hover:shadow-[0_0_60px_-5px_rgba(168,85,247,0.55)] hover:border-purple-500/70"
    },
    {
      id: "contexta",
      name: "Contexta",
      title: "Contexta — Document Intelligence RAG",
      description: "A full-stack RAG engine enabling instant natural-language Q&A over PDF documents using Gemini AI & Qdrant vector database.",
      image: "/images/contexta_user.png",
      tags: ["Gemini AI", "Qdrant DB", "RAG Pipeline", "3072D Embeddings", "Node.js", "Express"],
      liveUrl: "https://contexta-ai-pdf.vercel.app/",
      githubUrl: "https://github.com/Maithilicok/contexta-rag-learning",
      bgGradient: "bg-gradient-to-br from-emerald-950 via-teal-950 to-black",
      glowHover: "hover:shadow-[0_0_60px_-5px_rgba(16,185,129,0.55)] hover:border-emerald-500/70"
    },
    {
      id: "hifi",
      name: "HiFi Chat",
      title: "HiFi Chat — Production-Grade Real-Time Messaging Engine",
      description: "A zero-lag real-time messaging engine with Socket.io sync, JWT HttpOnly auth, OTP verification, rich emoji reactions & Gen Z retro aesthetic.",
      image: "/images/hifi_user.jpg",
      tags: ["React 19", "Socket.IO", "Node.js", "MongoDB", "Zustand", "Cloudinary"],
      liveUrl: "https://hi-fi-real-time-chat-system.onrender.com",
      githubUrl: "https://github.com/Maithilicok/HiFi-Real-Time-Chat-System",
      bgGradient: "bg-gradient-to-br from-purple-950 via-amber-950 to-black",
      glowHover: "hover:shadow-[0_0_60px_-5px_rgba(250,204,21,0.55)] hover:border-amber-400/70"
    }
  ];

  return (
    <section id="projects" className="bg-[#09090B] pt-12 sm:pt-16 pb-12 border-b border-[#1C1C1F]">
      <div className="max-w-7xl mx-auto px-4 md:px-[3%]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="px-[2%] font-space-grotesk text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl flex items-center gap-3">
            <span>Projects</span>
            <Sparkles className="h-6 w-6 text-blue-400 animate-pulse" />
          </h2>
        </div>
        
        {/* 3 Column Grid */}
        <div className="py-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className={`h-full group bg-[#09090B] border border-neutral-800 ring-1 rounded-xl ring-neutral-900 transition-all duration-300 ring-offset-4 ring-offset-black flex flex-col overflow-hidden cursor-pointer transform hover:-translate-y-2 hover:scale-[1.02] active:scale-100 active:translate-y-0 ${project.glowHover}`}
            >
              {/* Header Container displaying the Screenshot */}
              <div className={`relative w-full md:h-52 rounded-t-lg overflow-hidden ${project.bgGradient} flex justify-center items-end p-2`}>
                <img
                  src={project.image}
                  alt={project.name}
                  className="relative z-10 w-[92%] h-[85%] object-cover object-top mt-4 rounded-t-lg border border-neutral-700 shadow-2xl group-hover:scale-105 group-hover:-translate-y-1 transition-all duration-500"
                />
              </div>

              {/* Card Body */}
              <div className="p-4 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between px-1 mb-2">
                    <h3 className="text-lg md:text-xl font-semibold font-space-grotesk text-white group-hover:text-blue-400 transition-colors">
                      {project.name}
                    </h3>
                    <div className="flex gap-2 items-center text-xs font-geist-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                      <div className="relative flex items-center justify-center">
                        <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </div>
                      live
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-gray-400 mb-4 px-1 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Feature Tags & Tabs */}
                  <div className="flex flex-wrap gap-1.5 mb-4 px-1">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className={`text-[10px] px-2.5 py-1 rounded-md font-geist-mono border transition-all ${
                          tag.startsWith('+') 
                            ? 'bg-lime-400 text-black font-bold border-lime-400' 
                            : tag.startsWith('LINK_') 
                            ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40 font-bold'
                            : 'bg-white/5 text-zinc-300 border-white/10 hover:border-white/20'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Glassmorphic Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-neutral-800/80 mt-auto">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="justify-center whitespace-nowrap text-xs font-medium border border-[#39393D] bg-[#121215] text-white hover:bg-white hover:text-black h-9 flex items-center justify-center gap-2 rounded-lg transition-all shadow-md group/btn"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-blue-400 group-hover/btn:text-black transition-colors" />
                    <span>View Live</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="justify-center whitespace-nowrap text-xs font-medium border border-[#39393D] bg-[#121215] text-white hover:bg-white hover:text-black h-9 flex items-center justify-center gap-2 rounded-lg transition-all shadow-md group/btn"
                  >
                    <Github className="h-3.5 w-3.5 text-zinc-400 group-hover/btn:text-black transition-colors" />
                    <span>Github</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated Navigation to All Projects Page */}
        <div className="px-[4%] flex justify-center pt-6 pb-4">
          <button
            onClick={onNavigateAllProjects}
            className="justify-center whitespace-nowrap text-sm font-medium border border-[#39393D] bg-[#121215] text-white hover:bg-white hover:text-black h-11 flex items-center gap-2 rounded-xl transition-all px-8 py-3 scale-100 hover:scale-[1.02] shadow-xl group"
          >
            <span className="text-xs md:text-base font-bold font-space-grotesk">
              View All Projects Catalog
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
