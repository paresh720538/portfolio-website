import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, Calendar, ExternalLink, TrendingUp, Building, Users, Zap } from 'lucide-react';
import { experiences } from '../data/portfolio';

const Experience: React.FC = () => {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { x: -80, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1
    }
  };

  return (
    <section id="experience" className="py-24 lg:py-32 bg-gradient-to-br from-slate-50 via-blue-50/50 to-purple-50/50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <div className="mb-8">
            <span className="px-6 py-3 bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 text-green-800 dark:text-blue-300 rounded-full text-sm font-semibold tracking-wide uppercase">
              Professional Journey
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 text-slate-900 dark:text-white tracking-tight">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto font-light">
            Building enterprise solutions and scalable systems across diverse industries
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="relative"
        >
          {/* Enhanced Timeline Line */}
          <div className="absolute left-12 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full hidden lg:block shadow-lg" />

          <div className="space-y-16">
            {experiences.map((exp) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                className="relative"
              >
                {/* Enhanced Timeline Dot */}
                <motion.div 
                  className="absolute left-8 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full border-4 border-white dark:border-slate-900 shadow-xl hidden lg:flex items-center justify-center"
                  whileHover={{ scale: 1.3 }}
                  transition={{ duration: 0.3 }}
                >
                  <Building className="w-4 h-4 text-white" />
                </motion.div>

                {/* Enhanced Experience Card */}
                <div className="lg:ml-24 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden hover:shadow-3xl transition-all duration-500">
                  <div className="p-8 lg:p-12">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-8">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                            <Building className="w-8 h-8 text-white" />
                          </div>
                          <div>
                            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                              {exp.position}
                            </h3>
                            <h4 className="text-2xl text-blue-600 dark:text-purple-400 font-bold">
                              {exp.company}
                            </h4>
                          </div>
                        </div>
                      </div>
                      <div className="lg:text-right mt-4 lg:mt-0">
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center justify-start lg:justify-end gap-3 text-slate-600 dark:text-slate-400">
                            <Calendar className="w-5 h-5" />
                            <span className="font-semibold">{exp.duration}</span>
                          </div>
                          <div className="flex items-center justify-start lg:justify-end gap-3 text-slate-600 dark:text-slate-400">
                            <MapPin className="w-5 h-5" />
                            <span className="font-semibold">{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mb-10 p-6 bg-slate-50 dark:bg-slate-700/50 rounded-2xl">
                      <p className="text-xl text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                        {exp.description}
                      </p>
                    </div>

                    {/* Enhanced Technologies */}
                    <div className="mb-10">
                      <h5 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                        <Zap className="w-6 h-6 text-blue-500" />
                        Technologies & Tools
                      </h5>
                      <div className="flex flex-wrap gap-3">
                        {exp.technologies.map((tech) => (
                          <motion.span
                            key={tech}
                            whileHover={{ scale: 1.1 }}
                            className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 text-blue-800 dark:text-purple-300 rounded-xl font-semibold shadow-md hover:shadow-lg transition-shadow"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Enhanced Achievements */}
                    <div className="mb-10">
                      <h5 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                        <TrendingUp className="w-6 h-6 text-green-500" />
                        Key Achievements
                      </h5>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {exp.achievements.map((achievement, i) => (
                          <motion.div 
                            key={i} 
                            className="flex items-start gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800"
                            whileHover={{ scale: 1.02 }}
                          >
                            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                              <TrendingUp className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                              {achievement}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Enhanced Projects */}
                    <div>
                      <h5 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                        <Users className="w-6 h-6 text-purple-500" />
                        Key Projects
                      </h5>
                      <div className="space-y-6">
                        {exp.projects.map((project) => (
                          <motion.div
                            key={project.id}
                            className="border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                            whileHover={{ scale: 1.01 }}
                          >
                            <motion.button
                              onClick={() => setExpandedProject(
                                expandedProject === project.id ? null : project.id
                              )}
                              className="w-full p-6 lg:p-8 text-left bg-gradient-to-r from-slate-50 to-white dark:from-slate-800 dark:to-slate-700 hover:from-slate-100 hover:to-slate-50 dark:hover:from-slate-700 dark:hover:to-slate-600 transition-all duration-300 flex items-center justify-between"
                            >
                              <div className="flex-1">
                                <h6 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                                  {project.title}
                                </h6>
                                <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                                  {project.description}
                                </p>
                              </div>
                              <motion.div
                                animate={{ rotate: expandedProject === project.id ? 180 : 0 }}
                                transition={{ duration: 0.3 }}
                                className="ml-6"
                              >
                                <ChevronDown className="w-8 h-8 text-slate-400" />
                              </motion.div>
                            </motion.button>

                            <AnimatePresence>
                              {expandedProject === project.id && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.4, ease: "easeInOut" }}
                                  className="overflow-hidden"
                                >
                                  <div className="p-6 lg:p-8 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
                                    {/* Features Grid */}
                                    <div className="mb-8">
                                      <h6 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                                        🚀 Key Features
                                      </h6>
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {project.features.map((feature, i) => (
                                          <motion.div
                                            key={i}
                                            initial={{ x: -20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl"
                                          >
                                            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mt-3 flex-shrink-0" />
                                            <span className="text-slate-700 dark:text-slate-300 font-medium">
                                              {feature}
                                            </span>
                                          </motion.div>
                                        ))}
                                      </div>
                                    </div>

                                    {/* Enhanced Metrics */}
                                    {project.metrics && (
                                      <div className="mb-8">
                                        <h6 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                                          📊 Project Impact
                                        </h6>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                          {project.metrics.map((metric, i) => (
                                            <motion.div 
                                              key={i} 
                                              className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl border border-blue-200/50 dark:border-purple-700/50"
                                              whileHover={{ scale: 1.05, rotateY: 5 }}
                                            >
                                              <motion.div 
                                                className="text-4xl font-black gradient-text mb-2"
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ delay: i * 0.2, duration: 0.6 }}
                                              >
                                                {metric.value}
                                              </motion.div>
                                              <div className="text-lg font-semibold text-slate-600 dark:text-slate-400">
                                                {metric.label}
                                              </div>
                                            </motion.div>
                                          ))}
                                        </div>
                                      </div>
                                    )}

                                    {/* Enhanced Technologies */}
                                    <div className="mb-8">
                                      <h6 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                                        🛠️ Technology Stack
                                      </h6>
                                      <div className="flex flex-wrap gap-3">
                                        {project.technologies.map((tech) => (
                                        <motion.span
                                        key={tech}
                                        whileHover={{ scale: 1.1 }}
                                        className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl font-semibold border border-slate-200 dark:border-slate-600 hover:border-blue-500 dark:hover:border-purple-500 transition-colors shadow-md"
                                        >
                                        {tech}
                                        </motion.span>
                                        ))}
                                      </div>
                                    </div>

                                    {/* Links */}
                                    {(project.github || project.demo) && (
                                      <div className="flex gap-4 pt-6 border-t border-slate-200 dark:border-slate-700">
                                        {project.github && (
                                          <motion.a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="flex items-center gap-3 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-semibold hover:shadow-lg transition-shadow"
                                          >
                                            <ExternalLink className="w-5 h-5" />
                                            View Code
                                          </motion.a>
                                        )}
                                        {project.demo && (
                                          <motion.a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-shadow"
                                          >
                                            <ExternalLink className="w-5 h-5" />
                                            Live Demo
                                          </motion.a>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
