import Navbar from "./components/Navbar";

import {
  FaJava,
  FaPython,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaCode,
  FaBug,
  FaMicrosoft,
  FaGoogleDrive,
} from "react-icons/fa";

import {
  SiMysql,
  SiMongodb,
  SiC,
} from "react-icons/si";

function App() {
  return (
    <div>
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <p className="greeting">👋 Hello, I'm</p>

          <h1>Shivanand Gourkar</h1>

          <h2>Software Developer</h2>

          <p className="description">
            Electronics and Computer Engineering graduate with experience in
            AI/LLM evaluation, quality assurance, data validation, and web
            development.
          </p>
          <div className="hero-buttons">
  <a
    href="/Shivanandgourkar.pdf"
    download
    className="resume-button"
  >
    📄 Download Resume
  </a>

  <a
    href="#contact"
    className="contact-button"
  >
    Contact Me
  </a>
</div>

        </div>

      </section>
      <section className="tech-stack" id="skills">
  <h2>Tech Stack</h2>

  <p className="section-subtitle">
    Technologies, tools, and skills I work with
  </p>

  <div className="skills-container">

    <div className="skill-category">
      <h3>Programming</h3>

      <div className="skill-list">

        <div className="skill-item">
          <FaJava />
          <span>Java</span> 
        </div>

        <div className="skill-item">
          <FaPython />
          <span>Python</span>
        </div>

        <div className="skill-item">
          <FaDatabase />
          <span>SQL</span>
        </div>

        <div className="skill-item">
          <FaJs />
          <span>JavaScript</span>
        </div>

        <div className="skill-item">
          <SiC />
          <span>C</span>
        </div>

        <div className="skill-item">
          <FaCode />
          <span>Embedded C</span>
        </div>

        <div className="skill-item">
          <FaCode />
          <span>OOP</span>
        </div>

      </div>
    </div>

    <div className="skill-category">
      <h3>Testing & QA</h3>

      <div className="skill-list">

        <div className="skill-item">
          <FaBug />
          <span>Manual Testing</span>
        </div>

        <div className="skill-item">
          <FaBug />
          <span>Functional Testing</span>
        </div>

        <div className="skill-item">
          <FaBug />
          <span>Quality Assurance</span>
        </div>

        <div className="skill-item">
          <FaBug />
          <span>Bug Reporting</span>
        </div>

        <div className="skill-item">
          <FaCode />
          <span>Debugging</span>
        </div>

        <div className="skill-item">
          <FaCode />
          <span>Validation</span>
        </div>

      </div>
    </div>

    <div className="skill-category">
      <h3>AI & Data</h3>

      <div className="skill-list">

        <div className="skill-item">
          <FaCode />
          <span>AI/LLM Evaluation</span>
        </div>

        <div className="skill-item">
          <FaDatabase />
          <span>Data Annotation</span>
        </div>

        <div className="skill-item">
          <FaDatabase />
          <span>Dataset Validation</span>
        </div>

        <div className="skill-item">
          <FaDatabase />
          <span>Data Validation</span>
        </div>

        <div className="skill-item">
          <FaDatabase />
          <span>Data Analysis</span>
        </div>

      </div>
    </div>

    <div className="skill-category">
  <h3>Backend & Database</h3>

  <div className="skill-list">

    <div className="skill-item">
      <SiMysql />
      <span>MySQL</span>
    </div>

    <div className="skill-item">
      <SiMongodb />
      <span>MongoDB</span>
    </div>

    <div className="skill-item">
      <FaCode />
      <span>Node.js</span>
    </div>

    <div className="skill-item">
      <FaCode />
      <span>Express.js</span>
    </div>

    <div className="skill-item">
      <FaCode />
      <span>REST APIs</span>
    </div>

    <div className="skill-item">
      <FaCode />
      <span>JWT Authentication</span>
    </div>

  </div>
</div>

    <div className="skill-category">
  <h3>Web Technologies</h3>

  <div className="skill-list">

    <div className="skill-item">
      <FaHtml5 />
      <span>HTML5</span>
    </div>

    <div className="skill-item">
      <FaCss3Alt />
      <span>CSS3</span>
    </div>

    <div className="skill-item">
      <FaBootstrap />
      <span>Bootstrap</span>
    </div>

    <div className="skill-item">
      <FaReact />
      <span>React.js</span>
    </div>

    <div className="skill-item">
      <FaCode />
      <span>Tailwind CSS</span>
    </div>

    <div className="skill-item">
      <FaCode />
      <span>Axios</span>
    </div>

  </div>
</div>

    <div className="skill-category">
      <h3>Tools</h3>

      <div className="skill-list">

        <div className="skill-item">
          <FaGitAlt />
          <span>Git</span>
        </div>

        <div className="skill-item">
          <FaGithub />
          <span>GitHub</span>
        </div>
        <div className="skill-item">
         <FaCode />
          <span>Postman</span>
        </div>

        <div className="skill-item">
          <FaCode />
          <span>Vercel</span>
        </div>

        <div className="skill-item">
          <FaCode />
          <span>Render</span>
        </div>

        <div className="skill-item">
           <FaCode />
           <span>VS Code</span>
        </div>

        <div className="skill-item">
          <FaMicrosoft />
          <span>MS Excel</span>
        </div>

        <div className="skill-item">
          <FaGoogleDrive />
          <span>Google Sheets</span>
        </div>

        <div className="skill-item">
  <FaCode />
  <span>ThingSpeak</span>
</div>


      </div>
    </div>

  </div>
</section>
<section className="projects-section" id="projects">
  <h2>Projects</h2>

  <p className="section-subtitle">
    Some of the projects I have worked on
  </p>

  <div className="projects-grid">

    {/* Project 1 */}
    <div className="project-card">
      <div className="project-icon">📚</div>

      <div className="project-content">
        <h3>Library Management System</h3>

        <p>
          Full-stack MERN application for managing books, users,
          and library transactions efficiently.
        </p>

        <div className="project-tech">
          <span>MongoDB</span>
          <span>Express</span>
          <span>React</span>
          <span>Node.js</span>
        </div>
      </div>
    </div>

    {/* Project 2 */}
    <div className="project-card">
      <div className="project-icon">💧</div>

      <div className="project-content">
        <h3>Water Quality Monitoring System</h3>

        <p>
          IoT-based system using ESP32 and sensors to monitor water
          quality parameters and measure water usage.
        </p>

        <div className="project-tech">
          <span>ESP32</span>
          <span>pH Sensor</span>
          <span>Turbidity Sensor</span>
          <span>ThingSpeak</span>
        </div>
      </div>
    </div>

    {/* Project 3 */}
    <div className="project-card">
      <div className="project-icon">🎓</div>

      <div className="project-content">
        <h3>Student Management System</h3>

        <p>
          Application designed to manage student records, academic
          information, and student data efficiently.
        </p>

        <div className="project-tech">
          <span>Java</span>
          <span>SQL</span>
          <span>JDBC</span>
          <span>MySQL</span>
        </div>
      </div>
    </div>
    {/* Project 4 */}
<div className="project-card">
  <div className="project-icon">🤖</div>

  <div className="project-content">
    <h3>AI Job Tracker</h3>

    <p>
      Developed a full-stack AI-powered Job Tracker application that
      helps users manage job applications, track application status,
      organize interview schedules, and view job statistics through
      an interactive dashboard.
    </p>

    <div className="project-tech">
      <span>React.js</span>
      <span>Node.js</span>
      <span>Express.js</span>
      <span>MongoDB Atlas</span>
      <span>JWT</span>
      <span>Tailwind CSS</span>
      <span>Axios</span>
    </div>

    <div className="project-links">
      <a
        href="https://github.com/shivanand-2002/AI-Job-Tracker"
        target="_blank"
        rel="noreferrer"
      >
        GitHub
      </a>

      <a
        href="https://ai-job-tracker-mu.vercel.app/"
        target="_blank"
        rel="noreferrer"
      >
        Live Demo
      </a>
    </div>
  </div>
</div>

  </div>
</section>
<section className="experience-section" id="experience">
  <h2>Experience</h2>

  <p className="section-subtitle">
    My professional journey and experience
  </p>

  <div className="experience-container">

    <div className="experience-card">
      <div className="experience-header">
        <div>
          <h3>AI/LLM Analyst</h3>
          <h4>Innodata</h4>
        </div>

        <span className="experience-date">
          Apr 2026 – Jul 2026
        </span>
      </div>

      <ul>
        <li>
          Validated AI-generated outputs for accuracy, consistency, and quality.
        </li>

        <li>
          Reviewed annotated data to identify inconsistencies and maintain data quality.
        </li>

        <li>
          Performed AI/LLM evaluation and data validation for training datasets.
        </li>

        <li>
          Worked with structured and unstructured datasets while meeting productivity
          and quality targets.
        </li>
      </ul>

      <div className="experience-skills">
        <span>AI/LLM Evaluation</span>
        <span>Data Validation</span>
        <span>Data Annotation</span>
        <span>Quality Assurance</span>
      </div>
    </div>


    <div className="experience-card">
      <div className="experience-header">
        <div>
          <h3>Web Development Intern</h3>
          <h4>InternshipStudio</h4>
        </div>

        <span className="experience-date">
          Oct 2023 – Nov 2023
        </span>
      </div>

      <ul>
        <li>
          Developed 5+ responsive web pages using HTML, CSS, JavaScript, and Bootstrap.
        </li>

        <li>
          Performed testing, debugging, and form validation to improve application
          functionality.
        </li>

        <li>
          Used Git for version control and collaborative development.
        </li>
      </ul>

      <div className="experience-skills">
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
        <span>Bootstrap</span>
        <span>Git</span>
      </div>
    </div>

  </div>
</section>
<section className="education-section" id="education">
  <h2>Education</h2>

  <p className="section-subtitle">
    My academic background
  </p>

  <div className="education-container">

    {/* Bachelor's Degree */}
    <div className="education-card">
      <div className="education-icon">🎓</div>

      <div className="education-content">
        <h3>B.E. Electronics and Computer Engineering</h3>

        <h4>PES Modern College of Engineering</h4>

        <p className="education-location">
          📍 Pune, Maharashtra
        </p>

        <p className="education-date">
          2021 – 2025
        </p>

        <p className="education-result">
          CGPA: <strong>7.11</strong>
        </p>
      </div>
    </div>


    {/* Class 12 */}
    <div className="education-card">
      <div className="education-icon">📚</div>

      <div className="education-content">
        <h3>Class 12 (HSC)</h3>

        <h4>Shakuntal Junior College</h4>

        <p className="education-location">
          📍 Nanded, Maharashtra
        </p>

        <p className="education-date">
          2021
        </p>

        <p className="education-result">
          Percentage: <strong>93.50%</strong>
        </p>
      </div>
    </div>


    {/* Class 10 */}
    <div className="education-card">
      <div className="education-icon">📖</div>

      <div className="education-content">
        <h3>Class 10 (SSC)</h3>

        <h4>Tiny Angels School</h4>

        <p className="education-location">
          📍 Nanded, Maharashtra
        </p>

        <p className="education-date">
          2019
        </p>

        <p className="education-result">
          Percentage: <strong>86.80%</strong>
        </p>
      </div>
    </div>

  </div>
</section>

<section className="certifications-section" id="certifications">
  <h2>Certifications & Achievements</h2>

  <p className="section-subtitle">
    Certifications and programs that contributed to my technical growth
  </p>

  <div className="certifications-container">

    {/* AICTE Virtual Internship */}
    <div className="certification-card">
      <div className="certification-icon">🛡️</div>

      <div className="certification-content">
        <h3>AICTE Virtual Internship</h3>

        <h4>Palo Alto Networks</h4>

        <p>
          Completed cybersecurity fundamentals training covering
          network security and cybersecurity concepts.
        </p>

        <div className="certification-tags">
          <span>Cybersecurity</span>
          <span>Network Security</span>
        </div>
      </div>
    </div>


    {/* Google Cloud Program */}
    <div className="certification-card">
      <div className="certification-icon">☁️</div>

      <div className="certification-content">
        <h3>Google Cloud Arcade Facilitator Program</h3>

        <h4>Google Cloud</h4>

        <p>
          Participated in hands-on cloud learning activities and
          gained practical exposure to cloud technologies.
        </p>

        <div className="certification-tags">
          <span>PostgreSQL</span>
          <span>Docker</span>
          <span>Kubernetes</span>
          <span>Looker</span>
        </div>
      </div>
    </div>


    {/* Java Course */}
    <div className="certification-card">
      <div className="certification-icon">☕</div>

      <div className="certification-content">
        <h3>Full Stack Java Development</h3>

        <h4>Seed Infotech</h4>

        <p>
          Completed training in Java development and full-stack
          application development concepts.
        </p>

        <div className="certification-tags">
          <span>Core Java</span>
          <span>SQL</span>
          <span>Web Development</span>
        </div>
      </div>
    </div>
    {/* Manual and Automation Testing */}
<div className="certification-card">
  <div className="certification-icon">🧪</div>

  <div className="certification-content">
    <h3>Manual and Automation Testing</h3>

    <h4>Great Learning</h4>

    <p>
      Successfully completed an online course covering the fundamentals
      of manual testing and automation testing.
    </p>

    <p className="certification-date">
      Completed: April 2026
    </p>

    <div className="certification-tags">
      <span>Manual Testing</span>
      <span>Automation Testing</span>
      <span>Quality Assurance</span>
    </div>
  </div>
</div>

  </div>
</section>
          
{/* Contact Section */}
<section id="contact" className="contact-section">

  <div className="contact-container">

    <div className="contact-header">
      <h2>Let's Connect</h2>

      <p>
        Open to Software Developer, QA, Testing, Data Analyst,
        and Technology Opportunities
      </p>
    </div>

    <div className="contact-content">

      <div className="contact-card">

        <h3>Get in Touch</h3>

        <p>
          I'm always open to discussing new opportunities,
          projects, collaborations, and innovative ideas.
        </p>

        <div className="contact-links">

          <a href="mailto:your-email@gmail.com">
            📧 shivanandgourkar@gmail.com
          </a>

          <a
            href="https://www.linkedin.com/in/shivanand-gourkar/"
            target="_blank"
            rel="noopener noreferrer"
          >
            💼 LinkedIn
          </a>

          <a
            href="https://github.com/shivanand-2002"
            target="_blank"
            rel="noopener noreferrer"
          >
            💻 GitHub
          </a>

        </div>

      </div>


      <div className="contact-card contact-cta">

        <h3>Ready to Work Together?</h3>

        <p>
          Let's build meaningful software solutions together.
          I'm available for Software Development, Software Testing,
          QA, and Data Analyst opportunities.
        </p>

        <a
          href="mailto:shivanandhgourkar@gmail.com"
          className="email-button"
        >
          📧 Email Me
        </a>

      </div>

    </div>

  </div>

</section>

{/* Footer */}
<footer className="footer">

  <p>
    © 2026 Shivanand Gourkar. All rights reserved.
  </p>

  <p>
    Built with React ⚛️
  </p>

</footer>

</div>
  );
}

export default App;