import image from "../assets/Profile photo.jpeg";
function Portfolio() {
    const projects = [
        {
            title: "JavaScript Quiz Application",
            description: "An interactive quiz application that allows users to answer multiple-choice questions, test their JavaScript knowledge and view their scores.",
            tech: "HTML • CSS • JavaScript",
            
        },
        {
            title: "Phishing Detection System",
            description: "A phishing detection system using Hybrid Machine Learning based on URL features to identify potentially malicious websites.",
            tech: "Python • Machine Learning",
            
        },
        {
            title: "Gym Fitness Website",
            description: "A gym fitness website featuring membership plans, member registration and membership status tracking.",
            tech: "HTML • CSS • JavaScript",
            
        }
    ];
    const skills = [
        { name: "HTML5" },
        { name: "CSS3" },
        { name: "JavaScript" },
        { name: "React.js"},
        { name: "Bootstrap"},
        { name: "SQL" },
        { name: "Python" }
    ];
    return (
        <div className="portfolio">
            <nav className="navbar">
                <h2>Harshith Pitla</h2>
                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#education">Education</a>
                    <a href="#projects">Projects</a>
                    <a href="#skills">Skills</a>
                    <a href="#contact">Contact</a>
                </div>
            </nav>
            <main className="second">
                <section className="profile" id="home">
                    <div className="first">
                        <p className="welcome">WELCOME TO MY PORTFOLIO</p>
                        <h1>Hi, I'm <span>Harshith</span></h1>
                        <h2>Frontend Developer</h2>
                        <p>
                            Computer Science Engineering graduate with strong
                            knowledge of Python, JavaScript, SQL, HTML and CSS , React.js .
                            Interested in building responsive and user-friendly
                            web applications using modern web technologies.
                        </p>
                        <div className="hero-buttons">
                            <a href="#projects" className="btn primary-btn">
                                View My Work
                            </a>
                            <a href="#contact" className="btn secondary-btn">
                                Contact Me
                            </a>
                        </div>
                        <div className="social-links">
                            <a href="https://www.linkedin.com/in/harshith-pitla-986624256/"
                                target="_blank" rel="noreferrer">
                                
                            </a>
                            <a href="https://github.com/Harshith2125"
                                target="_blank" rel="noreferrer"> 
                            </a>
                            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=harshithpitla@gmail.com"
                            target="_blank">
                            </a>
                        </div>
                    </div>
                    <div className="profile-image">
                        <img src={image} alt="Harshith" />
                    </div>
                </section>
                <section className="section" id="about">
                    <h3>ABOUT ME</h3>
                    <div className="about-card">
                        <p>
                            Computer Science Engineering graduate with strong
                            knowledge of Python, JavaScript, SQL, HTML and CSS.
                            Hands-on experience in developing projects such as
                            an RTO Management System, Phishing Detection System
                            using Hybrid Machine Learning and a Gym Fitness
                            website. Seeking an entry-level Software Engineer
                            or Frontend Developer role to apply my technical
                            skills and grow professionally.
                        </p>
                    </div>
                </section>
                <section className="section" id="education">
                    <h3>EDUCATION</h3>
                    <div className="education-container">
                        <div className="education-card">
                            <span className="education-year">2010 - 2020</span>
                            <h4>SSC</h4>
                            <p>Brilliant Grammar High School</p>
                            <h5>CGPA: 9.8</h5>
                        </div>
                        <div className="education-card">
                            <span className="education-year">2020 - 2022</span>
                            <h4>Intermediate - MPC</h4>
                            <p>Narayana Junior College</p>
                            <h5>Percentage: 93%</h5>
                        </div>
                        <div className="education-card">
                            <span className="education-year">2022 - 2026</span>
                            <h4>B.Tech - CSE</h4>
                            <p>Malla Reddy Institute of Technology and Science</p>
                            <h5>CGPA: 7.95</h5>
                        </div>
                    </div>
                </section>
                <section className="section" id="projects">
                    <h3>MY PROJECTS</h3>
                    <div className="project-container">
                        {projects.map((project, index) => (
                            <div className="project-card" key={index}>
                                <div className="project-number">
                                    0{index + 1}
                                </div>
                                <h4>{project.title}</h4>
                                <p>{project.description}</p>
                                <span className="project-tech">
                                    {project.tech}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
                <section className="section" id="skills">
                    <h3>TECHNICAL SKILLS</h3>
                    <div className="technical-container">
                        {skills.map((skill, index) => (
                            <div className="skill-card" key={index}>
                                <h4>{skill.name}</h4>
                            </div>
                        ))}
                    </div>
                </section>
                <section className="section contact-section" id="contact">
                    <h3>GET IN TOUCH</h3>
                    <div className="contact-card">
                        <h2>Let's Connect!</h2>
                        <p>
                            I'm currently looking for entry-level
                            opportunities in Frontend Development.
                            Feel free to connect with me.
                        </p>
                        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=harshithpitla@gmail.com"
                           target="_blank"
                            className="btn primary-btn">
                            Send Me an Email
                        </a>
                        <div className="contact-links">
                            <a href="https://www.linkedin.com/in/harshith-pitla-986624256/"
                                target="_blank" rel="noreferrer">
                         LinkedIn
                            </a>
                            <a href="https://github.com/Harshith2125"
                                target="_blank" rel="noreferrer">
                                 GitHub
                            </a>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
export default Portfolio;
