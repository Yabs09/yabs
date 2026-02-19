import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, Calendar, CheckCircle2 } from 'lucide-react';

const responsibilities = [
  "CCTV monitoring and real-time incident detection across casino operations",
  "Evidence review, documentation, and comprehensive incident reporting",
  "Fraud detection and risk assessment for gaming floor activities",
  "Compliance monitoring ensuring adherence to regulatory standards",
  "Data analysis using Excel for performance metrics and reporting"
];

export default function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="min-h-screen flex items-center py-20 px-6 relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-5xl mx-auto w-full" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 font-medium text-sm uppercase tracking-wider">Career</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Work Experience
          </h2>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent hidden md:block" />

          <div className="md:ml-16 p-8 md:p-10 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm relative">
            {/* Timeline Dot */}
            <div className="absolute left-0 top-10 w-4 h-4 rounded-full bg-indigo-500 border-4 border-gray-900 -translate-x-[calc(100%+1.5rem)] hidden md:block shadow-lg shadow-indigo-500/50" />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Surveillance Operator
                </h3>
                <div className="flex items-center gap-2 text-indigo-400">
                  <Building2 className="w-5 h-5" />
                  <span className="font-medium">Thunderbird Resort and Casino</span>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 shrink-0">
                <Calendar className="w-4 h-4" />
                <span className="font-medium">2017 – Present</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              As a Surveillance Operator, I oversee real-time monitoring of casino operations, 
              ensuring security and regulatory compliance through advanced CCTV systems and 
              meticulous documentation practices.
            </p>

            {/* Responsibilities */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Key Responsibilities</h4>
              <div className="grid gap-3">
                {responsibilities.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ x: -20, opacity: 0 }}
                    animate={isInView ? { x: 0, opacity: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-3 group"
                  >
                    <div className="mt-1 w-6 h-6 rounded-lg bg-indigo-500/20 flex items-center justify-center shrink-0 group-hover:bg-indigo-500/30 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                    </div>
                    <span className="text-gray-300 leading-relaxed">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Technologies/Tools */}
            <div className="mt-8 pt-8 border-t border-white/10">
              <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                Tools & Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Dallmeier CCTV', 'Excel', 'Data Analysis', 'Incident Reporting', 'Compliance Systems'].map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}