import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projectsData = [
    {
      title: 'CollabXcode',
      description: 'A real-time collaboration tool built with the MERN stack. Features seamless frontend synchronization and robust backend logic for multiple users.',
      techStack: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.io'],
      githubLink: 'https://github.com/Jha-rishikesh/CollabXcode',
      liveLink: 'https://collab-xcode.vercel.app/'
    },
    {
      title: 'Expense Tracker',
      description: 'A simple yet effective expense tracking application with a clean and intuitive user interface. Allows users to categorize expenses and view detailed reports.',
      techStack: ['React', 'Node.js', 'Express', 'SQLDatabase', 'Tailwind'],
      githubLink: 'https://github.com/Jha-rishikesh/ExpenseTracker',
      liveLink: 'https://expense-tracker-tau-one-38.vercel.app/'
    },
    {
      title: 'Dsa-to-Dev Extension',
      description: 'A browser extension that helps developers to understand their DSA problems into what is actual use of this problem in development.',
      techStack: ['JavaScript', 'HTML/CSS', 'APIs', 'Genearative AI', 'UI/UX Design'],
      githubLink: 'https://github.com/Jha-rishikesh/Dsa-Dev',
      liveLink: 'https://microsoftedge.microsoft.com/addons/detail/dsa-dev-usecase/jbmmfkfpfnhhpnpaimgncfpmdbkhojpg?hl=en-US'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-900 px-4 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full shadow-[0_0_10px_rgba(6,182,212,0.6)]"></div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-6 rounded-xl hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-bold text-slate-100 mb-3 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, i) => (
                    <span key={i} className="text-xs font-medium px-2 py-1 bg-slate-900 text-cyan-400 rounded-md border border-slate-700/50">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-4 mt-auto pt-4 border-t border-slate-700/50">
                <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-cyan-400 text-sm font-semibold transition-colors flex items-center gap-1">
                  GitHub ↗
                </a>
                <a href={project.liveLink} target="_blank" rel="noreferrer" className="text-slate-300 hover:text-cyan-400 text-sm font-semibold transition-colors flex items-center gap-1">
                  Live Demo ↗
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;