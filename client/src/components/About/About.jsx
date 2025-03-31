import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="about" className="about full-screen">
      <div className="container">
        <div className="section-content">
          <motion.div
            className="about-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h1 
              className="name-title"
              variants={itemVariants}
            >
              About Me
            </motion.h1>
          </motion.div>

          <motion.div
            className="about-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.div className="profile-image" variants={itemVariants}>
              <img 
                src="https://scontent.fceb1-2.fna.fbcdn.net/v/t1.15752-9/485582226_1695611487661156_7525204161484172709_n.jpg?stp=dst-jpg_s2048x2048_tt6&_nc_cat=111&ccb=1-7&_nc_sid=9f807c&_nc_ohc=SwzB1JRPE_QQ7kNvgG9nVVj&_nc_oc=AdkI1qNFBYoi_-didMZQbbtvBf6b20kAEkkjBOPyx_EmSDB7FSa7V1PltpkkchH5Wm4&_nc_zt=23&_nc_ht=scontent.fceb1-2.fna&oh=03_Q7cD1wGOJ12vBVtWYv6vZYAxZXktD3WgAtzZpvuNm78CJM6_Uw&oe=680F7FD6" 
              />
            </motion.div>
            
            <motion.div className="about-text" variants={itemVariants}>
              <p>
              Hi, I’m Adrian Acullador, a UI/UX designer and developer passionate about creating intuitive, user-friendly digital experiences.
              With a blend of design aesthetics and technical skills, I craft interfaces that are both visually appealing and functional.
              Passionate about creating seamless digital experiences through innovative web development.
              </p>
              <h3>Techn Stacks</h3>
              <div className="skills">
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">React</span>
                <span className="skill-tag">Node.js</span>
                <span className="skill-tag">Html/CSS</span>
                <span className="skill-tag">GIT</span>
              </div>

              <h3>Social Media</h3>
              <div className="social-links">
                <a href="https://github.com/AdrianAcullador" target="_blank" rel="noopener noreferrer" className="social-link">
                  <i className="fab fa-github"></i>
                  <span>GitHub</span>
                </a>
                <a href="https://www.instagram.com/andrieeyan/" target="_blank" rel="noopener noreferrer" className="social-link">
                  <i className="fab fa-instagram"></i>
                  <span>Instagram</span>
                </a>
                <a href="https://www.facebook.com/profile.php?id=100068827920223" target="_blank" rel="noopener noreferrer" className="social-link">
                  <i className="fab fa-facebook"></i>
                  <span>Facebook</span>
                </a>
                <a href="https://www.tiktok.com/@andrieeyan" target="_blank" rel="noopener noreferrer" className="social-link">
                  <i className="fab fa-tiktok"></i>
                  <span>TikTok</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
