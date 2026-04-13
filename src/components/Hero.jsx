import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-slate-900 text-white px-4">
      <div className="text-center">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-cyan-400 text-lg md:text-xl font-medium mb-4 tracking-wider"
        >
          Hi, I am
        </motion.h2>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-slate-100"
        >
          Rishikesh Jha
        </motion.h1>
        
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-2xl md:text-4xl font-semibold text-slate-400 mb-8"
        >
          Full-Stack MERN Developer
        </motion.h3>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-xl mx-auto text-slate-400 mb-10 leading-relaxed text-lg"
        >
          I build interactive, scalable, and modern web applications. Passionate about clean code, problem-solving, and turning ideas into digital reality.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center mt-8"
        >
          {/* 1. View Projects Button */}
          <a href="#projects" className="px-8 py-3 bg-cyan-500 text-slate-900 font-bold rounded-lg hover:bg-cyan-400 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] hover:-translate-y-1 text-center">
            View Projects
          </a>
          
          {/* 2. Download Resume Button */}
          <a href="/resume.pdf" download="Rishikesh_Resume.pdf" className="px-8 py-3 border-2 border-cyan-500 text-cyan-400 font-bold rounded-lg hover:bg-cyan-500/10 transition-all duration-300 hover:-translate-y-1 text-center">
            Download Resume
          </a>

          {/* 3. Contact Me Button */}
          <a href="#contact" className="px-8 py-3 bg-slate-800 border border-slate-700 text-slate-300 font-bold rounded-lg hover:bg-slate-700 hover:text-cyan-400 transition-all duration-300 hover:-translate-y-1 text-center">
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;