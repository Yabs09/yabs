import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ChevronDown, Github, Linkedin, Globe } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function HeroSection({ onNavigate }) {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative px-6 py-20">
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Profile Image Placeholder */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="mb-8"
        >
          <div className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-1">
            <div className="w-full h-full rounded-full bg-gray-900 dark:bg-gray-900 flex items-center justify-center text-4xl md:text-5xl font-bold text-white">
              JL
            </div>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4"
        >
          <span className="bg-gradient-to-r from-white via-indigo-200 to-purple-200 dark:from-white dark:via-indigo-200 dark:to-purple-200 bg-clip-text text-transparent">
            John Rodel Lloren
          </span>
        </motion.h1>

        {/* Title */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 text-indigo-400 dark:text-indigo-300 font-medium">
            Data Specialist – Surveillance | Web Developer
          </span>
        </motion.div>

        {/* Location */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center justify-center gap-2 text-gray-400 mb-8"
        >
          <MapPin className="w-4 h-4" />
          <span>La Union, Philippines</span>
        </motion.div>

        {/* Summary */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-lg md:text-xl text-gray-400 dark:text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Detail-oriented surveillance professional with 9+ years of experience in casino 
          surveillance operations and security data management. Specialized in CCTV analytics, 
          incident documentation, Excel-based reporting, fraud detection, and compliance 
          monitoring using Dallmeier systems. Also experienced in building modern responsive websites.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            onClick={() => onNavigate('contact')}
            className="px-8 py-6 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold text-lg shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/40"
          >
            Get In Touch
          </Button>
          <Button
            variant="outline"
            onClick={() => onNavigate('projects')}
            className="px-8 py-6 rounded-xl border-2 border-white/20 bg-white/5 backdrop-blur-sm text-white font-semibold text-lg hover:bg-white/10 hover:border-white/30 transition-all duration-300"
          >
            View Projects
          </Button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="flex items-center justify-center gap-4 mt-10"
        >
          <a 
            href="https://johnlloren.mywebcommunity.org" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-indigo-500/50 transition-all duration-300 group"
          >
            <Globe className="w-5 h-5 text-gray-400 group-hover:text-indigo-400 transition-colors" />
          </a>
          <a 
            href="mailto:johnr630lloren@gmail.com"
            className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-indigo-500/50 transition-all duration-300 group"
          >
            <svg className="w-5 h-5 text-gray-400 group-hover:text-indigo-400 transition-colors" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="cursor-pointer"
          onClick={() => onNavigate('about')}
        >
          <ChevronDown className="w-8 h-8 text-gray-400 hover:text-indigo-400 transition-colors" />
        </motion.div>
      </motion.div>
    </section>
  );
}