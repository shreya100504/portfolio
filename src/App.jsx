import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import "./App.css";
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Mail,
  Menu,
  X,
  Download,
  Code2,
  BrainCircuit,
  Database,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

const navLinks = [
  "Home",
  "About",
  "Projects",
  "Skills",
  "Education",
  "Contact",
];

const projects = [
  {
    number: "01",
    title: "HireHub",
    category: "Full-Stack Development",
    description:
      "A job portal and recruitment management system featuring role-based authentication, job search, applications, notifications, and skill-based job matching.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "JavaScript"],
    github: "https://github.com/shreya100504/HireHub",
    demo: "https://hirehub-frontend-kmx1.onrender.com",
  },
  {
    number: "02",
    title: "DocsAI",
    category: "AI / Generative AI",
    description:
      "An AI-powered document chatbot that processes documents and enables users to ask context-aware questions and interact with their study material.",
    technologies: ["Python", "LangChain", "Gemini API", "Flask"],
    github: "https://github.com/shreya100504/DocsAI",
    demo: "",
  },
  {
    number: "03",
    title: "Library Management System",
    category: "Python Development",
    description:
      "A digital library application with book and member management, issue and return workflows, transaction tracking, and overdue book monitoring.",
    technologies: ["Python", "SQLite", "Streamlit", "OOP"],
    github: "https://github.com/shreya100504/lms-application",
    demo: "https://digital-lms.streamlit.app",
  },
  {
    number: "04",
    title: "Speech Transcriber-AI",
    category: "AI / Speech Processing",
    description:
      "A video-based speech-to-text application that extracts audio from uploaded videos and generates downloadable text transcripts.",
    technologies: ["Python", "Whisper", "Flask", "FFmpeg"],
    github: "https://github.com/shreya100504",
    demo: "",
  },
];

const skills = [
  {
    icon: Code2,
    title: "Programming",
    items: ["Python", "Java"],
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    items: ["Machine Learning", "NLP", "LangChain", "TensorFlow", "PyTorch"],
  },
  {
    icon: Database,
    title: "Database & Tools",
    items: ["MySQL", "PostgreSQL", "SQLite", "Git", "GitHub", "Postman"],
  },
  {
    icon: Sparkles,
    title: "Web & Data",
    items: ["HTML", "CSS", "JavaScript", "Flask", "Pandas", "NumPy"],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          shreya<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={closeMenu}
            >
              {link}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let's Talk <ArrowRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <motion.div
              className="availability"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="status-dot" />
              OPEN TO OPPORTUNITIES
            </motion.div>

            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              HELLO, I'M SHREYA GUPTA
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              Building ideas
              <br />
              into <span>digital</span>
              <br />
              experiences.
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              AI & Data Science engineering graduate passionate about Python development,
              artificial intelligence and building practical technology
              solutions.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
            >
              <a className="button button-primary" href="#projects">
                Explore My Work <ArrowRight size={17} />
              </a>
              <a className="button button-outline" href="#contact">
                Get In Touch
              </a>
              <a
                className="button button-outline"
                href="/Shreya_Gupta_Resume.pdf"
                download
              >
                <Download size={17} /> Download Resume
              </a>
            </motion.div>

            <motion.div
              className="social-links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <a
                href="https://github.com/shreya100504"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FontAwesomeIcon icon={faGithub} />
              </a>
              <a
                href="https://www.linkedin.com/in/shreya-gupta-114702277/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
              <a 
                href="mailto:shreyag1612@gmail.com" 
                aria-label="Email"
              >
                <Mail />
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <div className="visual-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="profile-placeholder">
              <span>SG</span>
              <small>AI & DATA SCIENCE</small>
            </div>
            <div className="floating-card card-code">
              <Code2 size={18} />
              <span>Python Developer</span>
            </div>
            <div className="floating-card card-ai">
              <BrainCircuit size={18} />
              <span>AI Enthusiast</span>
            </div>
            {/* <div className="visual-caption">CREATIVITY MEETS TECHNOLOGY</div> */}
          </motion.div>

          <a className="scroll-indicator" href="#about">
            <ArrowDown size={16} /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>A little about <span>me.</span></h2>
          </div>

          <div className="about-grid">
            <div className="about-copy">
              <p>
                I'm Shreya, an AI and Data Science
                graduate from the University of Mumbai.
              </p>
              <p>
                I enjoy exploring how technology can solve real-world
                problems. My interests span Python development, AI and
                machine learning, data-driven applications and backend
                development.
              </p>
              <p>
                I believe in learning by building. Through academic and
                personal projects, I've worked on applications involving
                document intelligence, speech processing, recruitment
                management as well as data management.
              </p>
              <a className="text-link" href="#contact">
                Let's connect <ArrowRight size={16} />
              </a>
            </div>

            <div className="about-facts">
              <div className="fact-card">
                <span className="fact-number">01</span>
                <h3>Continuous Learner</h3>
                <p>Always curious about emerging technologies.</p>
              </div>
              <div className="fact-card">
                <span className="fact-number">02</span>
                <h3>Problem Solver</h3>
                <p>Turning challenges into practical solutions.</p>
              </div>
              <div className="fact-card">
                <span className="fact-number">03</span>
                <h3>Builder at Heart</h3>
                <p>Learning through hands-on projects and experiments.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">WHAT I'VE BEEN WORKING ON</p>
            <h2>Featured <span>projects.</span></h2>
            <p className="section-subtitle">
              A selection of projects where I've explored ideas and turned
              them into working applications.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <motion.article
                className="project-card"
                key={project.number}
                whileHover={{ y: -7 }}
                transition={{ duration: 0.25 }}
              >
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-list">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Code2 size={17} /> Source Code
                  </a>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      Live Demo <ArrowUpRightIcon />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">MY TOOLKIT</p>
            <h2>Skills & <span>technologies.</span></h2>
            <p className="section-subtitle">
              Technologies and tools I've explored through coursework and
              hands-on projects.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div className="skill-card" key={skill.title}>
                  <div className="skill-icon">
                    <Icon size={23} />
                  </div>
                  <h3>{skill.title}</h3>
                  <div className="skill-tags">
                    {skill.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="section-heading">
            <p className="eyebrow">MY JOURNEY</p>
            <h2>Education & <span>experience.</span></h2>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot" />
              <span className="timeline-date">2022 — 2026</span>
              <h3>B.E. Artificial Intelligence & Data Science</h3>
              <p>Terna Engineering College, University of Mumbai</p>
              <span className="timeline-detail">CGPI: 7.17 / 10</span>
            </div>
            <div className="timeline-item">
              <span className="timeline-dot" />
              <span className="timeline-date">SEP — OCT 2025</span>
              <h3>AI/ML Intern — IBM SkillsBuild</h3>
              <p>Edunet Foundation · Virtual Internship</p>
              <span className="timeline-detail">
                AI and cloud fundamentals, hands-on project, coursework and practical exercises.
              </span>
            </div>
            <div className="timeline-item">
              <span className="timeline-dot" />
              <span className="timeline-date">JUL 2023 — MAY 2024</span>
              <h3>Training & Placement Cell</h3>
              <p>Terna Engineering College</p>
              <span className="timeline-detail">
                Placement coordination, student data management,] and
                communication support.
              </span>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-content">
            <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>
            <h2>Let's create something <span>meaningful.</span></h2>
            <p>
              I'm open to entry-level opportunities, collaborations and
              conversations around Python development, AI and technology.
            </p>
            <a
              className="button button-primary"
              href="mailto:shreyag1612@gmail.com"
            >
              Say Hello <Mail size={17} />
            </a>
            <div className="contact-details">
              <a href="mailto:shreyag1612@gmail.com">
                shreyag1612@gmail.com
              </a>
              <span>Mumbai, Maharashtra, India</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          shreya<span>.</span>
        </a>
        <p>Designed & built with curiosity by Shreya Gupta.</p>
        <div className="footer-socials">
          <a href="https://github.com/shreya100504" target="_blank" rel="noreferrer">
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <a
            href="https://www.linkedin.com/in/shreya-gupta-114702277/"
            target="_blank"
            rel="noreferrer"
          >
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
        </div>
      </footer>
    </div>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={16} />;
}

export default App;
