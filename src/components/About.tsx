import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cloud, Database, Layers, Globe } from 'lucide-react';
import { skills, coreCompetencies } from '../data/portfolio';

const About: React.FC = () => {
  const skillCategories = {
    backend: { name: 'Backend Development', icon: Code2, color: 'from-blue-500 to-blue-600', description: 'Robust server-side solutions' },
    database: { name: 'Database Systems', icon: Database, color: 'from-green-500 to-green-600', description: 'Scalable data management' },
    devops: { name: 'DevOps & Cloud', icon: Cloud, color: 'from-purple-500 to-purple-600', description: 'Infrastructure automation' },
    frontend: { name: 'Frontend Technologies', icon: Globe, color: 'from-orange-500 to-orange-600', description: 'Modern user interfaces' },
    tools: { name: 'Development Tools', icon: Layers, color: 'from-pink-500 to-pink-600', description: 'Productivity enhancers' }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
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
    <section id="about" className="py-24 lg:py-32 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="text-center mb-24"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <span className="px-6 py-3 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 text-blue-800 dark:text-purple-300 rounded-full text-sm font-semibold tracking-wide uppercase">
              About Me
            </span>
          </motion.div>
          <motion.h2 
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 text-slate-900 dark:text-white tracking-tight"
          >
            Crafting Digital <span className="gradient-text">Excellence</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-2xl md:text-3xl text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed font-light"
          >
            Passionate Python developer with 3.7+ years of experience building scalable 
            microservices and cloud solutions. I specialize in creating robust backend systems 
            that power modern applications with optimal performance and security.
          </motion.p>
        </motion.div>

        {/* Core Competencies - Modern Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="mb-32"
        >
          <motion.h3 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-900 dark:text-white"
          >
            Core <span className="gradient-text">Competencies</span>
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreCompetencies.map((competency, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="group p-8 lg:p-10 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-800/50 rounded-3xl border border-slate-200/50 dark:border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-500 backdrop-blur-sm"
              >
                <div className="text-center">
                  <motion.div 
                    className="w-20 h-20 mx-auto mb-6 bg-gradient-to-tr from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow"
                    whileHover={{ rotateY: 180 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Code2 className="w-10 h-10 text-white" />
                  </motion.div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {competency.split('(')[0].trim()}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 font-medium">
                    {competency.includes('(') ? competency.split('(')[1].replace(')', '') : 'Advanced expertise'}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills by Category - Enhanced Layout */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h3 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-900 dark:text-white"
          >
            Technical <span className="gradient-text">Arsenal</span>
          </motion.h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {Object.entries(skillCategories).map(([category, config]) => {
              const categorySkills = skills.filter(skill => skill.category === category);
              const IconComponent = config.icon;
              
              return (
                <motion.div
                  key={category}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  className="group p-8 lg:p-10 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-800/50 rounded-3xl border border-slate-200/50 dark:border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-500"
                >
                  <div className="flex items-center mb-8">
                    <motion.div 
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${config.color} flex items-center justify-center mr-6 shadow-lg group-hover:shadow-xl transition-shadow`}
                      whileHover={{ rotateY: 180 }}
                      transition={{ duration: 0.6 }}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </motion.div>
                    <div>
                      <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                        {config.name}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400">
                        {config.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    {categorySkills.map((skill, index) => (
                      <div key={skill.name} className="space-y-3">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{skill.icon}</span>
                            <span className="text-lg font-semibold text-slate-900 dark:text-white">
                              {skill.name}
                            </span>
                          </div>
                          <span className="text-lg font-bold gradient-text">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="relative">
                          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
                              className={`h-3 rounded-full bg-gradient-to-r ${config.color} shadow-lg`}
                            />
                          </div>
                          <motion.div
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 + 1 }}
                            className="absolute right-0 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white dark:bg-slate-900 rounded-full border-2 border-current"
                            style={{ right: `${100 - skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
