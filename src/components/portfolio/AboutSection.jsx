import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Video, BarChart3, Code2, Shield } from 'lucide-react';

const highlights = [
  {
    icon: Video,
    title: "CCTV Expert",
    description: "Proficient with Dallmeier surveillance systems for comprehensive monitoring"
  },
  {
    icon: Shield,
    title: "Security Operations",
    description: "Casino surveillance since 2017 at Thunderbird Resort & Casino"
  },
  {
    icon: BarChart3,
    title: "Data Analysis",
    description: "Intermediate Excel skills including pivot tables and advanced reporting"
  },
  {
    icon: Code2,
    title: "Web Development",
    description: "Building modern websites with HTML, CSS, JavaScript, Bootstrap & PHP"
  }
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="min-h-screen flex items-center py-20 px-6 relative">
      <div className="max-w-6xl mx-auto w-full" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 font-medium text-sm uppercase tracking-wider">About Me</span>
          <h2 className="text-3xl md:text-5xl font-bold mt-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Who I Am
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm a dedicated <span className="text-indigo-400 font-semibold">Data Specialist</span> and{' '}
              <span className="text-purple-400 font-semibold">Surveillance Operator</span> with a passion 
              for security technology and web development. My journey began in 2017 at{' '}
              <span className="text-white font-medium">Thunderbird Resort and Casino</span>, where I've 
              honed my skills in real-time monitoring and data analysis.
            </p>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              With extensive experience in <span className="text-white font-medium">Dallmeier CCTV systems</span>, 
              I specialize in incident detection, fraud prevention, and compliance monitoring. My technical 
              background in computer science enables me to leverage data effectively for security operations.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              Beyond surveillance, I'm passionate about <span className="text-indigo-400 font-medium">web development</span>. 
              I build responsive, modern websites using HTML, CSS, JavaScript, Bootstrap, and PHP/MySQL, 
              combining my technical skills to create practical solutions.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              {[
                { value: "9+", label: "Years Experience" },
                { value: "2017", label: "Since" },
                { value: "100%", label: "Dedication" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="text-center p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <div className="text-2xl md:text-3xl font-bold text-indigo-400">{stat.value}</div>
                  <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ y: 30, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="group p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 hover:border-indigo-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}