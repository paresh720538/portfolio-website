import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Filter, Code2, Rocket, Star, Eye } from 'lucide-react';
import { featuredProjects, experiences } from '../data/portfolio';

const Projects: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  // Combine work projects and featured projects
  const allProjects = [
    ...featuredProjects,
    ...experiences.flatMap(exp => exp.projects)
  ];

  // Get unique technologies for filtering
  const allTechnologies = Array.from(
    new Set(allProjects.flatMap(project => project.technologies))
  );

  const popularFilters = ['Python', 'Django', 'FastAPI', 'AWS', 'PostgreSQL', 'Docker'];
  const filters = ['all', ...popularFilters];

  const filteredProjects = selectedFilter === 'all' 
    ? allProjects 
    : allProjects.filter(project => 
        project.technologies.some(tech => 
          tech.toLowerCase().includes(selectedFilter.toLowerCase())
        )
      );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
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
    <section id="projects" className="py-24 lg:py-32 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <div className="mb-8">
            <span className="px-6 py-3 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-800 dark:text-pink-300 rounded-full text-sm font-semibold tracking-wide uppercase">
              Portfolio Showcase
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 text-slate-900 dark:text-white tracking-tight">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-2xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto font-light">
            Showcase of scalable applications and innovative solutions built with cutting-edge technologies
          </p>
        </motion.div>

        {/* Enhanced Filter Buttons */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-20"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedFilter(filter)}
              className={`px-6 py-3 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl ${
                selectedFilter === filter
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-blue-500/25'
                  : 'bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-purple-500'
              }`}
            >
              {filter === 'all' ? (
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5" />
                  All Projects
                </div>
              ) : (
                filter
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Enhanced Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedFilter}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={containerVariants}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                whileHover={{ y: -12, rotateY: 2 }}
                onHoverStart={() => setHoveredProject(project.id)}
                onHoverEnd={() => setHoveredProject(null)}
                className="group bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-slate-200/50 dark:border-slate-700/50 hover:shadow-3xl transition-all duration-500"
              >
                {/* Enhanced Project Header */}
                <div className="relative h-64 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-black/20"
                    animate={{ 
                      background: hoveredProject === project.id 
                        ? "linear-gradient(45deg, rgba(0,0,0,0.1), rgba(0,0,0,0.3))"
                        : "linear-gradient(45deg, rgba(0,0,0,0.2), rgba(0,0,0,0.2))"
                    }}
                  />
                  <motion.div
                    animate={{ 
                      scale: hoveredProject === project.id ? 1.1 : 1,
                      rotate: hoveredProject === project.id ? 5 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="relative z-10"
                  >
                    <Code2 size={80} className="text-white/90" />
                  </motion.div>
                  
                  {/* Floating elements */}
                  <div className="absolute inset-0">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-white/30 rounded-full"
                        animate={{
                          x: [0, Math.random() * 100 - 50],
                          y: [0, Math.random() * 100 - 50],
                          opacity: [0.3, 0.8, 0.3],
                        }}
                        transition={{
                          duration: Math.random() * 3 + 2,
                          repeat: Infinity,
                          delay: i * 0.5,
                        }}
                        style={{
                          left: Math.random() * 100 + '%',
                          top: Math.random() * 100 + '%',
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="p-8 lg:p-10">
                  <h3 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Enhanced Features */}
                  <div className="mb-8">
                    <h6 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                      <Rocket className="w-5 h-5 text-blue-500" />
                      Key Features
                    </h6>
                    <div className="space-y-3">
                      {project.features.slice(0, 4).map((feature, i) => (
                        <motion.div
                          key={i}
                          className="flex items-start gap-3"
                          initial={{ x: -20, opacity: 0 }}
                          whileInView={{ x: 0, opacity: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mt-3 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300 font-medium">
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                      {project.features.length > 4 && (
                        <div className="text-slate-500 dark:text-slate-500 font-medium italic">
                          +{project.features.length - 4} more innovative features
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Enhanced Metrics */}
                  {project.metrics && (
                    <div className="mb-8 p-6 bg-gradient-to-r from-slate-50 to-blue-50 dark:from-slate-700/50 dark:to-blue-900/20 rounded-2xl border border-slate-200 dark:border-slate-600">
                      <div className="grid grid-cols-3 gap-4">
                        {project.metrics.map((metric, i) => (
                          <div key={i} className="text-center">
                            <motion.div 
                              className="text-2xl lg:text-3xl font-black gradient-text mb-1"
                              initial={{ scale: 0 }}
                              whileInView={{ scale: 1 }}
                              transition={{ delay: i * 0.1, duration: 0.6 }}
                            >
                              {metric.value}
                            </motion.div>
                            <div className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Enhanced Technologies */}
                  <div className="mb-8">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1 text-sm bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold border border-slate-200 dark:border-slate-600"
                        >
                          {tech}
                        </motion.span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className="px-3 py-1 text-sm bg-slate-200 dark:bg-slate-600 text-slate-500 rounded-lg font-semibold">
                          +{project.technologies.length - 5}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Enhanced Action Buttons */}
                  <div className="flex gap-4">
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold hover:shadow-xl transition-all duration-300"
                      >
                        <Github className="w-5 h-5" />
                        Code
                      </motion.a>
                    )}
                    {project.demo && (
                      <motion.a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold hover:shadow-xl transition-all duration-300"
                      >
                        <Eye className="w-5 h-5" />
                        Demo
                      </motion.a>
                    )}
                    {!project.github && !project.demo && (
                      <motion.div
                        className="flex-1 flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-2xl font-bold"
                      >
                        <Rocket className="w-5 h-5" />
                        Enterprise Project
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* No Results State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 rounded-full flex items-center justify-center">
              <Filter size={48} className="text-slate-400" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              No Projects Found
            </h3>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
              No projects match the filter "{selectedFilter}"
            </p>
            <motion.button
              onClick={() => setSelectedFilter('all')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold hover:shadow-lg transition-shadow"
            >
              View All Projects
            </motion.button>
          </motion.div>
        )}

        {/* Project Statistics */}
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-8"
        >
          {[
            { label: 'Projects Completed', value: `${allProjects.length}+`, icon: '🚀' },
            { label: 'Technologies Used', value: `${allTechnologies.length}+`, icon: '🛠️' },
            { label: 'Years Experience', value: '3.7+', icon: '⏱️' },
            { label: 'Happy Clients', value: '100%', icon: '🎯' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-8 bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-700 rounded-3xl border border-slate-200 dark:border-slate-600 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="text-4xl font-black gradient-text mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-slate-600 dark:text-slate-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
