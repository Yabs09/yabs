import React from 'react';
import { Copy, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function HTMLVersion() {
  const [copied, setCopied] = React.useState(false);

  const htmlCode = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="John Rodel Lloren - Data Specialist, Surveillance Operator & Web Developer from Philippines">
    <meta name="keywords" content="surveillance, web developer, CCTV, data specialist, Philippines">
    <meta name="author" content="John Rodel Lloren">
    <title>John Rodel Lloren - Portfolio</title>
    
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    
    <!-- Font Awesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <style>
        /* ==================== RESET & BASE ==================== */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        :root {
            --bg-primary: #0a0a1a;
            --bg-secondary: rgba(255, 255, 255, 0.05);
            --text-primary: #ffffff;
            --text-secondary: #94a3b8;
            --accent-primary: #6366f1;
            --accent-secondary: #a855f7;
            --border-color: rgba(255, 255, 255, 0.1);
            --transition: all 0.3s ease;
        }
        
        body.light-mode {
            --bg-primary: #f8fafc;
            --bg-secondary: rgba(0, 0, 0, 0.03);
            --text-primary: #0f172a;
            --text-secondary: #64748b;
            --border-color: rgba(0, 0, 0, 0.1);
        }
        
        html {
            scroll-behavior: smooth;
        }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: var(--bg-primary);
            color: var(--text-primary);
            line-height: 1.6;
            overflow-x: hidden;
            transition: var(--transition);
        }
        
        ::selection {
            background: rgba(99, 102, 241, 0.3);
            color: white;
        }
        
        /* ==================== SCROLLBAR ==================== */
        ::-webkit-scrollbar {
            width: 8px;
        }
        
        ::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.05);
        }
        
        ::-webkit-scrollbar-thumb {
            background: rgba(99, 102, 241, 0.5);
            border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
            background: rgba(99, 102, 241, 0.7);
        }
        
        /* ==================== PARTICLE CANVAS ==================== */
        #particles-canvas {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 0;
            pointer-events: none;
        }
        
        /* ==================== THEME TOGGLE ==================== */
        .theme-toggle {
            position: fixed;
            top: 1.5rem;
            right: 1.5rem;
            z-index: 1000;
            width: 48px;
            height: 48px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
            backdrop-filter: blur(10px);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: var(--transition);
        }
        
        .theme-toggle:hover {
            background: rgba(255, 255, 255, 0.1);
        }
        
        .theme-toggle i {
            font-size: 1.25rem;
            color: var(--accent-primary);
            transition: var(--transition);
        }
        
        /* ==================== NAVIGATION ==================== */
        .nav-sidebar {
            position: fixed;
            right: 2rem;
            top: 50%;
            transform: translateY(-50%);
            z-index: 999;
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
        }
        
        .nav-item {
            position: relative;
            width: 48px;
            height: 48px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: var(--transition);
        }
        
        .nav-item:hover,
        .nav-item.active {
            background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
            border-color: rgba(99, 102, 241, 0.5);
            box-shadow: 0 10px 20px rgba(99, 102, 241, 0.25);
        }
        
        .nav-item i {
            font-size: 1.25rem;
            color: var(--text-secondary);
            transition: var(--transition);
        }
        
        .nav-item:hover i,
        .nav-item.active i {
            color: white;
        }
        
        .nav-tooltip {
            position: absolute;
            right: calc(100% + 1rem);
            background: rgba(15, 15, 30, 0.95);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 8px;
            font-size: 0.875rem;
            font-weight: 500;
            white-space: nowrap;
            opacity: 0;
            pointer-events: none;
            transition: var(--transition);
        }
        
        .nav-item:hover .nav-tooltip {
            opacity: 1;
            transform: translateX(-0.5rem);
        }
        
        /* Mobile Navigation */
        .mobile-nav {
            display: none;
            position: fixed;
            bottom: 1.5rem;
            right: 1.5rem;
            z-index: 999;
        }
        
        .mobile-nav-toggle {
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
            transition: var(--transition);
        }
        
        .mobile-nav-toggle:hover {
            transform: scale(1.1);
        }
        
        .mobile-nav-menu {
            position: absolute;
            bottom: 80px;
            right: 0;
            background: rgba(15, 15, 30, 0.95);
            backdrop-filter: blur(20px);
            border: 1px solid var(--border-color);
            border-radius: 16px;
            padding: 0.5rem;
            display: none;
            flex-direction: column;
            gap: 0.25rem;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }
        
        .mobile-nav-menu.active {
            display: flex;
        }
        
        .mobile-nav-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 0.75rem 1rem;
            border-radius: 12px;
            color: var(--text-secondary);
            text-decoration: none;
            transition: var(--transition);
        }
        
        .mobile-nav-item:hover {
            background: rgba(255, 255, 255, 0.05);
            color: white;
        }
        
        @media (max-width: 768px) {
            .nav-sidebar {
                display: none;
            }
            .mobile-nav {
                display: block;
            }
        }
        
        /* ==================== SECTIONS ==================== */
        section {
            min-height: 100vh;
            padding: 5rem 1.5rem;
            position: relative;
            z-index: 10;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            width: 100%;
        }
        
        .section-header {
            text-align: center;
            margin-bottom: 4rem;
        }
        
        .section-label {
            color: var(--accent-primary);
            font-weight: 500;
            font-size: 0.875rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
        }
        
        .section-title {
            font-size: clamp(2rem, 5vw, 3rem);
            font-weight: 800;
            margin-top: 0.5rem;
            background: linear-gradient(135deg, white, #94a3b8);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        /* ==================== HERO SECTION ==================== */
        #hero {
            text-align: center;
        }
        
        .hero-avatar {
            width: 160px;
            height: 160px;
            margin: 0 auto 2rem;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
            padding: 4px;
            animation: fadeInScale 0.8s ease-out;
        }
        
        .hero-avatar-inner {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background: var(--bg-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 3rem;
            font-weight: 700;
            color: white;
        }
        
        .hero-name {
            font-size: clamp(2.5rem, 8vw, 4.5rem);
            font-weight: 800;
            margin-bottom: 1rem;
            background: linear-gradient(135deg, white, rgba(99, 102, 241, 0.8));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: fadeInUp 0.8s ease-out 0.2s both;
        }
        
        .hero-title {
            display: inline-block;
            padding: 0.5rem 1.5rem;
            border-radius: 50px;
            background: rgba(99, 102, 241, 0.1);
            border: 1px solid rgba(99, 102, 241, 0.2);
            color: var(--accent-primary);
            font-weight: 500;
            margin-bottom: 1.5rem;
            animation: fadeInUp 0.8s ease-out 0.3s both;
        }
        
        .hero-location {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            color: var(--text-secondary);
            margin-bottom: 2rem;
            animation: fadeInUp 0.8s ease-out 0.4s both;
        }
        
        .hero-description {
            max-width: 800px;
            margin: 0 auto 2.5rem;
            font-size: 1.125rem;
            color: var(--text-secondary);
            line-height: 1.8;
            animation: fadeInUp 0.8s ease-out 0.5s both;
        }
        
        .hero-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
            animation: fadeInUp 0.8s ease-out 0.6s both;
        }
        
        .btn {
            padding: 1rem 2rem;
            border-radius: 12px;
            font-weight: 600;
            font-size: 1rem;
            cursor: pointer;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            transition: var(--transition);
            border: none;
        }
        
        .btn-primary {
            background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
            color: white;
            box-shadow: 0 10px 30px rgba(99, 102, 241, 0.25);
        }
        
        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 15px 40px rgba(99, 102, 241, 0.4);
        }
        
        .btn-secondary {
            background: rgba(255, 255, 255, 0.05);
            border: 2px solid rgba(255, 255, 255, 0.2);
            color: var(--text-primary);
            backdrop-filter: blur(10px);
        }
        
        .btn-secondary:hover {
            background: rgba(255, 255, 255, 0.1);
            border-color: rgba(255, 255, 255, 0.3);
        }
        
        .hero-social {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 2.5rem;
            animation: fadeInUp 0.8s ease-out 0.7s both;
        }
        
        .social-link {
            width: 48px;
            height: 48px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-secondary);
            transition: var(--transition);
        }
        
        .social-link:hover {
            background: rgba(255, 255, 255, 0.1);
            border-color: rgba(99, 102, 241, 0.5);
            color: var(--accent-primary);
        }
        
        .scroll-indicator {
            position: absolute;
            bottom: 2rem;
            left: 50%;
            transform: translateX(-50%);
            color: var(--text-secondary);
            animation: bounce 2s infinite;
            cursor: pointer;
        }
        
        /* ==================== CARD STYLES ==================== */
        .card {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
            border-radius: 20px;
            padding: 2rem;
            backdrop-filter: blur(10px);
            transition: var(--transition);
        }
        
        .card:hover {
            border-color: rgba(99, 102, 241, 0.3);
            background: rgba(255, 255, 255, 0.08);
        }
        
        /* ==================== ABOUT SECTION ==================== */
        .about-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
            margin-top: 3rem;
        }
        
        .about-text {
            font-size: 1.125rem;
            color: var(--text-secondary);
            line-height: 1.8;
            margin-bottom: 1.5rem;
        }
        
        .about-highlight {
            color: var(--accent-primary);
            font-weight: 600;
        }
        
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1.5rem;
            margin-top: 2rem;
        }
        
        .stat-card {
            text-align: center;
            padding: 1.5rem;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
        }
        
        .stat-value {
            font-size: 2rem;
            font-weight: 700;
            color: var(--accent-primary);
        }
        
        .stat-label {
            font-size: 0.875rem;
            color: var(--text-secondary);
            margin-top: 0.5rem;
        }
        
        .highlight-card {
            padding: 1.5rem;
            border-radius: 16px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
            border: 1px solid var(--border-color);
            transition: var(--transition);
        }
        
        .highlight-card:hover {
            border-color: rgba(99, 102, 241, 0.3);
            background: rgba(99, 102, 241, 0.05);
            transform: translateY(-5px);
        }
        
        .highlight-icon {
            width: 48px;
            height: 48px;
            border-radius: 12px;
            background: rgba(99, 102, 241, 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 1rem;
        }
        
        .highlight-icon i {
            font-size: 1.5rem;
            color: var(--accent-primary);
        }
        
        .highlight-title {
            font-size: 1.125rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
        }
        
        .highlight-desc {
            font-size: 0.875rem;
            color: var(--text-secondary);
            line-height: 1.6;
        }
        
        /* ==================== EXPERIENCE SECTION ==================== */
        .experience-card {
            position: relative;
            padding: 2.5rem;
            border-radius: 24px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
            border: 1px solid var(--border-color);
            backdrop-filter: blur(10px);
        }
        
        .experience-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            flex-wrap: wrap;
            gap: 1rem;
            margin-bottom: 2rem;
        }
        
        .experience-title {
            font-size: 1.875rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
        }
        
        .experience-company {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--accent-primary);
            font-weight: 500;
        }
        
        .experience-duration {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1rem;
            border-radius: 50px;
            background: rgba(99, 102, 241, 0.1);
            border: 1px solid rgba(99, 102, 241, 0.2);
            color: var(--accent-primary);
            font-weight: 500;
        }
        
        .experience-desc {
            font-size: 1.125rem;
            color: var(--text-secondary);
            line-height: 1.8;
            margin-bottom: 2rem;
        }
        
        .responsibilities {
            list-style: none;
        }
        
        .responsibilities li {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            margin-bottom: 1rem;
            color: var(--text-secondary);
        }
        
        .responsibilities li i {
            color: var(--accent-primary);
            margin-top: 0.25rem;
        }
        
        .tech-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-top: 2rem;
            padding-top: 2rem;
            border-top: 1px solid var(--border-color);
        }
        
        .tech-tag {
            padding: 0.5rem 1rem;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
            font-size: 0.875rem;
            color: var(--text-secondary);
            transition: var(--transition);
        }
        
        .tech-tag:hover {
            border-color: rgba(99, 102, 241, 0.3);
            background: rgba(99, 102, 241, 0.05);
        }
        
        /* ==================== SKILLS SECTION ==================== */
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 2rem;
        }
        
        .skill-category {
            padding: 1.5rem;
            border-radius: 16px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
            border: 1px solid var(--border-color);
            backdrop-filter: blur(10px);
        }
        
        .skill-category h3 {
            font-size: 1.25rem;
            font-weight: 600;
            margin-bottom: 1.5rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--border-color);
        }
        
        .skill-item {
            margin-bottom: 1.5rem;
        }
        
        .skill-header {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            margin-bottom: 0.5rem;
        }
        
        .skill-icon {
            width: 32px;
            height: 32px;
            border-radius: 8px;
            background: rgba(99, 102, 241, 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .skill-icon i {
            font-size: 1rem;
            color: var(--accent-primary);
        }
        
        .skill-name {
            font-size: 0.875rem;
            font-weight: 500;
            color: var(--text-primary);
        }
        
        .skill-bar {
            height: 8px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 4px;
            overflow: hidden;
            margin-left: 40px;
        }
        
        .skill-progress {
            height: 100%;
            background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
            border-radius: 4px;
            transition: width 1s ease-out;
        }
        
        .skill-percentage {
            font-size: 0.75rem;
            color: var(--text-secondary);
            margin-left: 40px;
            margin-top: 0.25rem;
        }
        
        /* ==================== PROJECTS SECTION ==================== */
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
        }
        
        .project-card {
            position: relative;
            padding: 2rem;
            border-radius: 20px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
            border: 1px solid var(--border-color);
            backdrop-filter: blur(10px);
            transition: var(--transition);
            display: flex;
            flex-direction: column;
        }
        
        .project-card:hover {
            border-color: rgba(99, 102, 241, 0.3);
            transform: translateY(-10px);
        }
        
        .project-icon {
            width: 56px;
            height: 56px;
            border-radius: 12px;
            background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
            padding: 2px;
            margin-bottom: 1.5rem;
        }
        
        .project-icon-inner {
            width: 100%;
            height: 100%;
            border-radius: 10px;
            background: var(--bg-primary);
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .project-icon i {
            font-size: 1.5rem;
            color: white;
        }
        
        .project-title {
            font-size: 1.25rem;
            font-weight: 600;
            margin-bottom: 0.75rem;
        }
        
        .project-desc {
            color: var(--text-secondary);
            font-size: 0.875rem;
            line-height: 1.6;
            margin-bottom: 1.5rem;
            flex-grow: 1;
        }
        
        .project-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 1.5rem;
        }
        
        .project-tag {
            padding: 0.25rem 0.75rem;
            border-radius: 8px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
            font-size: 0.75rem;
            color: var(--text-secondary);
        }
        
        .project-link {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--accent-primary);
            font-weight: 500;
            font-size: 0.875rem;
            text-decoration: none;
            transition: var(--transition);
        }
        
        .project-link:hover {
            color: var(--accent-secondary);
            gap: 0.75rem;
        }
        
        /* ==================== EDUCATION SECTION ==================== */
        .education-card {
            max-width: 800px;
            margin: 0 auto;
            padding: 2.5rem;
            border-radius: 24px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
            border: 1px solid var(--border-color);
            backdrop-filter: blur(10px);
        }
        
        .education-icon {
            width: 80px;
            height: 80px;
            margin: 0 auto 2rem;
            border-radius: 16px;
            background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
            padding: 2px;
        }
        
        .education-icon-inner {
            width: 100%;
            height: 100%;
            border-radius: 14px;
            background: var(--bg-primary);
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .education-icon i {
            font-size: 2.5rem;
            color: white;
        }
        
        .education-degree {
            font-size: 1.875rem;
            font-weight: 700;
            margin-bottom: 1rem;
            text-align: center;
        }
        
        .education-duration {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1rem;
            border-radius: 50px;
            background: rgba(99, 102, 241, 0.1);
            border: 1px solid rgba(99, 102, 241, 0.2);
            color: var(--accent-primary);
            font-weight: 500;
            margin-bottom: 1.5rem;
        }
        
        .education-desc {
            font-size: 1.125rem;
            color: var(--text-secondary);
            line-height: 1.8;
            margin-bottom: 2rem;
            text-align: center;
        }
        
        .education-details {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1rem;
        }
        
        .education-detail-card {
            padding: 1.25rem;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
        }
        
        .education-detail-header {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            margin-bottom: 0.75rem;
        }
        
        .education-detail-icon {
            width: 32px;
            height: 32px;
            border-radius: 8px;
            background: rgba(99, 102, 241, 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .education-detail-icon i {
            color: var(--accent-primary);
        }
        
        .education-detail-title {
            font-weight: 600;
        }
        
        .education-detail-list {
            list-style: none;
        }
        
        .education-detail-list li {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.875rem;
            color: var(--text-secondary);
            margin-bottom: 0.5rem;
        }
        
        .education-detail-list li i {
            width: 6px;
            height: 6px;
            background: var(--accent-primary);
            border-radius: 50%;
        }
        
        /* ==================== CONTACT SECTION ==================== */
        .contact-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 2rem;
        }
        
        .contact-info {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 1rem;
            margin-bottom: 2rem;
        }
        
        .contact-item {
            padding: 1.25rem;
            border-radius: 12px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
            border: 1px solid var(--border-color);
            transition: var(--transition);
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        
        .contact-item:hover {
            border-color: rgba(99, 102, 241, 0.3);
            background: rgba(99, 102, 241, 0.05);
        }
        
        .contact-item-icon {
            width: 48px;
            height: 48px;
            border-radius: 12px;
            background: rgba(99, 102, 241, 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        
        .contact-item-icon i {
            font-size: 1.25rem;
            color: var(--accent-primary);
        }
        
        .contact-item-label {
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: var(--text-secondary);
        }
        
        .contact-item-value {
            font-weight: 500;
            font-size: 0.875rem;
        }
        
        .cv-download {
            padding: 1.5rem;
            border-radius: 16px;
            background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1));
            border: 1px solid rgba(99, 102, 241, 0.2);
            margin-top: 2rem;
        }
        
        .cv-download h3 {
            font-size: 1.125rem;
            margin-bottom: 0.75rem;
        }
        
        .cv-download p {
            color: var(--text-secondary);
            font-size: 0.875rem;
            margin-bottom: 1rem;
        }
        
        .contact-form {
            padding: 2rem;
            border-radius: 16px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
            border: 1px solid var(--border-color);
            backdrop-filter: blur(10px);
        }
        
        .form-group {
            margin-bottom: 1.5rem;
        }
        
        .form-label {
            display: block;
            font-size: 0.875rem;
            font-weight: 500;
            margin-bottom: 0.5rem;
            color: var(--text-secondary);
        }
        
        .form-input,
        .form-textarea {
            width: 100%;
            padding: 0.75rem 1rem;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            font-family: inherit;
            font-size: 1rem;
            transition: var(--transition);
        }
        
        .form-input:focus,
        .form-textarea:focus {
            outline: none;
            border-color: rgba(99, 102, 241, 0.5);
            background: rgba(255, 255, 255, 0.08);
        }
        
        .form-textarea {
            resize: vertical;
            min-height: 120px;
        }
        
        .form-submit {
            width: 100%;
            padding: 1rem;
            border-radius: 12px;
            background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
            color: white;
            font-weight: 600;
            border: none;
            cursor: pointer;
            transition: var(--transition);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
        }
        
        .form-submit:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
        }
        
        .form-submit:disabled {
            opacity: 0.7;
            cursor: not-allowed;
        }
        
        .footer {
            text-align: center;
            padding-top: 2rem;
            margin-top: 4rem;
            border-top: 1px solid var(--border-color);
            color: var(--text-secondary);
            font-size: 0.875rem;
        }
        
        /* ==================== ANIMATIONS ==================== */
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes fadeInScale {
            from {
                opacity: 0;
                transform: scale(0.8);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }
        
        @keyframes bounce {
            0%, 100% {
                transform: translateX(-50%) translateY(0);
            }
            50% {
                transform: translateX(-50%) translateY(10px);
            }
        }
        
        .fade-in {
            opacity: 0;
            animation: fadeInUp 0.8s ease-out forwards;
        }
        
        /* ==================== RESPONSIVE ==================== */
        @media (max-width: 768px) {
            section {
                padding: 4rem 1rem;
            }
            
            .stats-grid {
                grid-template-columns: 1fr;
            }
            
            .hero-buttons {
                flex-direction: column;
                width: 100%;
            }
            
            .btn {
                width: 100%;
                justify-content: center;
            }
            
            .experience-header {
                flex-direction: column;
            }
            
            .skills-grid {
                grid-template-columns: 1fr;
            }
            
            .projects-grid {
                grid-template-columns: 1fr;
            }
            
            .contact-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <!-- Particle Background Canvas -->
    <canvas id="particles-canvas"></canvas>
    
    <!-- Theme Toggle -->
    <button class="theme-toggle" id="theme-toggle" aria-label="Toggle theme">
        <i class="fas fa-moon"></i>
    </button>
    
    <!-- Desktop Navigation -->
    <nav class="nav-sidebar">
        <a href="#hero" class="nav-item" data-section="hero">
            <i class="fas fa-home"></i>
            <span class="nav-tooltip">Home</span>
        </a>
        <a href="#about" class="nav-item" data-section="about">
            <i class="fas fa-user"></i>
            <span class="nav-tooltip">About</span>
        </a>
        <a href="#experience" class="nav-item" data-section="experience">
            <i class="fas fa-briefcase"></i>
            <span class="nav-tooltip">Experience</span>
        </a>
        <a href="#skills" class="nav-item" data-section="skills">
            <i class="fas fa-code"></i>
            <span class="nav-tooltip">Skills</span>
        </a>
        <a href="#projects" class="nav-item" data-section="projects">
            <i class="fas fa-folder-open"></i>
            <span class="nav-tooltip">Projects</span>
        </a>
        <a href="#education" class="nav-item" data-section="education">
            <i class="fas fa-graduation-cap"></i>
            <span class="nav-tooltip">Education</span>
        </a>
        <a href="#contact" class="nav-item" data-section="contact">
            <i class="fas fa-envelope"></i>
            <span class="nav-tooltip">Contact</span>
        </a>
    </nav>
    
    <!-- Mobile Navigation -->
    <div class="mobile-nav">
        <button class="mobile-nav-toggle" id="mobile-nav-toggle">
            <i class="fas fa-bars"></i>
        </button>
        <div class="mobile-nav-menu" id="mobile-nav-menu">
            <a href="#hero" class="mobile-nav-item">
                <i class="fas fa-home"></i>
                <span>Home</span>
            </a>
            <a href="#about" class="mobile-nav-item">
                <i class="fas fa-user"></i>
                <span>About</span>
            </a>
            <a href="#experience" class="mobile-nav-item">
                <i class="fas fa-briefcase"></i>
                <span>Experience</span>
            </a>
            <a href="#skills" class="mobile-nav-item">
                <i class="fas fa-code"></i>
                <span>Skills</span>
            </a>
            <a href="#projects" class="mobile-nav-item">
                <i class="fas fa-folder-open"></i>
                <span>Projects</span>
            </a>
            <a href="#education" class="mobile-nav-item">
                <i class="fas fa-graduation-cap"></i>
                <span>Education</span>
            </a>
            <a href="#contact" class="mobile-nav-item">
                <i class="fas fa-envelope"></i>
                <span>Contact</span>
            </a>
        </div>
    </div>
    
    <!-- Hero Section -->
    <section id="hero">
        <div class="container">
            <div class="hero-avatar">
                <div class="hero-avatar-inner">JL</div>
            </div>
            <h1 class="hero-name">John Rodel Lloren</h1>
            <div class="hero-title">Data Specialist – Surveillance | Web Developer</div>
            <div class="hero-location">
                <i class="fas fa-map-marker-alt"></i>
                <span>La Union, Philippines</span>
            </div>
            <p class="hero-description">
                Detail-oriented surveillance professional with 9+ years of experience in casino 
                surveillance operations and security data management. Specialized in CCTV analytics, 
                incident documentation, Excel-based reporting, fraud detection, and compliance 
                monitoring using Dallmeier systems. Also experienced in building modern responsive websites.
            </p>
            <div class="hero-buttons">
                <a href="#contact" class="btn btn-primary">
                    <i class="fas fa-envelope"></i>
                    Get In Touch
                </a>
                <a href="#projects" class="btn btn-secondary">
                    <i class="fas fa-folder-open"></i>
                    View Projects
                </a>
            </div>
            <div class="hero-social">
                <a href="https://johnlloren.mywebcommunity.org" target="_blank" class="social-link">
                    <i class="fas fa-globe"></i>
                </a>
                <a href="mailto:johnr630lloren@gmail.com" class="social-link">
                    <i class="fas fa-envelope"></i>
                </a>
            </div>
            <div class="scroll-indicator">
                <i class="fas fa-chevron-down"></i>
            </div>
        </div>
    </section>
    
    <!-- About Section -->
    <section id="about">
        <div class="container">
            <div class="section-header">
                <div class="section-label">About Me</div>
                <h2 class="section-title">Who I Am</h2>
            </div>
            
            <div class="about-content">
                <p class="about-text">
                    I'm a dedicated <span class="about-highlight">Data Specialist</span> and 
                    <span class="about-highlight">Surveillance Operator</span> with a passion for security 
                    technology and web development. My journey began in 2017 at 
                    <span class="about-highlight">Thunderbird Resort and Casino</span>, where I've honed my 
                    skills in real-time monitoring and data analysis.
                </p>
                
                <p class="about-text">
                    With extensive experience in <span class="about-highlight">Dallmeier CCTV systems</span>, 
                    I specialize in incident detection, fraud prevention, and compliance monitoring. My technical 
                    background in computer science enables me to leverage data effectively for security operations.
                </p>
                
                <p class="about-text">
                    Beyond surveillance, I'm passionate about <span class="about-highlight">web development</span>. 
                    I build responsive, modern websites using HTML, CSS, JavaScript, Bootstrap, and PHP/MySQL, 
                    combining my technical skills to create practical solutions.
                </p>
                
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-value">9+</div>
                        <div class="stat-label">Years Experience</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">2017</div>
                        <div class="stat-label">Since</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">100%</div>
                        <div class="stat-label">Dedication</div>
                    </div>
                </div>
            </div>
            
            <div class="about-grid">
                <div class="highlight-card">
                    <div class="highlight-icon">
                        <i class="fas fa-video"></i>
                    </div>
                    <h3 class="highlight-title">CCTV Expert</h3>
                    <p class="highlight-desc">Proficient with Dallmeier surveillance systems for comprehensive monitoring</p>
                </div>
                
                <div class="highlight-card">
                    <div class="highlight-icon">
                        <i class="fas fa-shield-alt"></i>
                    </div>
                    <h3 class="highlight-title">Security Operations</h3>
                    <p class="highlight-desc">Casino surveillance since 2017 at Thunderbird Resort & Casino</p>
                </div>
                
                <div class="highlight-card">
                    <div class="highlight-icon">
                        <i class="fas fa-chart-bar"></i>
                    </div>
                    <h3 class="highlight-title">Data Analysis</h3>
                    <p class="highlight-desc">Intermediate Excel skills including pivot tables and advanced reporting</p>
                </div>
                
                <div class="highlight-card">
                    <div class="highlight-icon">
                        <i class="fas fa-code"></i>
                    </div>
                    <h3 class="highlight-title">Web Development</h3>
                    <p class="highlight-desc">Building modern websites with HTML, CSS, JavaScript, Bootstrap & PHP</p>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Experience Section -->
    <section id="experience">
        <div class="container">
            <div class="section-header">
                <div class="section-label">Career</div>
                <h2 class="section-title">Work Experience</h2>
            </div>
            
            <div class="experience-card">
                <div class="experience-header">
                    <div>
                        <h3 class="experience-title">Surveillance Operator</h3>
                        <div class="experience-company">
                            <i class="fas fa-building"></i>
                            Thunderbird Resort and Casino
                        </div>
                    </div>
                    <div class="experience-duration">
                        <i class="fas fa-calendar-alt"></i>
                        2017 – Present
                    </div>
                </div>
                
                <p class="experience-desc">
                    As a Surveillance Operator, I oversee real-time monitoring of casino operations, 
                    ensuring security and regulatory compliance through advanced CCTV systems and 
                    meticulous documentation practices.
                </p>
                
                <h4 style="font-weight: 600; margin-bottom: 1rem;">Key Responsibilities</h4>
                <ul class="responsibilities">
                    <li>
                        <i class="fas fa-check-circle"></i>
                        CCTV monitoring and real-time incident detection across casino operations
                    </li>
                    <li>
                        <i class="fas fa-check-circle"></i>
                        Evidence review, documentation, and comprehensive incident reporting
                    </li>
                    <li>
                        <i class="fas fa-check-circle"></i>
                        Fraud detection and risk assessment for gaming floor activities
                    </li>
                    <li>
                        <i class="fas fa-check-circle"></i>
                        Compliance monitoring ensuring adherence to regulatory standards
                    </li>
                    <li>
                        <i class="fas fa-check-circle"></i>
                        Data analysis using Excel for performance metrics and reporting
                    </li>
                </ul>
                
                <div class="tech-tags">
                    <span class="tech-tag">Dallmeier CCTV</span>
                    <span class="tech-tag">Excel</span>
                    <span class="tech-tag">Data Analysis</span>
                    <span class="tech-tag">Incident Reporting</span>
                    <span class="tech-tag">Compliance Systems</span>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Skills Section -->
    <section id="skills">
        <div class="container">
            <div class="section-header">
                <div class="section-label">Expertise</div>
                <h2 class="section-title">Skills & Technologies</h2>
            </div>
            
            <div class="skills-grid">
                <div class="skill-category">
                    <h3>Surveillance & Security</h3>
                    <div class="skill-item">
                        <div class="skill-header">
                            <div class="skill-icon">
                                <i class="fas fa-video"></i>
                            </div>
                            <span class="skill-name">CCTV Surveillance (Dallmeier)</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" data-progress="95"></div>
                        </div>
                        <div class="skill-percentage">95%</div>
                    </div>
                    
                    <div class="skill-item">
                        <div class="skill-header">
                            <div class="skill-icon">
                                <i class="fas fa-file-alt"></i>
                            </div>
                            <span class="skill-name">Incident Reporting & Documentation</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" data-progress="90"></div>
                        </div>
                        <div class="skill-percentage">90%</div>
                    </div>
                    
                    <div class="skill-item">
                        <div class="skill-header">
                            <div class="skill-icon">
                                <i class="fas fa-exclamation-triangle"></i>
                            </div>
                            <span class="skill-name">Fraud Detection & Risk Assessment</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" data-progress="85"></div>
                        </div>
                        <div class="skill-percentage">85%</div>
                    </div>
                </div>
                
                <div class="skill-category">
                    <h3>Data & Analysis</h3>
                    <div class="skill-item">
                        <div class="skill-header">
                            <div class="skill-icon">
                                <i class="fas fa-file-excel"></i>
                            </div>
                            <span class="skill-name">Microsoft Excel (Intermediate)</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" data-progress="80"></div>
                        </div>
                        <div class="skill-percentage">80%</div>
                    </div>
                    
                    <div class="skill-item">
                        <div class="skill-header">
                            <div class="skill-icon">
                                <i class="fas fa-chart-line"></i>
                            </div>
                            <span class="skill-name">Data Analysis</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" data-progress="75"></div>
                        </div>
                        <div class="skill-percentage">75%</div>
                    </div>
                </div>
                
                <div class="skill-category">
                    <h3>Web Development</h3>
                    <div class="skill-item">
                        <div class="skill-header">
                            <div class="skill-icon">
                                <i class="fas fa-code"></i>
                            </div>
                            <span class="skill-name">HTML & CSS</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" data-progress="85"></div>
                        </div>
                        <div class="skill-percentage">85%</div>
                    </div>
                    
                    <div class="skill-item">
                        <div class="skill-header">
                            <div class="skill-icon">
                                <i class="fab fa-js"></i>
                            </div>
                            <span class="skill-name">JavaScript</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" data-progress="75"></div>
                        </div>
                        <div class="skill-percentage">75%</div>
                    </div>
                    
                    <div class="skill-item">
                        <div class="skill-header">
                            <div class="skill-icon">
                                <i class="fab fa-bootstrap"></i>
                            </div>
                            <span class="skill-name">Bootstrap</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" data-progress="80"></div>
                        </div>
                        <div class="skill-percentage">80%</div>
                    </div>
                    
                    <div class="skill-item">
                        <div class="skill-header">
                            <div class="skill-icon">
                                <i class="fas fa-database"></i>
                            </div>
                            <span class="skill-name">PHP & MySQL</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" data-progress="70"></div>
                        </div>
                        <div class="skill-percentage">70%</div>
                    </div>
                    
                    <div class="skill-item">
                        <div class="skill-header">
                            <div class="skill-icon">
                                <i class="fas fa-globe"></i>
                            </div>
                            <span class="skill-name">Website Deployment</span>
                        </div>
                        <div class="skill-bar">
                            <div class="skill-progress" data-progress="75"></div>
                        </div>
                        <div class="skill-percentage">75%</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Projects Section -->
    <section id="projects">
        <div class="container">
            <div class="section-header">
                <div class="section-label">Portfolio</div>
                <h2 class="section-title">Featured Projects</h2>
            </div>
            
            <div class="projects-grid">
                <div class="project-card">
                    <div class="project-icon">
                        <div class="project-icon-inner">
                            <i class="fas fa-globe"></i>
                        </div>
                    </div>
                    <h3 class="project-title">Portfolio Website</h3>
                    <p class="project-desc">
                        Personal portfolio website showcasing my skills, experience, and projects. 
                        Built with modern web technologies for optimal performance and user experience.
                    </p>
                    <div class="project-tags">
                        <span class="project-tag">HTML</span>
                        <span class="project-tag">CSS</span>
                        <span class="project-tag">JavaScript</span>
                        <span class="project-tag">Bootstrap</span>
                    </div>
                    <a href="https://johnlloren.mywebcommunity.org" target="_blank" class="project-link">
                        <i class="fas fa-external-link-alt"></i>
                        View Project
                        <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
                
                <div class="project-card">
                    <div class="project-icon">
                        <div class="project-icon-inner">
                            <i class="fas fa-database"></i>
                        </div>
                    </div>
                    <h3 class="project-title">Payslip Viewer System</h3>
                    <p class="project-desc">
                        A comprehensive payslip management system allowing employees to view their 
                        salary information securely. Features user authentication and database integration.
                    </p>
                    <div class="project-tags">
                        <span class="project-tag">PHP</span>
                        <span class="project-tag">MySQL</span>
                        <span class="project-tag">Bootstrap</span>
                        <span class="project-tag">CSS</span>
                    </div>
                    <span class="project-link" style="color: var(--text-secondary); cursor: default;">
                        <i class="fas fa-folder"></i>
                        Internal Project
                    </span>
                </div>
                
                <div class="project-card">
                    <div class="project-icon">
                        <div class="project-icon-inner">
                            <i class="fas fa-video"></i>
                        </div>
                    </div>
                    <h3 class="project-title">CCTV Incident Reporting Dashboard</h3>
                    <p class="project-desc">
                        A concept project for streamlining incident documentation and reporting in 
                        surveillance operations. Designed to improve workflow efficiency.
                    </p>
                    <div class="project-tags">
                        <span class="project-tag">Concept</span>
                        <span class="project-tag">UI/UX</span>
                        <span class="project-tag">Dashboard</span>
                    </div>
                    <span class="project-link" style="color: var(--text-secondary); cursor: default;">
                        <i class="fas fa-folder"></i>
                        Concept Project
                    </span>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Education Section -->
    <section id="education">
        <div class="container">
            <div class="section-header">
                <div class="section-label">Background</div>
                <h2 class="section-title">Education</h2>
            </div>
            
            <div class="education-card">
                <div class="education-icon">
                    <div class="education-icon-inner">
                        <i class="fas fa-graduation-cap"></i>
                    </div>
                </div>
                
                <h3 class="education-degree">Bachelor of Computer Science</h3>
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <span class="education-duration">
                        <i class="fas fa-calendar-alt"></i>
                        2011 – 2016
                    </span>
                </div>
                
                <p class="education-desc">
                    Completed a comprehensive computer science program that laid the foundation for my 
                    technical career. Gained extensive knowledge in programming, database management, 
                    systems analysis, and software development methodologies.
                </p>
                
                <div class="education-details">
                    <div class="education-detail-card">
                        <div class="education-detail-header">
                            <div class="education-detail-icon">
                                <i class="fas fa-book"></i>
                            </div>
                            <h4 class="education-detail-title">Core Studies</h4>
                        </div>
                        <ul class="education-detail-list">
                            <li><i></i>Programming Fundamentals</li>
                            <li><i></i>Data Structures</li>
                            <li><i></i>Database Systems</li>
                        </ul>
                    </div>
                    
                    <div class="education-detail-card">
                        <div class="education-detail-header">
                            <div class="education-detail-icon">
                                <i class="fas fa-award"></i>
                            </div>
                            <h4 class="education-detail-title">Key Skills Acquired</h4>
                        </div>
                        <ul class="education-detail-list">
                            <li><i></i>Problem Solving</li>
                            <li><i></i>Systems Analysis</li>
                            <li><i></i>Software Development</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Contact Section -->
    <section id="contact">
        <div class="container">
            <div class="section-header">
                <div class="section-label">Get In Touch</div>
                <h2 class="section-title">Contact Me</h2>
                <p style="color: var(--text-secondary); margin-top: 1rem; max-width: 600px; margin-left: auto; margin-right: auto;">
                    Have a project in mind or want to discuss opportunities? I'd love to hear from you.
                </p>
            </div>
            
            <div class="contact-grid">
                <div>
                    <div class="contact-info">
                        <a href="tel:+639773649483" class="contact-item">
                            <div class="contact-item-icon">
                                <i class="fas fa-phone"></i>
                            </div>
                            <div>
                                <div class="contact-item-label">Phone</div>
                                <div class="contact-item-value">+63 977 364 9483</div>
                            </div>
                        </a>
                        
                        <a href="mailto:johnr630lloren@gmail.com" class="contact-item">
                            <div class="contact-item-icon">
                                <i class="fas fa-envelope"></i>
                            </div>
                            <div>
                                <div class="contact-item-label">Email</div>
                                <div class="contact-item-value">johnr630lloren@gmail.com</div>
                            </div>
                        </a>
                        
                        <div class="contact-item">
                            <div class="contact-item-icon">
                                <i class="fas fa-map-marker-alt"></i>
                            </div>
                            <div>
                                <div class="contact-item-label">Location</div>
                                <div class="contact-item-value">La Union, Philippines</div>
                            </div>
                        </div>
                        
                        <a href="https://johnlloren.mywebcommunity.org" target="_blank" class="contact-item">
                            <div class="contact-item-icon">
                                <i class="fas fa-globe"></i>
                            </div>
                            <div>
                                <div class="contact-item-label">Website</div>
                                <div class="contact-item-value">johnlloren.mywebcommunity.org</div>
                            </div>
                        </a>
                    </div>
                    
                    <div class="cv-download">
                        <h3>Download My Resume</h3>
                        <p>Get a comprehensive overview of my experience, skills, and qualifications.</p>
                        <a href="https://drive.google.com/uc?export=download&id=YOUR_FILE_ID" target="_blank" class="btn btn-primary" style="display: inline-flex;">
                            <i class="fas fa-download"></i>
                            Download CV
                        </a>
                    </div>
                </div>
                
                <form class="contact-form" id="contact-form">
                    <h3 style="margin-bottom: 1.5rem;">Send a Message</h3>
                    
                    <div class="form-group">
                        <label for="name" class="form-label">Your Name</label>
                        <input type="text" id="name" name="name" class="form-input" placeholder="John Doe" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="email" class="form-label">Email Address</label>
                        <input type="email" id="email" name="email" class="form-input" placeholder="john@example.com" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="message" class="form-label">Message</label>
                        <textarea id="message" name="message" class="form-textarea" placeholder="Tell me about your project..." required></textarea>
                    </div>
                    
                    <button type="submit" class="form-submit">
                        <i class="fas fa-paper-plane"></i>
                        <span>Send Message</span>
                    </button>
                </form>
            </div>
            
            <div class="footer">
                <p>© 2024 John Rodel Lloren. All rights reserved.</p>
            </div>
        </div>
    </section>
    
    <script>
        // ==================== THEME TOGGLE ====================
        const themeToggle = document.getElementById('theme-toggle');
        const body = document.body;
        
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            const icon = themeToggle.querySelector('i');
            if (body.classList.contains('light-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        });
        
        // ==================== NAVIGATION ACTIVE STATE ====================
        const navItems = document.querySelectorAll('.nav-item');
        const sections = document.querySelectorAll('section');
        
        function setActiveNav() {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });
            
            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('data-section') === current) {
                    item.classList.add('active');
                }
            });
        }
        
        window.addEventListener('scroll', setActiveNav);
        
        // ==================== MOBILE NAVIGATION ====================
        const mobileNavToggle = document.getElementById('mobile-nav-toggle');
        const mobileNavMenu = document.getElementById('mobile-nav-menu');
        
        mobileNavToggle.addEventListener('click', () => {
            mobileNavMenu.classList.toggle('active');
            const icon = mobileNavToggle.querySelector('i');
            if (mobileNavMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close mobile menu when clicking a link
        document.querySelectorAll('.mobile-nav-item').forEach(item => {
            item.addEventListener('click', () => {
                mobileNavMenu.classList.remove('active');
                mobileNavToggle.querySelector('i').classList.remove('fa-times');
                mobileNavToggle.querySelector('i').classList.add('fa-bars');
            });
        });
        
        // ==================== SMOOTH SCROLLING ====================
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // ==================== SKILL PROGRESS ANIMATION ====================
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBars = entry.target.querySelectorAll('.skill-progress');
                    progressBars.forEach(bar => {
                        const progress = bar.getAttribute('data-progress');
                        bar.style.width = progress + '%';
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        const skillsSection = document.getElementById('skills');
        if (skillsSection) {
            observer.observe(skillsSection);
        }
        
        // ==================== PARTICLE BACKGROUND ====================
        const canvas = document.getElementById('particles-canvas');
        const ctx = canvas.getContext('2d');
        let particles = [];
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        });
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random() * 0.5 + 0.2;
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }
            
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = \`rgba(99, 102, 241, \${this.opacity})\`;
                ctx.fill();
            }
        }
        
        function initParticles() {
            particles = [];
            const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
            for (let i = 0; i < Math.min(particleCount, 100); i++) {
                particles.push(new Particle());
            }
        }
        
        function connectParticles() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 120) {
                        ctx.beginPath();
                        ctx.strokeStyle = \`rgba(99, 102, 241, \${0.1 * (1 - distance / 120)})\`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }
        
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            
            connectParticles();
            requestAnimationFrame(animate);
        }
        
        initParticles();
        animate();
        
        // ==================== CONTACT FORM ====================
        const contactForm = document.getElementById('contact-form');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.form-submit');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> <span>Message Sent!</span>';
                contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                }, 3000);
            }, 1500);
        });
        
        // ==================== FADE IN ANIMATIONS ====================
        const fadeElements = document.querySelectorAll('.card, .highlight-card, .project-card, .skill-category');
        
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    fadeObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        fadeElements.forEach(element => {
            fadeObserver.observe(element);
        });
    </script>
</body>
</html>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(htmlCode);
    setCopied(true);
    toast.success('HTML code copied to clipboard!');
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            📄 Your Complete HTML Portfolio
          </h1>
          <p className="text-gray-300 text-lg mb-6">
            Copy the code below and paste it into a new <code className="px-2 py-1 bg-indigo-500/20 rounded text-indigo-300">.html</code> file
          </p>
          
          {/* Instructions */}
          <div className="inline-block bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-6 text-left max-w-2xl mb-6">
            <h3 className="text-xl font-semibold text-white mb-3">📋 How to Use:</h3>
            <ol className="space-y-2 text-gray-300">
              <li>1. Click the <strong>Copy Code</strong> button below</li>
              <li>2. Create a new file called <code className="px-2 py-1 bg-gray-700 rounded">portfolio.html</code></li>
              <li>3. Paste the code into the file</li>
              <li>4. Open the file in your browser or upload to your web host</li>
              <li>5. Update the Google Drive CV link (search for YOUR_FILE_ID)</li>
            </ol>
          </div>
          
          <Button
            onClick={handleCopy}
            size="lg"
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-8 py-6 rounded-xl shadow-lg"
          >
            {copied ? (
              <>
                <CheckCircle className="w-5 h-5 mr-2" />
                Copied to Clipboard!
              </>
            ) : (
              <>
                <Copy className="w-5 h-5 mr-2" />
                Copy Complete HTML Code
              </>
            )}
          </Button>
        </div>

        {/* Code Display */}
        <div className="bg-gray-950 rounded-xl border border-gray-700 overflow-hidden">
          <div className="bg-gray-800 px-6 py-3 border-b border-gray-700 flex items-center justify-between">
            <span className="text-gray-300 font-mono text-sm">portfolio.html</span>
            <span className="text-gray-500 text-xs">{htmlCode.length.toLocaleString()} characters</span>
          </div>
          <pre className="p-6 overflow-x-auto max-h-96">
            <code className="text-gray-300 text-sm font-mono leading-relaxed">
              {htmlCode}
            </code>
          </pre>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <div className="inline-block bg-amber-500/10 border border-amber-500/30 rounded-xl p-4">
            <p className="text-amber-200 text-sm">
              ⚠️ <strong>Note:</strong> This HTML file won't work in Base44 preview. 
              You need to save it and open it in a regular browser or upload to your hosting.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}