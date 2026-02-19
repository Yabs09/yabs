import React from 'react';
import { User, Briefcase, Code, FolderOpen, GraduationCap, Mail, Home } from 'lucide-react';
import { cn } from "@/lib/utils";

const navItems = [
  { id: 'hero', icon: Home, label: 'Home' },
  { id: 'about', icon: User, label: 'About' },
  { id: 'experience', icon: Briefcase, label: 'Experience' },
  { id: 'skills', icon: Code, label: 'Skills' },
  { id: 'projects', icon: FolderOpen, label: 'Projects' },
  { id: 'education', icon: GraduationCap, label: 'Education' },
  { id: 'contact', icon: Mail, label: 'Contact' },
];

export default function Navigation({ activeSection, onNavigate }) {
  return (
    <nav className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "group relative flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300",
              "backdrop-blur-md border",
              isActive 
                ? "bg-gradient-to-br from-indigo-500 to-purple-600 border-indigo-400/50 shadow-lg shadow-indigo-500/25" 
                : "bg-white/5 dark:bg-white/5 border-white/10 hover:bg-white/10 dark:hover:bg-white/10 hover:border-white/20"
            )}
            aria-label={item.label}
          >
            <Icon className={cn(
              "w-5 h-5 transition-all duration-300",
              isActive ? "text-white" : "text-gray-400 group-hover:text-white"
            )} />
            
            {/* Tooltip */}
            <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-gray-900/90 backdrop-blur-sm text-white text-sm font-medium opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap pointer-events-none">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}