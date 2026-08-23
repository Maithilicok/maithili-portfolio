import React from 'react';

export default function Skills() {
  const skillCategories = [
    {
      category: "Languages",
      skills: ["Java", "JavaScript (ES6+)", "TypeScript", "SQL", "HTML5", "CSS3"]
    },
    {
      category: "Frontend Development",
      skills: ["React.js (v19)", "Zustand", "Tailwind CSS", "DaisyUI", "Canvas API", "Shadcn UI"]
    },
    {
      category: "Backend & Real-Time Architecture",
      skills: ["Node.js", "Express.js", "Socket.IO", "WebSockets", "JWT & HttpOnly Auth", "REST APIs"]
    },
    {
      category: "Databases & Vector Storage",
      skills: ["MongoDB Atlas", "Qdrant (Vector DB)", "MySQL", "JDBC Driver", "PostgreSQL"]
    },
    {
      category: "AI Engineering & Intelligent Systems",
      skills: ["Gemini AI API", "RAG Pipelines", "Vector Embeddings", "Document Intelligence", "Prompt Engineering"]
    },
    {
      category: "Cloud, Infrastructure & Media",
      skills: ["Cloudinary CDN", "NodeMailer (Email OTP)", "Vercel", "Render", "Docker", "Git & GitHub"]
    },
    {
      category: "Developer Tools & UI Tech",
      skills: ["Vite", "Java Swing (GUI)", "Postman (API Testing)", "Figma", "Web Speech API"]
    },
    {
      category: "Core Computer Science",
      skills: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks", "OOP"]
    }
  ];

  return (
    <section id="skills" className="bg-[#09090B] py-16 px-4 md:px-[4%] border-b border-[#1C1C1F]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="font-space-grotesk text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
            Technical Skills & Arsenal
          </h2>
          <p className="text-secondary text-sm md:text-base mt-1 font-sans">
            Technologies, frameworks, databases, and AI systems extracted directly from my GitHub repositories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-[#121215] border border-[#1C1C1F] hover:border-[#39393D] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-space-grotesk text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                  {cat.category}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill, sIndex) => (
                    <div
                      key={sIndex}
                      className="px-3 py-1.5 rounded-lg bg-[#1C1C1F] border border-[#39393D]/70 text-xs md:text-sm font-medium text-zinc-200 hover:text-white hover:border-blue-500/50 hover:bg-[#27272A] transition-all duration-200 cursor-default font-geist-mono"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
