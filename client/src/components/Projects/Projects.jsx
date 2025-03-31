import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './Projects.css';

const Projects = () => {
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

  useEffect(() => {
    // Create section binary effect
    const createSectionBinary = () => {
      const binary = document.querySelector('#projects .section-binary');
      if (!binary) return;
      
      for (let i = 0; i < 15; i++) {
        const column = document.createElement('div');
        column.className = 'section-binary-column';
        column.style.left = `${Math.random() * 100}%`;
        column.style.animationDelay = `${Math.random() * 15}s`;
        column.textContent = Array(20).fill(0).map(() => 
          Math.random() > 0.5 ? '1' : '0'
        ).join('');
        binary.appendChild(column);
      }
    };

    // Create section dots
    const createSectionDots = () => {
      const dots = document.querySelector('#projects .section-dots');
      if (!dots) return;
      
      for (let i = 0; i < 30; i++) {
        const dot = document.createElement('div');
        dot.className = 'section-dot';
        dot.style.left = `${Math.random() * 100}%`;
        dot.style.top = `${Math.random() * 100}%`;
        dot.style.animationDelay = `${Math.random() * 3}s`;
        dots.appendChild(dot);
      }
    };

    createSectionBinary();
    createSectionDots();
  }, []);

  const projects = [
    {
      title: 'Mobile App Design',
      description: 'A Waze app with intuitive UI and seamless user experience',
      image: 'https://scontent.fceb1-1.fna.fbcdn.net/v/t1.15752-9/485826788_1659078205485899_7647088902536125449_n.png?_nc_cat=101&ccb=1-7&_nc_sid=9f807c&_nc_ohc=zP8QAVgCLw4Q7kNvgHIwrUv&_nc_oc=AdlBJc00KSfZVVdv0bDI-pqpySr9f_NP58wdzPvHr4hMlG_hZsCERous3YkIU81Gj00&_nc_zt=23&_nc_ht=scontent.fceb1-1.fna&oh=03_Q7cD1wH72V1uERxexB9homZxL417srvI5o2EQaYMySXJsXugow&oe=680F6B0C',
      tags: ['UI Design','Prototyping'],
      link: 'https://www.figma.com/design/m2FLzwCdyrv2wuD3b7A1gS/Wireframe(Wit-Waze)?node-id=0-1&p=f&t=6nbGu5WCqhNVfn9P-0'
    },
    {
      title: 'AwesomeToDos',
      description: 'A Website that you can add and delete',
      image: 'https://scontent.fceb1-1.fna.fbcdn.net/v/t1.15752-9/486524439_1833848717403359_3621721779621097055_n.png?_nc_cat=105&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeFNDuu38x7MChBD0T7S_P881Wfe4I-7a6vVZ97gj7trq3-GUr3wjq0aUpSl25yXVmv8cvGF0DimKeVOEZQYq3U2&_nc_ohc=sScBB8lB-DIQ7kNvgGUGkLd&_nc_oc=AdkDd1b6pYjG83_3ye4XSEz9pXUhLl68V87cWk1E7I9ST9HFdshqJ32xvImECAUEFww&_nc_zt=23&_nc_ht=scontent.fceb1-1.fna&oh=03_Q7cD1wH2OelNd2TyWumhroknzcKbjlU3bcyQlJPhKE1FrvScgw&oe=6810D671',
      tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      link: '#'
    },
    {
      title: 'Design System',
      description: 'Comprehensive design system for a large-scale enterprise application',
      image: 'https://via.placeholder.com/600x400',
      tags: ['Design Systems', 'Documentation', 'Figma'],
      link: '#'
    }
  ];

  return (
    <section id="projects" className="projects section-wrapper">
      {/* Section Background Effects */}
      <div className="section-binary"></div>
      <div className="section-dots"></div>
      <div className="section-tech-icons">
        <div className="section-tech-icon">{"<Projects />"}</div>
        <div className="section-tech-icon">{"function deploy() {"}</div>
        <div className="section-tech-icon">{"git push origin main"}</div>
      </div>

      <div className="container">
        <motion.h2
          className="section-title"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
        >
          Featured Projects
        </motion.h2>
        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              className="project-card"
              key={index}
              variants={itemVariants}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <a href={project.link} className="view-project">
                    View Project <i className="fas fa-arrow-right"></i>
                  </a>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
