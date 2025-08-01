import React from 'react';
import { motion } from 'framer-motion';
import TeamCard from '../components/TeamCard';
import { teamMembers } from '../data/members';

const Team: React.FC = () => {
  return (
    <section id="team" className="py-20 px-4 relative">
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
            <span className="gradient-text">Meet Our Team</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            A diverse group of passionate developers working together to create innovative solutions
          </p>
        </motion.div>

        {/* Team grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <TeamCard key={member.id} member={member} index={index} />
          ))}
        </div>

        {/* Team stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center p-6 glass rounded-2xl">
            <div className="text-4xl font-bold text-accent mb-2">
              {teamMembers.reduce((acc, member) => acc + member.languages.length, 0)}
            </div>
            <div className="text-text-secondary">Total Skills</div>
          </div>
          
          <div className="text-center p-6 glass rounded-2xl">
            <div className="text-4xl font-bold text-accent mb-2">
              {teamMembers.reduce((acc, member) => acc + member.projects.length, 0)}
            </div>
            <div className="text-text-secondary">Total Projects</div>
          </div>
          
          <div className="text-center p-6 glass rounded-2xl">
            <div className="text-4xl font-bold text-accent mb-2">
              {teamMembers.length}
            </div>
            <div className="text-text-secondary">Team Members</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Team; 