import React, { useState, useEffect, useRef } from 'react';

const NasarPortfolio = () => {
  const [isDark, setIsDark] = useState(true);
  const [activeProject, setActiveProject] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((scrollTop / docHeight) * 100);

      // Check which sections are visible
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];
      const newVisible = {};
      sections.forEach(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          newVisible[section] = rect.top < window.innerHeight * 0.75;
        }
      });
      setVisibleSections(newVisible);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 1,
      title: 'Task Management System',
      description: 'RESTful backend with layered architecture (Controller-Service-Repository) featuring full CRUD operations',
      tags: ['Java', 'PostgreSQL', 'REST APIs', 'OOP'],
      color: 'from-cyan-500 to-blue-500',
      achievements: [
        'Reduced inter-module coupling by 30%',
        'Zero unhandled exceptions through rigorous validation',
        'Optimized query performance'
      ]
    },
    {
      id: 2,
      title: 'Spam Detection System',
      description: 'ML-powered anomaly detection system processing 10,000+ user records with precision-recall optimization',
      tags: ['Python', 'Machine Learning', 'Scikit-learn'],
      color: 'from-purple-500 to-pink-500',
      achievements: [
        '18% boost in classification accuracy',
        'Feature engineering for optimal model selection',
        'Minimized false negatives in fraud detection'
      ]
    },
    {
      id: 3,
      title: 'Analytics Dashboard',
      description: '3NF-normalized database with automated Power BI dashboards replacing manual reporting',
      tags: ['SQL', 'PostgreSQL', 'Power BI'],
      color: 'from-pink-500 to-rose-500',
      achievements: [
        '40% reduction in data retrieval time',
        'Automated reporting system',
        'Complex multi-table query optimization'
      ]
    }
  ];

  const skills = [
    { category: 'Languages', items: ['Java', 'Python', 'JavaScript', 'SQL'], level: 95 },
    { category: 'Backend', items: ['REST APIs', 'OOP', 'Core Java', 'Exception Handling'], level: 90 },
    { category: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript'], level: 85 },
    { category: 'Databases', items: ['PostgreSQL', 'CRUD Operations', 'Query Optimization'], level: 92 },
    { category: 'Tools', items: ['Git', 'GitHub', 'Power BI', 'VS Code'], level: 88 }
  ];

  const experience = [
    {
      role: 'Full Stack Java Intern',
      company: 'Magneq Software',
      period: 'Jan 2025 - Present',
      location: 'Hyderabad, India',
      highlights: [
        'Engineered 5+ Java modules using OOP principles',
        'Implemented structured exception handling',
        '30% code redundancy reduction',
        'Responsive UI components (HTML5, CSS3, JavaScript)'
      ]
    }
  ];

  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary: #00D9FF;
          --secondary: #A855F7;
          --accent: #FF006E;
          --bg-dark: #0a0e27;
          --bg-darker: #050811;
          --text-light: #e0e0e0;
          --text-muted: #a0a0a0;
        }

        body {
          font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: var(--bg-darker);
          color: var(--text-light);
          line-height: 1.6;
        }

        .dark { background: var(--bg-darker); color: var(--text-light); }

        /* SCROLL PROGRESS BAR */
        .scroll-progress {
          position: fixed;
          top: 0;
          left: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--primary), var(--secondary), var(--accent));
          z-index: 1000;
          transition: width 0.1s ease-out;
        }

        /* NAVIGATION */
        nav {
          position: fixed;
          top: 0;
          right: 0;
          z-index: 999;
          padding: 1.5rem 2rem;
          display: flex;
          gap: 1.5rem;
          align-items: center;
          background: rgba(10, 14, 39, 0.8);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 217, 255, 0.1);
        }

        .theme-toggle {
          width: 44px;
          height: 44px;
          border: 1px solid var(--primary);
          border-radius: 50%;
          background: transparent;
          color: var(--primary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          transition: all 0.3s ease;
        }

        .theme-toggle:hover {
          background: rgba(0, 217, 255, 0.1);
          transform: scale(1.1) rotate(20deg);
        }

        /* HERO */
        #hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding: 2rem;
        }

        .hero-bg {
          position: absolute;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0, 217, 255, 0.1) 0%, transparent 70%);
          animation: float 6s ease-in-out infinite;
          top: -200px;
          right: -200px;
        }

        .hero-bg-2 {
          position: absolute;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(168, 85, 247, 0.1) 0%, transparent 70%);
          animation: float-reverse 8s ease-in-out infinite;
          bottom: -150px;
          left: -150px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }

        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(20px) translateX(-10px); }
        }

        .hero-content {
          text-align: center;
          z-index: 10;
          animation: slideInUp 1s ease-out;
        }

        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .hero-name {
          font-size: 3.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, var(--primary), var(--secondary), var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
          animation: glitch 0.6s ease-out 0.3s both;
        }

        @keyframes glitch {
          0% { opacity: 0; transform: translateX(-10px); }
          50% { opacity: 0.7; }
          100% { opacity: 1; transform: translateX(0); }
        }

        .hero-title {
          font-size: 1.5rem;
          color: var(--text-muted);
          margin-bottom: 1rem;
          animation: fadeIn 0.8s ease-out 0.6s both;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .hero-subtitle {
          font-size: 1.1rem;
          color: var(--text-muted);
          max-width: 600px;
          margin: 0 auto 2.5rem;
          animation: fadeIn 0.8s ease-out 0.8s both;
        }

        .profile-image {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          border: 3px solid var(--primary);
          object-fit: cover;
          margin: 0 auto 2rem;
          animation: profileZoom 0.8s ease-out;
          box-shadow: 0 0 30px rgba(0, 217, 255, 0.3), inset 0 0 30px rgba(0, 217, 255, 0.1);
          transition: all 0.3s ease;
        }

        .profile-image:hover {
          box-shadow: 0 0 50px rgba(0, 217, 255, 0.5), inset 0 0 30px rgba(0, 217, 255, 0.2);
          transform: scale(1.05);
        }

        @keyframes profileZoom {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }

        .cta-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          animation: fadeIn 0.8s ease-out 1s both;
        }

        .btn {
          padding: 0.75rem 1.75rem;
          border-radius: 50px;
          border: 2px solid var(--primary);
          background: transparent;
          color: var(--primary);
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          font-family: 'Poppins', sans-serif;
        }

        .btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          transition: left 0.3s ease;
          z-index: -1;
        }

        .btn:hover::before {
          left: 0;
        }

        .btn:hover {
          color: var(--bg-dark);
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 217, 255, 0.3);
        }

        .btn-secondary {
          border-color: var(--secondary);
          color: var(--secondary);
        }

        .btn-secondary::before {
          background: linear-gradient(90deg, var(--secondary), var(--accent));
        }

        /* SECTIONS */
        section {
          padding: 5rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
        }

        section.fade-in {
          animation: sectionFadeIn 0.8s ease-out;
        }

        @keyframes sectionFadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .section-subtitle {
          font-size: 1.1rem;
          color: var(--text-muted);
          margin-bottom: 3rem;
        }

        /* ABOUT */
        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .about-card {
          padding: 2rem;
          border: 1px solid rgba(0, 217, 255, 0.2);
          border-radius: 12px;
          background: rgba(0, 217, 255, 0.05);
          backdrop-filter: blur(10px);
          animation: cardSlideIn 0.6s ease-out;
          transition: all 0.3s ease;
        }

        @keyframes cardSlideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .about-card:hover {
          border-color: var(--primary);
          background: rgba(0, 217, 255, 0.1);
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 217, 255, 0.2);
        }

        .about-card h3 {
          color: var(--primary);
          margin-bottom: 0.5rem;
        }

        .about-card p {
          color: var(--text-muted);
          font-size: 0.95rem;
        }

        /* SKILLS */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .skill-card {
          padding: 1.5rem;
          border: 1px solid rgba(168, 85, 247, 0.2);
          border-radius: 12px;
          background: rgba(168, 85, 247, 0.05);
          animation: skillFadeIn 0.6s ease-out;
        }

        @keyframes skillFadeIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .skill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .skill-header h3 {
          color: var(--secondary);
          font-size: 1.1rem;
        }

        .skill-level {
          color: var(--primary);
          font-weight: 600;
          font-size: 0.9rem;
        }

        .skill-bar {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 1rem;
        }

        .skill-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--secondary), var(--primary));
          border-radius: 3px;
          animation: fillBar 1.2s ease-out;
        }

        @keyframes fillBar {
          from { width: 0; }
          to { width: var(--level, 90%); }
        }

        .skill-items {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .skill-tag {
          padding: 0.4rem 0.8rem;
          background: rgba(0, 217, 255, 0.1);
          border: 1px solid var(--primary);
          border-radius: 20px;
          font-size: 0.85rem;
          color: var(--primary);
          transition: all 0.3s ease;
        }

        .skill-tag:hover {
          background: var(--primary);
          color: var(--bg-dark);
        }

        /* PROJECTS */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .project-card {
          border-radius: 12px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(0, 217, 255, 0.2);
          cursor: pointer;
          transition: all 0.3s ease;
          animation: projectReveal 0.6s ease-out;
        }

        @keyframes projectReveal {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        .project-card:hover {
          border-color: var(--primary);
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 217, 255, 0.2);
        }

        .project-header {
          padding: 2rem;
          background: linear-gradient(135deg, rgba(0, 217, 255, 0.15), rgba(168, 85, 247, 0.15));
          border-bottom: 1px solid rgba(0, 217, 255, 0.2);
          min-height: 150px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .project-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 0.5rem;
        }

        .project-description {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
        }

        .project-tag {
          padding: 0.4rem 0.8rem;
          background: rgba(0, 217, 255, 0.1);
          border: 1px solid rgba(0, 217, 255, 0.3);
          border-radius: 6px;
          font-size: 0.8rem;
          color: var(--primary);
        }

        /* EXPERIENCE */
        .experience-item {
          padding: 2rem;
          border-left: 3px solid var(--primary);
          background: rgba(0, 217, 255, 0.05);
          border-radius: 8px;
          margin-bottom: 2rem;
          animation: expFadeIn 0.6s ease-out;
        }

        @keyframes expFadeIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .experience-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .experience-header h3 {
          color: var(--primary);
          font-size: 1.3rem;
        }

        .experience-period {
          color: var(--secondary);
          font-weight: 600;
        }

        .experience-company {
          color: var(--text-muted);
          font-size: 0.95rem;
          margin-bottom: 1rem;
        }

        .experience-highlights {
          list-style: none;
        }

        .experience-highlights li {
          color: var(--text-muted);
          margin-bottom: 0.5rem;
          padding-left: 1.5rem;
          position: relative;
        }

        .experience-highlights li:before {
          content: '▸';
          position: absolute;
          left: 0;
          color: var(--primary);
        }

        /* CONTACT */
        .contact-form {
          max-width: 600px;
          margin: 0 auto;
        }

        .form-group {
          margin-bottom: 1.5rem;
          animation: formSlide 0.6s ease-out;
        }

        @keyframes formSlide {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          color: var(--text-light);
          font-weight: 600;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 1px solid rgba(0, 217, 255, 0.3);
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-light);
          font-family: 'Poppins', sans-serif;
          transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary);
          background: rgba(0, 217, 255, 0.1);
          box-shadow: 0 0 15px rgba(0, 217, 255, 0.2);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 120px;
        }

        /* FOOTER */
        footer {
          padding: 3rem 2rem;
          border-top: 1px solid rgba(0, 217, 255, 0.1);
          text-align: center;
          color: var(--text-muted);
        }

        .social-links {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .social-link {
          width: 44px;
          height: 44px;
          border: 1px solid var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 1.2rem;
        }

        .social-link:hover {
          background: var(--primary);
          color: var(--bg-dark);
          transform: scale(1.15);
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .hero-name { font-size: 2.5rem; }
          .hero-title { font-size: 1.2rem; }
          h2 { font-size: 2rem; }
          nav { padding: 1rem; gap: 1rem; }
          .about-grid, .skills-grid, .projects-grid {
            grid-template-columns: 1fr;
          }
          section { padding: 3rem 1rem; }
          .experience-header { flex-direction: column; }
        }
      `}
    </style>

    <div className="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>

    <nav>
      <a href="#hero" style={{ textDecoration: 'none', color: 'var(--text-light)', fontSize: '0.9rem', fontWeight: '600' }}>Nasar</a>
      <button className="theme-toggle" onClick={() => setIsDark(!isDark)} title="Toggle theme">
        {isDark ? '☀️' : '🌙'}
      </button>
    </nav>

    {/* HERO */}
    <section id="hero" className={visibleSections.hero ? 'fade-in' : ''}>
      <div className="hero-bg"></div>
      <div className="hero-bg-2"></div>
      <div className="hero-content">
        <img 
          src="/mnt/user-data/uploads/WhatsApp_Image_2026-05-11_at_3_33_36_PM.jpeg" 
          alt="Nasar Annam" 
          className="profile-image"
        />
        <h1 className="hero-name">NASAR ANNAM</h1>
        <h2 className="hero-title">Full-Stack Developer</h2>
        <p className="hero-subtitle">
          Building scalable, high-performance backend systems and beautiful frontends. 
          Specializing in Java, REST APIs, and modern web development.
        </p>
        <div className="cta-buttons">
          <button className="btn" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
            View My Work
          </button>
          <button className="btn btn-secondary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
            Get In Touch
          </button>
        </div>
      </div>
    </section>

    {/* ABOUT */}
    <section id="about" className={visibleSections.about ? 'fade-in' : ''}>
      <h2>About Me</h2>
      <p className="section-subtitle">Entry-level developer with hands-on experience in full-stack development</p>
      <div className="about-grid">
        <div className="about-card">
          <h3>🎓 Education</h3>
          <p>B.Tech in Computer Science & Engineering from Narasaraopeta Institute of Technology (2022-2026). Strong foundation in DSA, OOP, and DBMS.</p>
        </div>
        <div className="about-card">
          <h3>💼 Experience</h3>
          <p>Full Stack Java Intern at Magneq Software. Engineering robust Java modules with 30% code redundancy reduction and 100% exception handling coverage.</p>
        </div>
        <div className="about-card">
          <h3>🚀 Focus</h3>
          <p>Passionate about building structured, maintainable code. Interested in backend optimization, system design, and clean architecture principles.</p>
        </div>
      </div>
    </section>

    {/* SKILLS */}
    <section id="skills" className={visibleSections.skills ? 'fade-in' : ''}>
      <h2>Skills & Expertise</h2>
      <p className="section-subtitle">Technical proficiencies across full-stack development</p>
      <div className="skills-grid">
        {skills.map((skill, idx) => (
          <div key={idx} className="skill-card">
            <div className="skill-header">
              <h3>{skill.category}</h3>
              <span className="skill-level">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div className="skill-fill" style={{ '--level': `${skill.level}%` }}></div>
            </div>
            <div className="skill-items">
              {skill.items.map((item, i) => (
                <span key={i} className="skill-tag">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* PROJECTS */}
    <section id="projects" className={visibleSections.projects ? 'fade-in' : ''}>
      <h2>Featured Projects</h2>
      <p className="section-subtitle">Showcasing core competencies through real-world applications</p>
      <div className="projects-grid">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="project-card"
            onClick={() => setActiveProject(project)}
          >
            <div className="project-header">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
            </div>
            <div className="project-tags">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="project-tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* PROJECT MODAL */}
      {activeProject && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          align-items: 'center',
          justify-content: 'center',
          zIndex: 1001,
          padding: '1rem',
          backdropFilter: 'blur(5px)',
          animation: 'fadeIn 0.3s ease-out'
        }} onClick={() => setActiveProject(null)}>
          <div style={{
            background: 'var(--bg-dark)',
            border: '1px solid var(--primary)',
            border-radius: '12px',
            padding: '2rem',
            max-width: '600px',
            animation: 'slideInUp 0.3s ease-out',
            position: 'relative'
          }} onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setActiveProject(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'transparent',
                border: 'none',
                color: 'var(--primary)',
                fontSize: '1.5rem',
                cursor: 'pointer'
              }}
            >×</button>
            <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>{activeProject.title}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{activeProject.description}</p>
            <h4 style={{ color: 'var(--secondary)', marginBottom: '1rem', fontSize: '0.95rem' }}>Key Achievements</h4>
            <ul style={{ listStyle: 'none', marginBottom: '1.5rem' }}>
              {activeProject.achievements.map((ach, idx) => (
                <li key={idx} style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', paddingLeft: '1.5rem', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--primary)' }}>▸</span>
                  {ach}
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {activeProject.tags.map((tag, idx) => (
                <span key={idx} style={{
                  padding: '0.4rem 0.8rem',
                  background: 'rgba(0, 217, 255, 0.1)',
                  border: '1px solid var(--primary)',
                  borderRadius: '6px',
                  fontSize: '0.8rem',
                  color: 'var(--primary)'
                }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>

    {/* EXPERIENCE */}
    <section id="experience" className={visibleSections.experience ? 'fade-in' : ''}>
      <h2>Professional Experience</h2>
      <p className="section-subtitle">Career journey and professional growth</p>
      {experience.map((exp, idx) => (
        <div key={idx} className="experience-item">
          <div className="experience-header">
            <h3>{exp.role}</h3>
            <span className="experience-period">{exp.period}</span>
          </div>
          <div className="experience-company">{exp.company} • {exp.location}</div>
          <ul className="experience-highlights">
            {exp.highlights.map((highlight, i) => (
              <li key={i}>{highlight}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>

    {/* CONTACT */}
    <section id="contact" className={visibleSections.contact ? 'fade-in' : ''}>
      <h2>Let's Work Together</h2>
      <p className="section-subtitle">I'm always interested in exciting opportunities and collaborations</p>
      <form className="contact-form" onSubmit={(e) => {
        e.preventDefault();
        alert('Thanks for reaching out! I\'ll get back to you soon.');
        e.target.reset();
      }}>
        <div className="form-group">
          <label>Name</label>
          <input type="text" name="name" required placeholder="Your name" />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" required placeholder="your@email.com" />
        </div>
        <div className="form-group">
          <label>Subject</label>
          <input type="text" name="subject" required placeholder="What's this about?" />
        </div>
        <div className="form-group">
          <label>Message</label>
          <textarea name="message" required placeholder="Your message here..."></textarea>
        </div>
        <button type="submit" className="btn" style={{ width: '100%' }}>Send Message</button>
      </form>
    </section>

    {/* FOOTER */}
    <footer>
      <div className="social-links">
        <a href="https://linkedin.com/in/nasarannam" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn">in</a>
        <a href="https://github.com/nasarannam" target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub">gh</a>
        <a href="mailto:nasarvaliannam@gmail.com" className="social-link" title="Email">✉</a>
      </div>
      <p>© 2025 Nasar Annam. All rights reserved.</p>
      <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
        Built with React, crafted with 💜 and 💎
      </p>
    </footer>
  </div>
  );
};

export default NasarPortfolio;