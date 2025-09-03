import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Clock, MessageSquare, Users, Zap } from 'lucide-react';
import { contactInfo, personalInfo } from '../data/portfolio';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Here you would integrate with your email service
      console.log('Form submitted:', formData);
      
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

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
    <section id="contact" className="py-24 lg:py-32 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 dark:from-black dark:via-slate-900 dark:to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <div className="mb-8">
            <span className="px-6 py-3 bg-gradient-to-r from-blue-100/20 to-purple-100/20 text-blue-200 rounded-full text-sm font-semibold tracking-wide uppercase backdrop-blur-sm border border-white/10">
              Let's Work Together
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 text-white tracking-tight">
            Get In <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-2xl text-blue-200 max-w-3xl mx-auto font-light">
            Ready to collaborate on your next project? Let's discuss how we can work together to create something amazing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
          {/* Enhanced Contact Information */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="space-y-10"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-4xl font-bold mb-8 text-white">
                Let's Start a Conversation
              </h3>
              <p className="text-xl text-blue-200 mb-12 leading-relaxed">
                I'm always interested in discussing new opportunities, innovative projects, 
                and challenging problems. Feel free to reach out through any of the channels below.
              </p>
            </motion.div>

            {/* Enhanced Contact Details */}
            <motion.div variants={itemVariants} className="space-y-8">
              <motion.div
                whileHover={{ scale: 1.05, x: 10 }}
                className="flex items-center gap-6 p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Email Me</h4>
                  <a 
                    href={`mailto:${contactInfo.email}`}
                    className="text-lg text-blue-300 hover:text-white transition-colors font-semibold"
                  >
                    {contactInfo.email}
                  </a>
                  <p className="text-blue-200 text-sm mt-1">For professional inquiries</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, x: 10 }}
                className="flex items-center gap-6 p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Call Me</h4>
                  <a 
                    href={`tel:${contactInfo.phone}`}
                    className="text-lg text-blue-300 hover:text-white transition-colors font-semibold"
                  >
                    {contactInfo.phone}
                  </a>
                  <p className="text-blue-200 text-sm mt-1">Available for consultations</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, x: 10 }}
                className="flex items-center gap-6 p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Location</h4>
                  <span className="text-lg text-blue-300 font-semibold">
                    {contactInfo.location}
                  </span>
                  <p className="text-blue-200 text-sm mt-1">Open to remote work</p>
                </div>
              </motion.div>

              {/* Enhanced Availability Status */}
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="p-8 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-xl border border-green-400/30 rounded-3xl shadow-2xl"
              >
                <div className="flex items-center gap-4 mb-4">
                  <motion.div 
                    className="w-4 h-4 bg-green-400 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="text-xl font-bold text-green-300">
                    {contactInfo.availability}
                  </span>
                </div>
                <p className="text-green-200 leading-relaxed">
                  Currently accepting new projects and collaborations. 
                  Typically responds within 24 hours.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Enhanced Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 lg:p-12 border border-white/20 shadow-2xl"
          >
            <motion.div variants={itemVariants} className="text-center mb-10">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-xl">
                <MessageSquare className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Send a Message
              </h3>
              <p className="text-blue-200">
                Let's discuss your project requirements
              </p>
            </motion.div>

            {isSubmitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <CheckCircle size={80} className="mx-auto text-green-400 mb-6" />
                </motion.div>
                <h4 className="text-3xl font-bold text-white mb-4">
                  Message Sent Successfully!
                </h4>
                <p className="text-xl text-blue-200 mb-8">
                  Thank you for reaching out. I'll get back to you within 24 hours.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsSubmitted(false)}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold hover:shadow-xl transition-shadow"
                >
                  Send Another Message
                </motion.button>
              </motion.div>
            ) : (
              <motion.form variants={itemVariants} onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-lg font-bold text-white mb-4">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={`w-full px-6 py-4 rounded-2xl border-2 ${
                        errors.name ? 'border-red-400' : 'border-white/20'
                      } bg-white/10 backdrop-blur-xl text-white placeholder-blue-200 focus:ring-4 focus:ring-blue-500/30 focus:border-blue-400 transition-all text-lg`}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <div className="flex items-center gap-2 mt-3 text-red-300">
                        <AlertCircle size={18} />
                        <span className="font-semibold">{errors.name}</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-lg font-bold text-white mb-4">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`w-full px-6 py-4 rounded-2xl border-2 ${
                        errors.email ? 'border-red-400' : 'border-white/20'
                      } bg-white/10 backdrop-blur-xl text-white placeholder-blue-200 focus:ring-4 focus:ring-blue-500/30 focus:border-blue-400 transition-all text-lg`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <div className="flex items-center gap-2 mt-3 text-red-300">
                        <AlertCircle size={18} />
                        <span className="font-semibold">{errors.email}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-lg font-bold text-white mb-4">
                    Project Subject *
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    className={`w-full px-6 py-4 rounded-2xl border-2 ${
                      errors.subject ? 'border-red-400' : 'border-white/20'
                    } bg-white/10 backdrop-blur-xl text-white placeholder-blue-200 focus:ring-4 focus:ring-blue-500/30 focus:border-blue-400 transition-all text-lg`}
                    placeholder="Web Development, API Integration, Cloud Architecture..."
                  />
                  {errors.subject && (
                    <div className="flex items-center gap-2 mt-3 text-red-300">
                      <AlertCircle size={18} />
                      <span className="font-semibold">{errors.subject}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-lg font-bold text-white mb-4">
                    Project Details *
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    rows={8}
                    className={`w-full px-6 py-4 rounded-2xl border-2 ${
                      errors.message ? 'border-red-400' : 'border-white/20'
                    } bg-white/10 backdrop-blur-xl text-white placeholder-blue-200 focus:ring-4 focus:ring-blue-500/30 focus:border-blue-400 transition-all resize-none text-lg`}
                    placeholder="Tell me about your project vision, technical requirements, timeline, and how we can collaborate to bring your ideas to life..."
                  />
                  {errors.message && (
                    <div className="flex items-center gap-2 mt-3 text-red-300">
                      <AlertCircle size={18} />
                      <span className="font-semibold">{errors.message}</span>
                    </div>
                  )}
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02, y: -2 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                  className="w-full px-8 py-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl font-bold text-xl flex items-center justify-center gap-4 hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:from-blue-600 hover:to-purple-600"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Clock size={24} />
                      </motion.div>
                      Sending Your Message...
                    </>
                  ) : (
                    <>
                      <Send size={24} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </motion.form>
            )}
          </motion.div>
        </div>

        {/* Enhanced Quick Contact Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <motion.a
            href={`mailto:${personalInfo.email}`}
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -8 }}
            className="group p-10 bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-3xl border border-blue-400/30 text-center shadow-2xl hover:shadow-3xl transition-all duration-500"
          >
            <motion.div 
              className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-xl"
              whileHover={{ rotateY: 180 }}
              transition={{ duration: 0.6 }}
            >
              <Mail className="w-10 h-10 text-white" />
            </motion.div>
            <h4 className="text-2xl font-bold text-white mb-4">Email Me</h4>
            <p className="text-blue-200 leading-relaxed">
              For professional inquiries and collaborations. I typically respond within 24 hours.
            </p>
          </motion.a>

          <motion.a
            href={`https://${personalInfo.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -8 }}
            className="group p-10 bg-gradient-to-br from-green-500/20 to-blue-500/20 backdrop-blur-xl rounded-3xl border border-green-400/30 text-center shadow-2xl hover:shadow-3xl transition-all duration-500"
          >
            <motion.div 
              className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-3xl flex items-center justify-center shadow-xl"
              whileHover={{ rotateY: 180 }}
              transition={{ duration: 0.6 }}
            >
              <Users className="w-10 h-10 text-white" />
            </motion.div>
            <h4 className="text-2xl font-bold text-white mb-4">LinkedIn</h4>
            <p className="text-blue-200 leading-relaxed">
              Connect professionally and view my network of industry professionals.
            </p>
          </motion.a>

          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -8 }}
            className="group p-10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-3xl border border-purple-400/30 text-center shadow-2xl hover:shadow-3xl transition-all duration-500"
          >
            <motion.div 
              className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-xl"
              whileHover={{ rotateY: 180 }}
              transition={{ duration: 0.6 }}
            >
              <Zap className="w-10 h-10 text-white" />
            </motion.div>
            <h4 className="text-2xl font-bold text-white mb-4">Quick Response</h4>
            <p className="text-blue-200 leading-relaxed">
              Fast turnaround on project inquiries. Let's discuss your requirements today.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
