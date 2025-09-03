import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, BookOpen, Lightbulb } from 'lucide-react';
import { skills, education } from '../data/portfolio';

const Skills: React.FC = () => {
  const topSkills = skills
    .sort((a, b) => b.level - a.level)
    .slice(0, 12);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1
    }
  };

  return (
    <section id="skills" className="py-24 lg:py-32 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <div className="mb-8">
            <span className="px-6 py-3 bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-900/30 dark:to-red-900/30 text-orange-800 dark:text-red-300 rounded-full text-sm font-semibold tracking-wide uppercase">
              Technical Expertise
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 text-slate-900 dark:text-white tracking-tight">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto font-light">
            Comprehensive technical skills across the full software development lifecycle
          </p>
        </motion.div>

        {/* Top Skills Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="mb-24"
        >
          <motion.div 
            variants={itemVariants}
            className="text-center mb-16"
          >
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-tr from-green-500 to-blue-500 rounded-3xl flex items-center justify-center shadow-xl">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Technical <span className="gradient-text">Proficiency</span>
            </h3>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {topSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{ scale: 1.08, rotateY: 5 }}
                className="p-8 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-200/50 dark:border-slate-700/50 text-center shadow-xl hover:shadow-2xl transition-all duration-500 group"
              >
                <div className="text-5xl mb-6">{skill.icon}</div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-purple-400 transition-colors">
                  {skill.name}
                </h4>
                <div className="text-3xl font-black gradient-text mb-4">
                  {skill.level}%
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.5, delay: index * 0.05 }}
                    className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Education and Achievements */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 mb-24">
          {/* Education */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="p-10 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-200/50 dark:border-slate-700/50 shadow-2xl"
          >
            <div className="flex items-center mb-10">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">Education</h3>
                <p className="text-lg text-slate-600 dark:text-slate-400">Academic foundation</p>
              </div>
            </div>
            
            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="relative p-8 bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-700/50 dark:to-blue-900/20 rounded-2xl border-l-4 border-blue-500 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                    {edu.degree}
                  </h4>
                  <p className="text-xl text-blue-600 dark:text-purple-400 font-bold mb-4">
                    {edu.institution}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600 dark:text-slate-400 font-semibold text-lg">
                      {edu.duration}
                    </span>
                    <span className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-xl font-bold">
                      {edu.grade}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievement Stats */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="p-10 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-200/50 dark:border-slate-700/50 shadow-2xl"
          >
            <div className="flex items-center mb-10">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mr-6 shadow-lg">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">Achievements</h3>
                <p className="text-lg text-slate-600 dark:text-slate-400">Professional milestones</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Years Experience', value: '3.7+', icon: '⏱️', color: 'from-blue-500 to-purple-600' },
                { label: 'Projects Completed', value: '15+', icon: '🚀', color: 'from-green-500 to-blue-500' },
                { label: 'Technologies Mastered', value: '20+', icon: '🛠️', color: 'from-orange-500 to-red-500' },
                { label: 'Performance Boost', value: '40%', icon: '📈', color: 'from-purple-500 to-pink-500' },
                { label: 'Records Processed', value: '3.6M+', icon: '📊', color: 'from-teal-500 to-cyan-500' },
                { label: 'System Uptime', value: '99.9%', icon: '⚡', color: 'from-yellow-500 to-orange-500' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{ scale: 1.1, rotateY: 10 }}
                  className="text-center p-6 bg-gradient-to-br from-white to-slate-50 dark:from-slate-700 dark:to-slate-800 rounded-2xl border border-slate-200 dark:border-slate-600 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <motion.div 
                    className="text-3xl font-black mb-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.5, duration: 0.6 }}
                  >
                    <span className={`bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      {stat.value}
                    </span>
                  </motion.div>
                  <div className="text-sm font-bold text-slate-600 dark:text-slate-400 leading-tight">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
