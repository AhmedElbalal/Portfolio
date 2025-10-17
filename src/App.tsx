import { useEffect } from "react"
import TeslaThreeBackdrop from "./components/TeslaThreeBackdrop"
import "./styles/legacy.css"

export default function App() {
  // Correct GitHub Pages URLs
  const ARCHITECTURE_URL = "https://ahmedelbalal.github.io/analytics-architecture/"
  const ECOSHOP_CASE_STUDY_URL = "https://ahmedelbalal.github.io/ecoshop-case-study/"

  const html = String.raw`
    <div class="grid-background"></div>
    <div class="particles-container" id="particles"></div>

    <!-- HEADER -->
    <header id="header">
      <div class="container">
        <nav>
          <a href="#" class="logo">Ahmed<span>Elbalal</span></a>
          <ul class="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Tech Stack</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div class="hamburger"><i class="fas fa-bars"></i></div>
        </nav>
      </div>
    </header>

    <!-- HERO -->
    <section id="home" class="hero">
      <div class="container">
        <div class="hero-content">
          <h1>Frontend Developer</h1>
          <p class="hero-subtitle">
            Building scalable, performant web applications with React, TypeScript & Node.js
          </p>
          <div class="hero-stats">
            <div class="stat"><span class="stat-number">5+</span><span class="stat-label">Years Experience</span></div>
            <div class="stat"><span class="stat-number">50+</span><span class="stat-label">Projects Delivered</span></div>
            <div class="stat"><span class="stat-number">5+</span><span class="stat-label">Team Members Led</span></div>
          </div>
          <div class="hero-btns">
            <a href="#projects" class="btn"><i class="fas fa-rocket"></i> View My Work</a>
            <a href="#contact" class="btn btn-outline"><i class="fas fa-paper-plane"></i> Let's Connect</a>
            <a href="https://drive.google.com/file/d/1hH-8mcSikhdcuZftN347T6YlyJg75Lti/view?usp=drive_link"
               class="btn btn-secondary" target="_blank" rel="noopener noreferrer">
              <i class="fas fa-download"></i> Download Resume
            </a>
          </div>
        </div>
      </div>
      <div class="hero-image">
        <div class="floating-elements">
          <div class="floating-element react"></div>
          <div class="floating-element typescript"></div>
          <div class="floating-element node"></div>
          <div class="floating-element aws"></div>
        </div>
      </div>
    </section>

    <!-- ABOUT -->
    <section id="about" class="about">
      <div class="container">
        <h2 class="section-title">About Me</h2>
        <p>
          I'm a Frontend Developer with 5+ years of experience building scalable web applications
          for startups and Fortune 500 companies. I specialize in React, TypeScript, and modern web technologies.
        </p>
      </div>
    </section>

    <!-- EXPERIENCE -->
    <section id="experience" class="experience">
      <div class="container">
        <h2 class="section-title">Professional Experience</h2>
        <div class="timeline">

          <div class="timeline-item">
            <div class="timeline-date">2022 - Present</div>
            <div class="timeline-content">
              <h3>Technical Support Agent Tier 2</h3>
              <span class="company">Sanofi USA (Remote)</span>
              <ul>
                <li>Provide app support for Hizentra users and troubleshoot infusion process issues.</li>
                <li>Document and escalate cases in VCC and Zendesk following SOPs.</li>
                <li>Communicate with L2/L3 teams and provide user-facing updates promptly.</li>
              </ul>
              <div class="tech-used">
                <span class="tech-tag">Zendesk</span>
                <span class="tech-tag">VCC</span>
                <span class="tech-tag">Remote Support</span>
              </div>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-date">2023 - 2024</div>
            <div class="timeline-content">
              <h3>Virtual Receptionist</h3>
              <span class="company">24h Virtual</span>
              <ul>
                <li>Handled real estate and service-based campaigns with call routing and CRM updates.</li>
                <li>Provided friendly, multilingual customer interactions in English and French.</li>
              </ul>
              <div class="tech-used">
                <span class="tech-tag">CRM</span>
                <span class="tech-tag">Five9</span>
              </div>
            </div>
          </div>

          <div class="timeline-item">
            <div class="timeline-date">2020 - 2022</div>
            <div class="timeline-content">
              <h3>Technical Recruiter</h3>
              <span class="company">We-Tech (Contractor)</span>
              <ul>
                <li>Managed end-to-end recruitment for technical roles across engineering and data teams.</li>
                <li>Partnered with hiring managers to refine job requirements and strategies.</li>
                <li>Sourced candidates via LinkedIn Recruiter, GitHub, and tech communities.</li>
              </ul>
              <div class="tech-used">
                <span class="tech-tag">LinkedIn Recruiter</span>
                <span class="tech-tag">ATS</span>
                <span class="tech-tag">Full-Cycle Hiring</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PROJECTS -->
    <section id="projects" class="projects">
      <div class="container">
        <h2 class="section-title">Featured Projects</h2>
        <div class="projects-grid">

          <!-- Project 1 - EcoShop -->
          <div class="project-card">
            <div class="project-header">
              <div class="project-img"><i class="fas fa-shopping-cart"></i></div>
              <div class="project-links">
                <a href="https://wondrous-fox-0138cc.netlify.app/" class="project-link" title="Live Demo"><i class="fas fa-external-link-alt"></i></a>
                <a href="https://github.com/AhmedElbalal/eco-shop" class="project-link" title="Source Code"><i class="fab fa-github"></i></a>
              </div>
            </div>
            <div class="project-info">
              <h3>E-Commerce Website</h3>
              <p>Responsive e-commerce platform with product filtering, cart, and checkout flow.</p>
              <div class="project-tech">
                <span class="tech">React</span>
                <span class="tech">TypeScript</span>
                <span class="tech">Stripe</span>
              </div>
              <div class="project-features">
                <h4>Key Features</h4>
                <ul>
                  <li>Product filtering & search</li>
                  <li>Shopping cart management</li>
                  <li>Secure checkout flow</li>
                </ul>
              </div>
              <div class="project-actions">
                <a href="https://wondrous-fox-0138cc.netlify.app/" class="btn btn-outline" target="_blank" rel="noopener noreferrer"><i class="fas fa-play-circle"></i> Live Demo</a>
                <a href="${ECOSHOP_CASE_STUDY_URL}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer"><i class="fas fa-code"></i> Case Study</a>
              </div>
            </div>
          </div>

          <!-- Project 2 - Analytics SaaS -->
          <div class="project-card">
            <div class="project-header">
              <div class="project-img"><i class="fas fa-chart-line"></i></div>
              <div class="project-links">
                <a href="https://eclectic-kringle-726cec.netlify.app/" class="project-link" title="Live Demo"><i class="fas fa-external-link-alt"></i></a>
                <a href="https://github.com/AhmedElbalal/pulsegrid" class="project-link" title="Source Code"><i class="fab fa-github"></i></a>
              </div>
            </div>
            <div class="project-info">
              <h3>Real-Time Analytics SaaS</h3>
              <p>Micro-frontend analytics platform processing 1M+ events daily with team dashboards.</p>
              <div class="project-tech">
                <span class="tech">TypeScript</span>
                <span class="tech">Micro-frontends</span>
                <span class="tech">WebSocket</span>
                <span class="tech">PostgreSQL</span>
              </div>
              <div class="project-features">
                <h4>Key Features</h4>
                <ul>
                  <li>Real-time data visualization</li>
                  <li>Team collaboration tools</li>
                  <li>Automated scaling</li>
                </ul>
              </div>
              <div class="project-actions">
                <a href="https://eclectic-kringle-726cec.netlify.app/" class="btn btn-outline" target="_blank" rel="noopener noreferrer"><i class="fas fa-play-circle"></i> Live Demo</a>
                <a href="${ARCHITECTURE_URL}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer"><i class="fas fa-code"></i> Architecture</a>
              </div>
            </div>
          </div>

          <!-- Project 3 - Studio Landing -->
          <div class="project-card">
            <div class="project-header">
              <div class="project-img"><i class="fas fa-code-branch"></i></div>
              <div class="project-links">
                <a href="https://uzmanstudios.netlify.app/" class="project-link" title="Live Demo"><i class="fas fa-external-link-alt"></i></a>
                <a href="https://github.com/AhmedElbalal/Uzman-Studio-Website" class="project-link" title="Source Code"><i class="fab fa-github"></i></a>
              </div>
            </div>
            <div class="project-info">
              <h3>Studio Landing Page</h3>
              <p>A modern, accessible landing page built with pure HTML, CSS, and JavaScript.</p>
              <div class="project-tech">
                <span class="tech">HTML5</span>
                <span class="tech">CSS3</span>
                <span class="tech">JavaScript</span>
              </div>
              <div class="project-features">
                <h4>Key Features</h4>
                <ul>
                  <li>Optimized images</li>
                  <li>Minimal dependencies</li>
                  <li>Mobile-first responsive</li>
                </ul>
              </div>
              <div class="project-actions">
                <a href="https://uzmanstudios.netlify.app/" class="btn btn-outline" target="_blank" rel="noopener noreferrer"><i class="fas fa-play-circle"></i> Live Demo</a>
                <a href="https://github.com/AhmedElbalal/Uzman-Studio-Website" class="btn btn-secondary" target="_blank" rel="noopener noreferrer"><i class="fas fa-book"></i> Source Code</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Rest of your HTML remains exactly the same -->
    <!-- CONTACT SECTION -->
    <!-- FOOTER SECTION -->
  `

  useEffect(() => {
    console.log("✅ Portfolio loaded with working case study links!")
  }, [])

  return (
    <div className="relative min-h-screen bg-teslaBlack text-teslaWhite overflow-auto">
      <TeslaThreeBackdrop />
      <div className="relative z-10">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  )
}