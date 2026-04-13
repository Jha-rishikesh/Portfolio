import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center bg-slate-900 text-white px-4 pt-20">
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12 w-full">
        {/* Left Side: Text Content */}
        <div className="text-center md:text-left md:w-1/2">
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
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 tracking-tight text-slate-100"
          >
            Rishikesh Jha
          </motion.h1>
          
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-400 mb-8"
          >
            Full-Stack MERN Developer
          </motion.h3>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-xl mx-auto md:mx-0 text-slate-400 mb-10 leading-relaxed text-lg"
          >
            I build interactive, scalable, and modern web applications. Passionate about clean code, problem-solving, and turning ideas into digital reality.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center md:justify-start mt-8"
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

        {/* Right Side: Image/Avatar Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="md:w-1/2 flex justify-center items-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full p-2 bg-gradient-to-tr from-cyan-500 to-slate-800 shadow-[0_0_40px_rgba(6,182,212,0.3)]">
            <div className="w-full h-full rounded-full overflow-hidden bg-slate-800 flex items-center justify-center border-4 border-slate-900">
              {/* Replace the src with your actual image path when ready, e.g., src="/my-photo.jpg" */}
              <img 
                src="https://ui-avatars.com/api/?name=Rishikesh+Jha&background=0f172a&color=22d3ee&size=512&rounded=true&bold=true&font-size=0.33" 
                alt="Rishikesh Jha" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Decorative Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-slate-800 p-3 rounded-xl border border-slate-700 shadow-lg"
            >
              <span className="text-2xl">💻</span>
            </motion.div>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 left-4 bg-slate-800 p-3 rounded-xl border border-slate-700 shadow-lg"
            >
              <span className="text-2xl">🚀</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;