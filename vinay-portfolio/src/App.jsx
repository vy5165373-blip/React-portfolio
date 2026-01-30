import { useState } from 'react';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const skills = [
    { icon: '💻', name: 'Web Development', description: 'React, Vue, Node.js' },
    { icon: '📱', name: 'Mobile Apps', description: 'React Native, Flutter' },
    { icon: '🎨', name: 'UI/UX Design', description: 'Figma, Adobe XD' },
    { icon: '⚡', name: 'DevOps', description: 'Docker, AWS, CI/CD' },
  ];

  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'Full-stack e-commerce solution with React & Node.js',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool',
      tags: ['React', 'Firebase', 'Material-UI'],
    },
    {
      title: 'Portfolio Website',
      description: 'Modern portfolio with animations',
      tags: ['React', 'Vite', 'CSS3'],
    },
  ];

  const contactInfo = {
    name: 'Vinay Y',
    phone: '+91 8088059543',
    email: 'vinay.nayaka230207@gmail.com',
    location: 'Bengaluru, India'
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="nav">
        <div className="container">
          <div className="nav-content">
            <div className="logo gradient-text">Vinay Y</div>

            {/* Desktop Menu */}
            <div className="desktop-menu">
              {navItems.map((item) => (
                <a key={item.name} href={item.href}>
                  {item.name}
                </a>
              ))}
              <a href="#contact" className="btn">
                Get In Touch
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="mobile-menu">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a
                href="#contact"
                className="btn"
                onClick={() => setIsMenuOpen(false)}
              >
                Get In Touch
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="section hero">
        <div className="container">
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Vinay Y</span>
          </h1>
          <p className="hero-subtitle">
            Full Stack Developer & UI/UX Designer crafting digital experiences that matter
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="btn">
              📧 Contact Me
            </a>
            <a href="#projects" className="btn btn-outline">
              📂 View Projects
            </a>
          </div>

          <div className="social-links">
            <a href={`mailto:${contactInfo.email}`} className="social-link">
              📧
            </a>
            <a href={`tel:${contactInfo.phone}`} className="social-link">
              📱
            </a>
            <a href="#" className="social-link">
              💼
            </a>
            <a href="#" className="social-link">
              🐱
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-grid">
            <div>
              <h3 className="text-2xl font-bold mb-4">Crafting Digital Experiences</h3>
              <p className="text-gray-300 mb-4">
                I'm a passionate full-stack developer with expertise in modern web technologies.
                I specialize in creating responsive, performant web applications with great user experiences.
              </p>
              <p className="text-gray-300 mb-6">
                With a strong foundation in both frontend and backend development,
                I bring ideas to life through clean code and thoughtful design.
              </p>
              <a href="#" className="btn">
                📄 Download Resume
              </a>
            </div>

            <div className="card">
              <h4 className="text-xl font-semibold mb-4">Personal Info</h4>
              <div className="about-info">
                <div className="about-info-item">
                  <span className="about-info-icon">📧</span>
                  <span>{contactInfo.email}</span>
                </div>
                <div className="about-info-item">
                  <span className="about-info-icon">📱</span>
                  <span>{contactInfo.phone}</span>
                </div>
                <div className="about-info-item">
                  <span className="about-info-icon">📍</span>
                  <span>{contactInfo.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="container">
          <h2 className="section-title">Skills & Expertise</h2>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div key={skill.name} className="card skill-card">
                <div className="skill-icon">
                  <span style={{ fontSize: '2rem' }}>{skill.icon}</span>
                </div>
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-description">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects-section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <div key={project.title} className="card">
                <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <a href="#" className="btn btn-outline w-full justify-center">
                  🔗 View Details
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-form">
            <div className="card">
              <form className="form-grid">
                <div className="form-group">
                  <label className="form-label">Name</label>
                  <input type="text" className="form-input" placeholder="Your name" />
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-input" placeholder="your@email.com" />
                </div>

                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">Subject</label>
                  <input type="text" className="form-input" placeholder="Subject" />
                </div>

                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">Message</label>
                  <textarea className="form-textarea" placeholder="Your message..." />
                </div>

                <div style={{ gridColumn: 'span 2' }}>
                  <button type="submit" className="btn w-full justify-center">
                    📨 Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="logo gradient-text">Vinay Y</div>

            <div className="footer-social">
              <a href={`mailto:${contactInfo.email}`}>
                📧
              </a>
              <a href={`tel:${contactInfo.phone}`}>
                📱
              </a>
              <a href="#">
                💼
              </a>
              <a href="#">
                🐱
              </a>
            </div>

            <p className="footer-text">
              © {new Date().getFullYear()} Vinay Y. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;