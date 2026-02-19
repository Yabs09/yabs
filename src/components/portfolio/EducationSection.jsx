import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Calendar, BookOpen, Award } from 'lucide-react';

export default function EducationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="min-h-screen flex items-center py-20 px-6 relative">
      <div className="max-w-4xl mx-auto w-full" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 font-medium text-sm uppercase tracking-wider">Background</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Education
          </h2>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="p-8 md:p-10 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm">
            {/* Icon */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 p-0.5 mb-8 mx-auto md:mx-0">
              <div className="w-full h-full rounded-[14px] bg-gray-900 flex items-center justify-center">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
            </div>

            <div className="text-center md:text-left">
              {/* Degree */}
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Bachelor of Computer Science
              </h3>
              
              {/* Duration */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 mb-6">
                <Calendar className="w-4 h-4" />
                <span className="font-medium">2011 – 2016</span>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Completed a comprehensive computer science program that laid the foundation for my 
                technical career. Gained extensive knowledge in programming, database management, 
                systems analysis, and software development methodologies.
              </p>

              {/* Key Areas */}
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: BookOpen, title: "Core Studies", items: ["Programming Fundamentals", "Data Structures", "Database Systems"] },
                  { icon: Award, title: "Key Skills Acquired", items: ["Problem Solving", "Systems Analysis", "Software Development"] }
                ].map((section, index) => {
                  const Icon = section.icon;
                  return (
                    <motion.div
                      key={section.title}
                      initial={{ y: 20, opacity: 0 }}
                      animate={isInView ? { y: 0, opacity: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                      className="p-5 rounded-xl bg-white/5 border border-white/10"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-indigo-400" />
                        </div>
                        <h4 className="font-semibold text-white">{section.title}</h4>
                      </div>
                      <ul className="space-y-2">
                        {section.items.map((item) => (
                          <li key={item} className="text-gray-400 text-sm flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-indigo-500/20 rounded-full blur-2xl" />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}