import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  // Yahan tum apni skills add/remove kar sakte ho
  const skills = [
    'React.js', 'Node.js', 'Express.js', 'MongoDB', 
    'JavaScript', 'Tailwind CSS', 'C++', 'Data Structures & Algorithms'
  ];
  
  return (
    <section id="about" className="py-24 bg-slate-900 text-slate-300 px-4 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full shadow-[0_0_10px_rgba(6,182,212,0.6)]"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          {/* About Text */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="md:w-1/2 leading-relaxed text-lg text-slate-400"
          >
            <p className="mb-6">
              Hello! I am an engineering student and a Full-Stack Developer with a strong focus on the MERN stack. I love building scalable, responsive, and user-friendly web applications from scratch.
            </p>
            <p>
              Apart from web development, I actively practice problem-solving. I enjoy the challenge of optimizing code and learning new technologies to build better digital experiences.
            </p>
          </motion.div>

          {/* Skills & Profiles */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="md:w-1/2 w-full"
          >
            <h3 className="text-2xl font-semibold text-slate-100 mb-6">Technical Skills</h3>
            <div className="flex flex-wrap gap-3 mb-8">
              {skills.map((skill, index) => (
                <span 
                  key={index} 
                  className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-cyan-400 font-medium hover:bg-slate-700 hover:border-cyan-400 transition-all duration-300 cursor-default hover:-translate-y-1 shadow-sm hover:shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                >
                  {skill}
                </span>
              ))}
            </div>
            
            {/* Coding Profiles Section */}
            <div>
               <h3 className="text-xl font-semibold text-slate-100 mb-4">Coding Profiles</h3>
               <div className="flex gap-6">
                  <a href="https://leetcode.com/u/jharishikesh010/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">
                    LeetCode ↗
                  </a>
                  <a href="https://github.com/Jha-rishikesh" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">
                    GitHUb ↗
                  </a>
                  <a href="https://www.linkedin.com/in/rishikesh-jha-2a85b8262/" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors font-medium">
                    LinkedIn ↗
                  </a>
               </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;