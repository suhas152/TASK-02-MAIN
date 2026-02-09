import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaCode, FaRocket, FaUserAstronaut } from "react-icons/fa";
import StarBackground from "./components/StarBackground";
import "./App.css";

const Section = ({ children, id, className = "" }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    className={`min-h-screen flex flex-col justify-center items-center p-8 ${className}`}
    style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      padding: '2rem',
      position: 'relative',
      zIndex: 1
    }}
  >
    {children}
  </motion.section>
);

const Card = ({ title, description, icon }) => (
  <motion.div
    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
    style={{
      background: "rgba(255, 255, 255, 0.05)",
      backdropFilter: "blur(10px)",
      borderRadius: "15px",
      padding: "2rem",
      margin: "1rem",
      width: "300px",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      color: "white"
    }}
  >
    <div style={{ fontSize: "2rem", marginBottom: "1rem", color: "#60a5fa" }}>{icon}</div>
    <h3 style={{ margin: "0 0 1rem 0", fontSize: "1.5rem" }}>{title}</h3>
    <p style={{ color: "#aaa" }}>{description}</p>
  </motion.div>
);

function App() {
  return (
    <div style={{ color: "white" }}>
      <StarBackground />
      
      {/* Navigation */}
      <nav style={{
        position: "fixed",
        top: 0,
        width: "100%",
        padding: "1.5rem",
        display: "flex",
        justifyContent: "center",
        gap: "2rem",
        zIndex: 10,
        backdropFilter: "blur(5px)",
        background: "rgba(0,0,0,0.2)"
      }}>
        {['Home', 'About', 'Projects', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              color: "white",
              textDecoration: "none",
              fontSize: "1.1rem",
              fontWeight: "500"
            }}
          >
            {item}
          </a>
        ))}
      </nav>

      {/* Hero Section */}
      <Section id="home">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          style={{ textAlign: "center" }}
        >
          <h1 style={{
            fontSize: "5rem",
            fontWeight: "bold",
            background: "linear-gradient(to right, #60a5fa, #a855f7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            margin: 0
          }}>
            John Doe
          </h1>
          <h2 style={{ fontSize: "2rem", color: "#ccc", marginTop: "1rem" }}>
            Creative Developer
          </h2>
          <p style={{ fontSize: "1.2rem", color: "#888", maxWidth: "600px", margin: "2rem auto" }}>
            Exploring the universe of web development, one pixel at a time.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            style={{
              padding: "1rem 2rem",
              fontSize: "1.2rem",
              background: "linear-gradient(to right, #3b82f6, #8b5cf6)",
              border: "none",
              borderRadius: "50px",
              color: "white",
              cursor: "pointer",
              marginTop: "2rem"
            }}
          >
            Explore My Work
          </motion.button>
        </motion.div>
      </Section>

      {/* About Section */}
      <Section id="about">
        <h2 style={{ fontSize: "3rem", marginBottom: "3rem" }}>About Me</h2>
        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", justifyContent: "center" }}>
          <div style={{ maxWidth: "600px", fontSize: "1.1rem", lineHeight: "1.8", color: "#ddd" }}>
            <p>
              I'm a passionate developer with a love for creating immersive digital experiences. 
              Like a star in the vast galaxy, I shine brightest when solving complex problems and 
              bringing creative ideas to life.
            </p>
            <br />
            <p>
              My stack includes React, Node.js, and Modern CSS. I'm always learning and expanding 
              my horizons in the ever-evolving tech universe.
            </p>
          </div>
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects">
        <h2 style={{ fontSize: "3rem", marginBottom: "3rem" }}>My Projects</h2>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
          <Card 
            title="Nebula Dashboard" 
            description="A futuristic analytics dashboard with real-time data visualization." 
            icon={<FaRocket />} 
          />
          <Card 
            title="Cosmic Chat" 
            description="Real-time messaging app connecting users across the globe." 
            icon={<FaUserAstronaut />} 
          />
          <Card 
            title="Stellar UI Kit" 
            description="A comprehensive React component library for modern web apps." 
            icon={<FaCode />} 
          />
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact">
        <h2 style={{ fontSize: "3rem", marginBottom: "3rem" }}>Get In Touch</h2>
        <div style={{ display: "flex", gap: "2rem" }}>
          <motion.a 
            href="#" 
            whileHover={{ y: -5, color: "#60a5fa" }}
            style={{ color: "white", fontSize: "2.5rem" }}
          >
            <FaGithub />
          </motion.a>
          <motion.a 
            href="#" 
            whileHover={{ y: -5, color: "#0a66c2" }}
            style={{ color: "white", fontSize: "2.5rem" }}
          >
            <FaLinkedin />
          </motion.a>
          <motion.a 
            href="#" 
            whileHover={{ y: -5, color: "#ef4444" }}
            style={{ color: "white", fontSize: "2.5rem" }}
          >
            <FaEnvelope />
          </motion.a>
        </div>
        <footer style={{ marginTop: "5rem", color: "#666" }}>
          © 2024 Galaxy Portfolio. All rights reserved.
        </footer>
      </Section>
    </div>
  );
}

export default App;
