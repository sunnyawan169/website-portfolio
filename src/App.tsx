import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight, ArrowUp, ArrowUpRight, BrainCircuit, BriefcaseBusiness, Check,
  Code2, ExternalLink, GraduationCap, Menu,
  Moon, Send, Sparkles, Sun, UserRound, X,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { SiGmail } from 'react-icons/si'
import './App.css'

type Project = {
  name: string
  category: 'Full Stack' | 'AI/ML' | 'Web Development'
  description: string
  features: string[]
  stack: string[]
  accent: string
  github?: string
  demo?: string
}

const projects: Project[] = [
  {
    name: 'University Job Portal',
    category: 'Full Stack',
    description: 'A university-focused recruitment platform connecting students with employers through a centralized job portal.',
    features: ['Student and employer authentication', 'Job posting and application workflows', 'Role-based dashboards', 'Admin and database integration'],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    accent: 'blue',
  },
  {
    name: 'Thesis Management Portal',
    category: 'Web Development',
    description: 'A centralized academic platform for thesis submission, supervision, progress tracking, and administrative workflows.',
    features: ['Student thesis submissions', 'Supervisor management', 'Progress tracking', 'Role-based dashboards'],
    stack: ['React', 'Node.js', 'REST APIs', 'Database'],
    accent: 'violet',
  },
  {
    name: 'FindAI',
    category: 'AI/ML',
    description: 'An AI-powered missing-person identification and reunion platform designed to support authorities and communities.',
    features: ['Face recognition and similarity matching', 'Missing and found-person reporting', 'Human verification workflow', 'Urdu and English interface'],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'InsightFace', 'OpenCV', 'SQLAlchemy', 'JWT'],
    accent: 'cyan',
  },
  {
    name: 'Road Damage Detection',
    category: 'AI/ML',
    description: 'A computer vision system that analyzes road images to identify damage and visually present detection results.',
    features: ['Road image processing', 'Damage classification', 'Visual result presentation', 'Potential infrastructure monitoring'],
    stack: ['Python', 'Computer Vision', 'Machine Learning', 'Deep Learning'],
    accent: 'orange',
  },
]

const skillGroups = [
  { title: 'Languages', items: ['Python', 'C++', 'C#', 'JavaScript', 'TypeScript'] },
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'Tailwind CSS', 'React', 'Next.js'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Authentication', 'Database Integration'] },
  { title: 'AI & ML', items: ['Artificial Intelligence', 'Machine Learning', 'Agentic AI', 'LLMs', 'Prompt Engineering', 'AI Agents', 'RAG Fundamentals'] },
  { title: 'AI Specializations', items: ['NLP', 'Computer Vision', 'ML Models', 'AI Automation'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'MongoDB', 'Firebase'] },
]

const roles = ['Software Engineer', 'Full-Stack Developer', 'AI Engineer', 'Agentic AI Developer', 'Problem Solver']
const pages = ['home', 'about', 'experience', 'skills', 'projects', 'education', 'contact']

function App() {
  const reduceMotion = useReducedMotion()
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [page, setPage] = useState(() => {
    const requestedPage = window.location.pathname.replace(/^\/+|\/+$/g, '') || 'home'
    return pages.includes(requestedPage) ? requestedPage : 'home'
  })
  const [roleIndex, setRoleIndex] = useState(0)
  const [filter, setFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const [messages, setMessages] = useState([{ role: 'assistant', text: "Hi! 👋 I'm Shahzaib's AI Portfolio Assistant. I can help you explore his skills, projects, experience, education, and background. What would you like to know?" }])
  const [toast, setToast] = useState('')
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme') as 'light' | 'dark' | null
    const initial = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
    setTheme(initial)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handlePopState = () => {
      const requestedPage = window.location.pathname.replace(/^\/+|\/+$/g, '') || 'home'
      setPage(pages.includes(requestedPage) ? requestedPage : 'home')
      window.scrollTo(0, 0)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    const title = page === 'home' ? 'Muhammad Shahzaib | Software Engineer & AI Developer' : `${page[0].toUpperCase()}${page.slice(1)} | Muhammad Shahzaib`
    document.title = title
    window.scrollTo(0, 0)
  }, [page])

  useEffect(() => {
    const interval = window.setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2200)
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, chatLoading])

  const sendChat = async (text = chatInput) => {
    const question = text.trim()
    if (!question || chatLoading) return
    setMessages((m) => [...m, { role: 'user', text: question }])
    setChatInput('')
    setChatLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question }),
      })
      if (!response.ok) throw new Error('Request failed')
      const data = await response.json()
      setMessages((m) => [...m, { role: 'assistant', text: data.reply }])
    } catch {
      setMessages((m) => [...m, { role: 'assistant', text: 'I’m currently running in fallback mode. Try asking about Shahzaib’s skills, projects, experience, education, or contact details.' }])
    } finally {
      setChatLoading(false)
    }
  }

  const submitContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Request failed')
      form.reset()
      setToast('Message received successfully.')
    } catch {
      setToast('Unable to send now. Please email sunnyawan7717@gmail.com directly.')
    }
    window.setTimeout(() => setToast(''), 5000)
  }

  const navigate = (nextPage: string) => {
    if (!pages.includes(nextPage)) return
    window.history.pushState({}, '', nextPage === 'home' ? '/' : `/${nextPage}`)
    setPage(nextPage)
    setMenuOpen(false)
  }

  const filteredProjects = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  const showSection = (section: string) => page === 'home' || page === section

  return (
    <div className="app">
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <button className="brand" onClick={() => navigate('home')} aria-label="Go to home">MS<span>.</span></button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {pages.map((item) => (
            <button key={item} className={page === item ? 'active' : ''} aria-current={page === item ? 'page' : undefined} onClick={() => navigate(item)}>{item[0].toUpperCase() + item.slice(1)}</button>
          ))}
        </div>
        <div className="nav-actions">
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <main>
        {page === 'home' && <section className="hero-section" id="home">
          <div className="grid-bg" />
          <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : .7 }}>
            <div className="availability"><span /> Open to Opportunities</div>
            <p className="eyebrow">HELLO, I'M</p>
            <h1>Muhammad <span>Shahzaib</span></h1>
            <div className="role-line">I’m a <AnimatePresence mode="wait"><motion.strong key={roles[roleIndex]} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{roles[roleIndex]}</motion.strong></AnimatePresence></div>
            <p className="hero-description">Computer Science undergraduate at UET Lahore, passionate about building scalable software applications and intelligent AI-powered solutions.</p>
            <div className="hero-buttons">
              <button className="button" onClick={() => navigate('projects')}>Explore My Work <ArrowRight size={17} /></button>
            </div>
            <div className="social-row">
              <a className="linkedin-icon" href="https://www.linkedin.com/in/muhammad-shahzaib-04a778327/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a className="github-icon" href="https://github.com/sunnyawan169" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a className="gmail-icon" href="mailto:sunnyawan7717@gmail.com" aria-label="Email Muhammad Shahzaib"><SiGmail /></a>
            </div>
          </motion.div>
          <motion.div className="portrait-wrap" initial={reduceMotion ? false : { opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : .8, delay: reduceMotion ? 0 : .15 }}>
            <div className="portrait-glow" />
            <div className="portrait-ring"><img src="/profile.png" alt="Muhammad Shahzaib" /></div>
            <div className="floating-chip chip-one"><Code2 /> Clean Code</div>
            <div className="floating-chip chip-two"><BrainCircuit /> AI Solutions</div>
          </motion.div>
        </section>}

        {showSection('about') && <motion.section className="section" id="about" initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduceMotion ? 0 : .55 }}>
          <div className="section-heading"><h2>About Me</h2><p className="section-summary">Software engineering and AI focused on useful, user-centered products.</p></div>
          <div className="about-grid">
            <div className="about-copy">
              <p>I’m Muhammad Shahzaib, a Computer Science undergraduate at UET Lahore with a strong interest in software engineering and artificial intelligence.</p>
              <p>My journey includes building full-stack applications, collaborating with software teams, and exploring intelligent systems powered by AI. I’m developing expertise in Agentic AI, Machine Learning, NLP, and Computer Vision.</p>
              <p>My goal is to build practical software products and intelligent systems that solve real-world problems.</p>
            </div>
            <div className="highlight-grid">
              {[
                [Code2, 'Software Development', 'Practical, maintainable, and user-focused applications'],
                [BrainCircuit, 'Artificial Intelligence', 'Machine learning and intelligent automation'],
                [Sparkles, 'Continuous Learning', 'Always exploring modern technologies and ideas'],
              ].map(([Icon, title, text]) => {
                const IconComponent = Icon as typeof Code2
                return <motion.article className="highlight-card" key={title as string} whileHover={{ y: -5 }}><IconComponent /><h3>{title as string}</h3><p>{text as string}</p></motion.article>
              })}
            </div>
          </div>
        </motion.section>}

        {showSection('experience') && <motion.section className="section" id="experience" initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduceMotion ? 0 : .55 }}>
          <div className="section-heading"><h2>Experience</h2><p className="section-summary">Professional experience, engineering practice, and AI training.</p></div>
          <div className="timeline">
            {[
              { icon: BriefcaseBusiness, title: 'Junior Software Engineer Intern', org: 'Al-Khawarizmi Institute of Computer Science (KICS)', place: 'Lahore, Pakistan', items: ['Software development practices', 'Application development and debugging', 'Problem-solving and technical workflows', 'Professional collaboration'] },
              { icon: Code2, title: 'Software Development Experience', org: 'Multiple Software Houses', place: 'Project-based work', items: ['Built practical development skills', 'Explored modern technologies', 'Collaborated on software solutions', 'Worked across development tasks'] },
              { icon: GraduationCap, title: 'Agentic AI Training', org: 'Bano Qabil', place: 'Lahore, Pakistan', items: ['Agentic AI concepts and AI applications', 'Intelligent workflow design', 'Prompt engineering', 'Modern AI technology exploration'] },
            ].map((item, i) => (
              <motion.article className="timeline-item" key={item.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="timeline-marker"><item.icon /></div>
                <div className="timeline-card">
                  <div className="timeline-top"><span>0{i + 1}</span><div><h3>{item.title}</h3><p>{item.org} · {item.place}</p></div></div>
                  <ul>{item.items.map((text) => <li key={text}><Check size={14} /> {text}</li>)}</ul>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>}

        {showSection('skills') && <motion.section className="section" id="skills" initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduceMotion ? 0 : .55 }}>
          <div className="section-heading"><h2>Tech Stack</h2><p className="section-summary">The tools and technologies behind my work.</p></div>
          <div className="skills-grid">
            {skillGroups.map((group, i) => (
              <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .05 }}>
                <h3>{group.title}</h3>
                <div>{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </motion.article>
            ))}
          </div>
        </motion.section>}

        {showSection('projects') && <motion.section className="section" id="projects" initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduceMotion ? 0 : .55 }}>
          <div className="section-heading"><h2>Featured Projects</h2><p className="section-summary">Independent projects and software built to solve practical problems. Open a project folder to explore details.</p></div>
          <div className="project-filters">
            {['All', 'Full Stack', 'AI/ML', 'Web Development'].map((item) => (
              <button className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} key={item}>{item}</button>
            ))}
          </div>
          <motion.div layout className="projects-grid">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.article layout initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .96 }} whileHover={reduceMotion ? undefined : { y: -5 }} transition={{ type: 'spring', stiffness: 280, damping: 24 }} className="project-card" key={project.name}>
                  <div className={`project-preview ${project.accent}`}>
                    <div className="folder-back" />
                    <div className="project-paper" aria-hidden="true">
                      <span className="paper-label">{project.category}</span>
                      <strong>{project.name}</strong>
                      <small>{project.stack.slice(0, 3).join(' · ')}</small>
                      <div className="paper-lines"><i /><i /><i /></div>
                    </div>
                    <div className="folder-front">
                      <h3>{project.name}</h3>
                      <span className="folder-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
                    </div>
                  </div>
                  <div className="project-body">
                    <p>{project.description}</p>
                    <div className="stack">{project.stack.slice(0, 5).map((item) => <span key={item}>{item}</span>)}</div>
                    <button className="details-button" onClick={() => setSelectedProject(project)}>View details <ArrowRight size={16} /></button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.section>}

        {showSection('education') && <motion.section className="section" id="education" initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduceMotion ? 0 : .55 }}>
          <div className="section-heading"><h2>Education & Training</h2><p className="section-summary">Academic foundation and professional learning.</p></div>
          <div className="education-grid">
            <article className="education-card"><div className="education-icon"><GraduationCap /></div><div><span>2024 — PRESENT</span><h3>Bachelor of Science in Computer Science</h3><p>University of Engineering and Technology (UET), Lahore</p></div></article>
            <article className="education-card"><div className="education-icon"><BrainCircuit /></div><div><span>PROFESSIONAL TRAINING</span><h3>Agentic AI Course</h3><p>Bano Qabil · Lahore, Pakistan</p></div></article>
          </div>
          <div className="certificate-note"><Sparkles /><div><h3>Certificates</h3><p>Certification area ready for verified certificates to be added.</p></div></div>
        </motion.section>}

        {showSection('contact') && <motion.section className="section contact-section" id="contact" initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduceMotion ? 0 : .55 }}>
          <div className="contact-heading"><h2>Let’s Talk</h2><p className="section-summary">Open to software engineering, collaboration, and AI opportunities.</p></div>
          <div className="contact-grid">
            <div className="contact-info">
              <p>I’m always interested in connecting with developers, recruiters, organizations, and people working on innovative software and AI solutions.</p>
              <div className="contact-cards">
                <a href="mailto:sunnyawan7717@gmail.com"><SiGmail className="gmail-icon" /><div><span>Email</span><strong>sunnyawan7717@gmail.com</strong></div></a>
                <a href="https://www.linkedin.com/in/muhammad-shahzaib-04a778327/" target="_blank" rel="noreferrer"><FaLinkedinIn className="linkedin-icon" /><div><span>LinkedIn</span><strong>View profile</strong></div></a>
                <a href="https://github.com/sunnyawan169" target="_blank" rel="noreferrer"><FaGithub className="github-icon" /><div><span>GitHub</span><strong>@sunnyawan169</strong></div></a>
                <div><UserRound /><div><span>Location</span><strong>Lahore, Pakistan</strong></div></div>
              </div>
            </div>
            <form className="contact-form" onSubmit={submitContact}>
              <div className="form-row"><label>Full Name<input name="name" required placeholder="Your name" /></label><label>Email Address<input name="email" type="email" required placeholder="you@example.com" /></label></div>
              <label>Subject<input name="subject" required placeholder="What would you like to discuss?" /></label>
              <label>Message<textarea name="message" required rows={5} placeholder="Tell me about your project or opportunity..." /></label>
              <button className="button" type="submit">Send Message <Send size={17} /></button>
            </form>
          </div>
        </motion.section>}
      </main>

      <footer>
        <button className="brand" onClick={() => navigate('home')}>MS<span>.</span></button>
        <p>Software Engineer & AI Developer<br />Designed & Developed by Muhammad Shahzaib.</p>
        <div className="footer-links"><button onClick={() => navigate('about')}>About</button><button onClick={() => navigate('projects')}>Projects</button><button onClick={() => navigate('contact')}>Contact</button></div>
        <button className="back-top" onClick={() => navigate('home')} aria-label="Back to top"><ArrowUp /></button>
        <small>© {new Date().getFullYear()} Muhammad Shahzaib</small>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}>
            <motion.div className="project-modal" initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedProject(null)}><X /></button>
              <span className="modal-category">{selectedProject.category}</span>
              <h2>{selectedProject.name}</h2>
              <p>{selectedProject.description}</p>
              <h3>Key capabilities</h3>
              <ul>{selectedProject.features.map((feature) => <li key={feature}><Check size={15} /> {feature}</li>)}</ul>
              <h3>Technology</h3>
              <div className="stack">{selectedProject.stack.map((item) => <span key={item}>{item}</span>)}</div>
              {selectedProject.github ? <a className="button" href={selectedProject.github} target="_blank">View repository <ExternalLink size={15} /></a> : <button className="button disabled" disabled>Repository link configurable</button>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={`chat-widget ${chatOpen ? 'open' : ''}`}>
        {chatOpen && (
          <motion.div className="chat-window" initial={{ opacity: 0, y: 20, scale: .95 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
            <div className="chat-header"><div className="chat-avatar"><BrainCircuit /></div><div><strong>Shahzaib AI Assistant</strong><span><i /> Portfolio assistant</span></div><button onClick={() => { setMessages([messages[0]]) }} title="Clear conversation"><Sparkles /></button><button onClick={() => setChatOpen(false)}><X /></button></div>
            <div className="chat-messages">
              {messages.map((message, i) => <div className={`chat-message ${message.role}`} key={i}>{message.text}</div>)}
              {chatLoading && <div className="chat-message assistant typing"><i /><i /><i /></div>}
              {messages.length === 1 && <div className="suggestions">{['What are his technical skills?', 'Tell me about his AI projects.', 'What experience does he have?', 'How can I contact him?'].map((text) => <button key={text} onClick={() => sendChat(text)}>{text}</button>)}</div>}
              <div ref={chatEndRef} />
            </div>
            <form className="chat-input" onSubmit={(e) => { e.preventDefault(); sendChat() }}><input value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Ask about Shahzaib..." /><button type="submit" aria-label="Send message"><Send /></button></form>
          </motion.div>
        )}
        <button className={`chat-button ${chatOpen ? 'chat-close-button' : ''}`} onClick={() => setChatOpen(!chatOpen)} aria-label={chatOpen ? 'Close AI assistant' : 'Ask Assistant'}>
          {chatOpen ? <X /> : <BrainCircuit />}
          {!chatOpen && <span>Ask Assistant</span>}
        </button>
      </div>

      <AnimatePresence>{toast && <motion.div className="toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><Check /> {toast}</motion.div>}</AnimatePresence>
    </div>
  )
}

export default App
