import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import { getAllProjects } from '../data/members';

const Projects: React.FC = () => {
  const allProjects = getAllProjects();
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all' 
    ? allProjects 
    : allProjects.filter(project => project.memberName === filter);

  const teamMembers = ['all', ...Array.from(new Set(allProjects.map(p => p.memberName).filter((name): name is string => name !== undefined)))];

  return (
    <section id="projects" className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Our Projects</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Explore our diverse portfolio of innovative projects and solutions
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {teamMembers.map((member) => (
            <motion.button
              key={member}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(member)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                filter === member
                  ? 'bg-accent text-white shadow-lg shadow-accent/25'
                  : 'bg-white/10 text-text-secondary hover:text-accent hover:bg-white/20'
              }`}
            >
              {member === 'all' ? 'All Projects' : member}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-white mb-2">No projects found</h3>
            <p className="text-text-secondary">Try selecting a different filter</p>
          </motion.div>
        )}

        {/* Project stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          <div className="text-center p-6 glass rounded-2xl">
            <div className="text-3xl font-bold text-accent mb-2">
              {allProjects.length}
            </div>
            <div className="text-text-secondary">Total Projects</div>
          </div>
          
          <div className="text-center p-6 glass rounded-2xl">
            <div className="text-3xl font-bold text-accent mb-2">
              {Array.from(new Set(allProjects.flatMap(p => p.technologies))).length}
            </div>
            <div className="text-text-secondary">Technologies Used</div>
          </div>
          
          <div className="text-center p-6 glass rounded-2xl">
            <div className="text-3xl font-bold text-accent mb-2">
              {allProjects.filter(p => p.githubUrl).length}
            </div>
            <div className="text-text-secondary">Open Source</div>
          </div>
          
          <div className="text-center p-6 glass rounded-2xl">
            <div className="text-3xl font-bold text-accent mb-2">
              {allProjects.filter(p => p.demoUrl).length}
            </div>
            <div className="text-text-secondary">Live Demos</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects; 