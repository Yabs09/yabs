import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Video, FileText, AlertTriangle, FileSpreadsheet, BarChart3, Code, Layout, Database, Globe } from 'lucide-react';

const skillCategories = [
  {
    title: "Surveillance & Security",
    skills: [
      { name: "CCTV Surveillance (Dallmeier)", icon: Video, level: 95 },
      { name: "Incident Reporting & Documentation", icon: FileText, level: 90 },
      { name: "Fraud Detection & Risk Assessment", icon: AlertTriangle, level: 85 },
    ]
  },
  {
    title: "Data & Analysis",
    skills: [
      { name: "Microsoft Excel (Intermediate)", icon: FileSpreadsheet, level: 80 },
      { name: "Data Analysis", icon: BarChart3, level: 75 },
    ]
  },
  {
    title: "Web Development",
    skills: [
      { name: "HTML & CSS", icon: Code, level: 85 },
      { name: "JavaScript", icon: Code, level: 75 },
      { name: "Bootstrap", icon: Layout, level: 80 },
      { name: "PHP & MySQL", icon: Database, level: 70 },
      { name: "Website Deployment", icon: Globe, level: 75 },
    ]
  }
];

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="min-h-screen flex items-center py-20 px-6 relative">
      <div className="max-w-6xl mx-auto w-full" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 font-medium text-sm uppercase tracking-wider">Expertise</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ y: 50, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + categoryIndex * 0.1 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm"
            >
              <h3 className="text-xl font-semibold text-white mb-6 pb-4 border-b border-white/10">
                {category.title}
              </h3>
              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ x: -20, opacity: 0 }}
                      animate={isInView ? { x: 0, opacity: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.4 + categoryIndex * 0.1 + skillIndex * 0.05 }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-indigo-400" />
                        </div>
                        <span className="text-gray-200 font-medium text-sm">{skill.name}</span>
                      </div>
                      <div className="ml-11">
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${skill.level}%` } : {}}
                            transition={{ duration: 1, delay: 0.6 + categoryIndex * 0.1 + skillIndex * 0.05, ease: "easeOut" }}
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                          />
                        </div>
                        <span className="text-xs text-gray-500 mt-1 block">{skill.level}%</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Badges */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <h3 className="text-lg font-semibold text-gray-300 mb-6">Technologies I Work With</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL', 'Excel', 'Dallmeier', 'Git'].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.9 + index * 0.05 }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 text-indigo-300 font-medium hover:border-indigo-500/40 hover:from-indigo-500/20 hover:to-purple-500/20 transition-all cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}