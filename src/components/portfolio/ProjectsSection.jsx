import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Globe, Database, Video, ExternalLink, Github, Folder } from 'lucide-react';
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Portfolio Website",
    description: "Personal portfolio website showcasing my skills, experience, and projects. Built with modern web technologies for optimal performance and user experience.",
    icon: Globe,
    tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    color: "from-indigo-500 to-blue-500",
    link: "https://johnlloren.mywebcommunity.org"
  },
  {
    title: "Payslip Viewer System",
    description: "A comprehensive payslip management system allowing employees to view their salary information securely. Features user authentication and database integration.",
    icon: Database,
    tags: ["PHP", "MySQL", "Bootstrap", "CSS"],
    color: "from-emerald-500 to-teal-500",
    link: null
  },
  {
    title: "CCTV Incident Reporting Dashboard",
    description: "A concept project for streamlining incident documentation and reporting in surveillance operations. Designed to improve workflow efficiency.",
    icon: Video,
    tags: ["Concept", "UI/UX", "Dashboard"],
    color: "from-purple-500 to-pink-500",
    link: null
  }
];

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="min-h-screen flex items-center py-20 px-6 relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-6xl mx-auto w-full" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 font-medium text-sm uppercase tracking-wider">Portfolio</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ y: 50, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="group relative"
              >
                <div className="h-full p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm hover:border-white/20 transition-all duration-300 flex flex-col">
                  {/* Icon Header */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.color} p-0.5 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-full h-full rounded-[10px] bg-gray-900 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium text-sm transition-colors group/link"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>View Project</span>
                      <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-gray-500 text-sm">
                      <Folder className="w-4 h-4" />
                      <span>Internal Project</span>
                    </span>
                  )}
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-300 -z-10`} />
              </motion.div>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-6">
            Interested in working together? Let's build something amazing.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <Button className="px-8 py-6 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/40">
              Start a Conversation
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}