import React from "react";
import "./App.css";

const Nav = () => (
  <nav className="nav">
    <div className="brand">Jawad Ahsan</div>
    <ul>
      <li><a href="#about">About</a></li>
      <li><a href="#experience">Experience</a></li>
      <li><a href="#leadership">Leadership</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="/Resume1.pdf" target="_blank" rel="noopener noreferrer">Resume</a></li>
      <li><a href="#contact" className="btn">Contact</a></li>
    </ul>
  </nav>
);

const Hero = () => (
  <header className="hero">
    <h1>Hi, I’m <span className="accent">Jawad</span>.</h1>
    <p>
      Master’s student in Computer Science at the University of Kansas. <br />
      I build reliable software, lead agile teams, and love shipping clean, accessible web experiences.
    </p>
    <div className="hero-links">
      {/* Add your real links when ready */}
      <a href="https://github.com/JawadAhsan22" target="_blank" rel="noreferrer" className="link">GitHub</a>
      <a href="https://linkedin.com/in/jawad-ahsan-9ba470277" target="_blank" rel="noreferrer" className="link">LinkedIn</a>
      <a href="#contact" className="btn btn-outline">Get in touch</a>
    </div>
  </header>
);

const About = () => (
  <section id="about" className="section">
    <h2>About Me</h2>

    <div className="about-container">
      <img src="/profile.jpg" alt="Jawad Ahsan" className="profile-pic" />

      <div>
        <p>
          I’m a KU CS grad student (BS ’25, MS ’27) focused on software engineering,
          modeling & analysis, systems, and security. I’ve supported campus-wide
          web migrations, taught students modern SWE practices, and shipped responsive
          sites with HTML/CSS/Bootstrap. I enjoy projects that blend practical
          impact with solid engineering.
        </p>

        <ul className="bullets compact">
          <li>
            <strong>Education:</strong> M.S. in CS (exp. May 2027); B.S. in CS (May 2025),
            University of Kansas (CGPA 3.27)
          </li>
          <li>
            <strong>Relevant Coursework:</strong> Software Engineering, Modeling & Analysis, PL,
            Compilers, DSA, DB, Security, Reverse Engineering, OS
          </li>
        </ul>
      </div>
    </div>
  </section>
);


const Experience = () => (
  <section id="experience" className="section alt">
    <h2>Experience</h2>

    <div className="card">
      <h3>Graduate Teaching Assistant — Software Programming</h3>
      <div className="meta">University of Kansas • Aug 2025 – Present</div>
      <ul className="bullets">
        <li>Scrum Master for project groups; led sprint planning and agile workflows.</li>
        <li>Mentored students on SWE practices, code reviews, and troubleshooting.</li>
        <li>Supported grading, documentation, and constructive feedback.</li>
      </ul>
    </div>

    <div className="card">
      <h3>Part-Time Web Developer — KU IT Web Development</h3>
      <div className="meta">University of Kansas • Apr 2024 – Aug 2025</div>
      <ul className="bullets">
        <li>Migrated 300+ blogs & faculty sites; reduced downtime by ~95%.</li>
        <li>Used Dubbot to resolve performance & accessibility issues.</li>
        <li>Handled ServiceNow tickets; built responsive pages with HTML, CSS, Bootstrap.</li>
      </ul>
    </div>

    <div className="card">
      <h3>Student Technical Support Staff — KU IT PCC</h3>
      <div className="meta">University of Kansas • May 2023 – Apr 2024</div>
      <ul className="bullets">
        <li>Troubleshot hardware/software (incl. Dell, MFDs); documented fixes.</li>
        <li>Leveraged ServiceNow for efficient operations and tracking.</li>
        <li>Applied LAN/WAN fundamentals to improve reliability.</li>
      </ul>
    </div>
  </section>
);

const Leadership = () => (
  <section id="leadership" className="section">
    <h2>Leadership & Activities</h2>
    <div className="card">
      <h3>President — KU Pakistan Student Association</h3>
      <div className="meta">Aug 2024 – Present</div>
      <ul className="bullets">
        <li>Planned 5+ cultural/social events; attendance up 25%.</li>
        <li>Managed communications; participation up ~30%.</li>
        <li>Led a 5-person team to execute campus events smoothly.</li>
      </ul>
    </div>
  </section>
);

const Projects = () => (
  <section id="projects" className="section alt">
    <h2>Projects</h2>
    <div className="grid">
      <div className="card">
        <h3>Event Planner Web App</h3>
        <p>Full-stack app with Python/Flask, SQLite, and HTML/CSS/JS.</p>
        <ul className="bullets compact">
          <li>Auth, email notifications (Flask-Mail), responsive UI.</li>
        </ul>
      </div>
      <div className="card">
        <h3>Sigma Nurse — HackKU 2025</h3>
        <p>Unity + C# pixel-art simulation of nursing scenarios.</p>
        <ul className="bullets compact">
          <li>Automated patient interactions; decision-based gameplay.</li>
        </ul>
      </div>
      <div className="card">
        <h3>HawkLoop — Capstone</h3>
        <p>Mobile app for real-time KU bus tracking (PassioGo! API).</p>
        <ul className="bullets compact">
          <li>Dynamic DB + WebSocket routes; building-first browse UI.</li>
        </ul>
      </div>
    </div>
  </section>
);

const Skills = () => (
  <section id="skills" className="section">
    <h2>Skills</h2>
    <div className="grid two">
      <div className="card">
        <h4>Languages</h4>
        <p>Python, C, C++, C#, Haskell, Rocq</p>
      </div>
      <div className="card">
        <h4>Web</h4>
        <p>HTML, CSS, Bootstrap, Flask</p>
      </div>
      <div className="card">
        <h4>Databases</h4>
        <p>SQLite</p>
      </div>
      <div className="card">
        <h4>APIs & Frameworks</h4>
        <p>API Integration (PassioGo!, Flask-Mail), WebSockets</p>
      </div>
      <div className="card">
        <h4>Tools</h4>
        <p>Dubbot, ServiceNow, TeamDynamix, Git, Unity</p>
      </div>
      <div className="card">
        <h4>OS</h4>
        <p>Linux, Windows, macOS</p>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="section alt">
    <h2>Contact</h2>
    <p>Open to SWE, web, and platform roles — and collaborations.</p>
    <ul className="contact">
      <li><a href="mailto:a.jawad2731@gmail.com">a.jawad2731@gmail.com</a></li>
      <li><a href="tel:+17852538559">+1 (785) 253-8559</a></li>
      <li>Lawrence, KS 66047</li>
    </ul>
  </section>
);

const Footer = () => (
  <footer className="footer">
    © {new Date().getFullYear()} Jawad Ahsan • Built with React
  </footer>
);

export default function App() {
  return (
    <div>
      <Nav />
      <Hero />
      <About />
      <Experience />
      <Leadership />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
