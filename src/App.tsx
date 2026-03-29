/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  Phone, 
  Linkedin, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Award, 
  Code, 
  Users, 
  Search, 
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Send,
  Loader2
} from "lucide-react";

const Section = ({ title, children, id }: { title: string, children: ReactNode, id?: string }) => (
  <section id={id} className="section-padding max-w-7xl mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
        <span className="h-1 w-12 bg-zinc-900 rounded-full"></span>
        {title}
      </h2>
      {children}
    </motion.div>
  </section>
);

const SkillBadge = ({ name }: { name: string, key?: string }) => (
  <span className="px-4 py-2 bg-white border border-zinc-200 rounded-full text-sm font-medium text-zinc-700 hover:border-zinc-900 transition-colors cursor-default shadow-sm">
    {name}
  </span>
);

export default function App() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const skills = {
    technical: ["MicroSoft Applications", "AI", "Canva", "Boolean search", "Web Designing"],
    hr: ["HR operations", "Recruitment process", "Sourcing and Screening", "Interview coordination", "Technical recruitment", "Employee engagement", "Documents management", "Onboarding process", "Job postings"],
    soft: ["Management Skills", "Problem-Solving", "Adaptability", "Communication"]
  };

  const certificates = [
    { title: "Talent Acquisitions", org: "Reliance Foundation" },
    { title: "Human Resources Foundations", org: "CIPD & LinkedIn" },
    { title: "Negotiation Foundation", org: "LinkedIn Learning" },
    { title: "Corporate Recruiting Professional", org: "American Staffing Association" }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-display font-bold text-xl tracking-tight">LOGAPRIYAN N</span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
            <a href="#about" className="hover:text-zinc-900 transition-colors">About</a>
            <a href="#experience" className="hover:text-zinc-900 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-zinc-900 transition-colors">Skills</a>
            <a href="#education" className="hover:text-zinc-900 transition-colors">Education</a>
            <a href="#contact" className="hover:text-zinc-900 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-16 md:pt-48 md:pb-32 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-6">
            HR & Admin <br />
            <span className="text-zinc-500">Professional.</span>
          </h1>
          <p className="text-xl text-zinc-600 leading-relaxed mb-10">
            Computer technology graduate currently handling Payroll and Admin at L G Balakrishnan and bros limited. 
            Leveraging technical expertise to streamline HR operations and drive organizational efficiency.
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#contact" 
              className="px-8 py-4 bg-zinc-900 text-white rounded-xl font-medium hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-200"
            >
              Get in touch
            </a>
            <a 
              href="https://linkedin.com/in/logapriyan-nagamanickam-2705hr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white border border-zinc-200 rounded-xl font-medium hover:border-zinc-900 transition-all flex items-center gap-2"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
        </motion.div>
      </header>

      {/* About Section */}
      <Section title="About Me" id="about">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-zinc-600">
            <p>
              I am a Computer Technology graduate who transitioned into the HR & Admin domain. Currently, I am serving as an HR & Admin professional at L G Balakrishnan and bros limited, where I manage critical payroll operations and administrative tasks.
            </p>
            <p>
              My background in technology provides me with a unique edge in streamlining HR processes, managing data-driven recruitment, and fostering employee engagement in tech-focused environments.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="p-4 glass-card">
                <div className="text-zinc-900 font-bold text-2xl mb-1">64%</div>
                <div className="text-sm text-zinc-500 uppercase tracking-wider font-medium">Aggregate</div>
              </div>
              <div className="p-4 glass-card">
                <div className="text-zinc-900 font-bold text-2xl mb-1">HR & Admin</div>
                <div className="text-sm text-zinc-500 uppercase tracking-wider font-medium">Current Role</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-zinc-200 overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/professional/800/800" 
                alt="Professional Workspace" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-zinc-900 rounded-2xl flex items-center justify-center text-white p-6 shadow-xl">
              <span className="text-sm font-medium text-center leading-tight">Ready to Innovate HR</span>
            </div>
          </div>
        </div>
      </Section>

      {/* Experience Section */}
      <Section title="Experience" id="experience">
        <div className="space-y-8">
          {/* Current Role */}
          <div className="glass-card p-8 md:p-12 border-l-4 border-zinc-900">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-zinc-900">HR and Admin</h3>
                <p className="text-zinc-500 font-medium">L G Balakrishnan and bros limited</p>
              </div>
              <div className="px-4 py-1 bg-zinc-900 text-white rounded-full text-sm font-semibold w-fit">
                Present
              </div>
            </div>
            <ul className="grid md:grid-cols-2 gap-4">
              {[
                "Handling Payroll operations and processing",
                "Managing day-to-day Administrative tasks",
                "Ensuring compliance with HR policies",
                "Supporting employee lifecycle management"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-zinc-600">
                  <CheckCircle2 className="text-zinc-900 mt-1 flex-shrink-0" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Previous Role */}
          <div className="glass-card p-8 md:p-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-zinc-900">HR Executive</h3>
                <p className="text-zinc-500 font-medium">Nobleserve Systems Pvt Ltd.</p>
              </div>
              <div className="px-4 py-1 bg-zinc-100 rounded-full text-sm font-semibold text-zinc-600 w-fit">
                Nov 2025 - Feb 2026
              </div>
            </div>
            <p className="text-zinc-600 mb-6 italic">HR & TA Focus: Managed HR operations and full-cycle recruiting, driving efficiency and improving quality of hire.</p>
            <ul className="grid md:grid-cols-2 gap-4">
              {[
                "Managed full-cycle recruitment processes",
                "Improved quality of hire through technical screening",
                "Drove efficiency in HR operations",
                "Handled employee engagement activities"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-zinc-600">
                  <CheckCircle2 className="text-zinc-900 mt-1 flex-shrink-0" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Internship */}
          <div className="glass-card p-8 md:p-12 opacity-80">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-zinc-900">HR Intern</h3>
                <p className="text-zinc-500 font-medium">hashone careers</p>
              </div>
              <div className="px-4 py-1 bg-zinc-100 rounded-full text-sm font-semibold text-zinc-600 w-fit">
                July - Aug 2025
              </div>
            </div>
            <ul className="grid md:grid-cols-2 gap-4">
              {[
                "Responsible for Sourcing and Screening candidates",
                "Conducting initial Screening Interviews",
                "Coordinating interviews between candidates and hiring managers",
                "Assisting with the onboarding process for new hires"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-zinc-600">
                  <CheckCircle2 className="text-zinc-900 mt-1 flex-shrink-0" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Skills Section */}
      <Section title="Skills & Expertise" id="skills">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-zinc-900 text-white rounded-lg">
                <Users size={20} />
              </div>
              <h3 className="text-xl font-bold">HR Core</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.hr.map(skill => <SkillBadge key={skill} name={skill} />)}
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-zinc-900 text-white rounded-lg">
                <Code size={20} />
              </div>
              <h3 className="text-xl font-bold">Technical</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.technical.map(skill => <SkillBadge key={skill} name={skill} />)}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-zinc-900 text-white rounded-lg">
                <Search size={20} />
              </div>
              <h3 className="text-xl font-bold">Professional</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.soft.map(skill => <SkillBadge key={skill} name={skill} />)}
            </div>
          </div>
        </div>
      </Section>

      {/* Education & Training */}
      <Section title="Education & Training" id="education">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-card p-8">
            <div className="flex items-center gap-4 mb-6">
              <GraduationCap size={32} className="text-zinc-900" />
              <h3 className="text-xl font-bold">Academic</h3>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-zinc-900">Bachelor's Degree in Computer Technology</h4>
                <p className="text-zinc-600">Hindusthan College of Arts & Science</p>
                <p className="text-sm font-semibold text-zinc-500 mt-1">64% Overall Aggregate</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-8">
            <div className="flex items-center gap-4 mb-6">
              <Award size={32} className="text-zinc-900" />
              <h3 className="text-xl font-bold">Institutional Training</h3>
            </div>
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-zinc-900">Artificial Intelligence</h4>
                  <p className="text-zinc-600 text-sm">ANP Softtech</p>
                </div>
                <span className="text-xs font-bold bg-zinc-100 px-2 py-1 rounded">30 Hrs</span>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-zinc-900">Web Designing</h4>
                  <p className="text-zinc-600 text-sm">Arima Tech</p>
                </div>
                <span className="text-xs font-bold bg-zinc-100 px-2 py-1 rounded">7 Days</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Certificates */}
      <Section title="Certifications">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-6 glass-card flex flex-col justify-between h-full"
            >
              <div>
                <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center mb-4">
                  <Award size={20} className="text-zinc-900" />
                </div>
                <h4 className="font-bold text-zinc-900 mb-2">{cert.title}</h4>
                <p className="text-sm text-zinc-500">{cert.org}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-zinc-100 flex items-center text-xs font-bold text-zinc-400 uppercase tracking-widest">
                Verified Certificate
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Contact Section */}
      <footer id="contact" className="bg-zinc-900 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 mb-24">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">Let's connect.</h2>
              <p className="text-zinc-400 text-lg mb-12 max-w-md">
                I'm currently looking for new opportunities in HR and Talent Acquisition. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              <div className="space-y-6">
                <a href="mailto:logapriyan275@gmail.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-white group-hover:text-zinc-900 transition-all">
                    <Mail size={20} />
                  </div>
                  <span className="text-lg font-medium">logapriyan275@gmail.com</span>
                </a>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <Phone size={20} />
                  </div>
                  <span className="text-lg font-medium">8189804220</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <span className="text-lg font-medium">Coimbatore, Tamil Nadu</span>
                </div>
              </div>
            </div>
            <div className="glass-card bg-white/5 border-white/10 p-8 md:p-12 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-2xl font-bold mb-8">Send a message</h3>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-zinc-400">Name</label>
                          <input 
                            required
                            type="text" 
                            value={formState.name}
                            onChange={(e) => setFormState({...formState, name: e.target.value})}
                            className="w-full bg-zinc-800 border-none rounded-xl p-4 focus:ring-2 focus:ring-white transition-all outline-none" 
                            placeholder="John Doe" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-zinc-400">Email</label>
                          <input 
                            required
                            type="email" 
                            value={formState.email}
                            onChange={(e) => setFormState({...formState, email: e.target.value})}
                            className="w-full bg-zinc-800 border-none rounded-xl p-4 focus:ring-2 focus:ring-white transition-all outline-none" 
                            placeholder="john@example.com" 
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-zinc-400">Message</label>
                        <textarea 
                          required
                          rows={4} 
                          value={formState.message}
                          onChange={(e) => setFormState({...formState, message: e.target.value})}
                          className="w-full bg-zinc-800 border-none rounded-xl p-4 focus:ring-2 focus:ring-white transition-all outline-none resize-none" 
                          placeholder="Tell me about your project..."
                        ></textarea>
                      </div>
                      <button 
                        disabled={isSubmitting}
                        className="w-full py-4 bg-white text-zinc-900 rounded-xl font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="animate-spin" size={20} />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={20} />
                            Send Message
                          </>
                        )}
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/20">
                      <CheckCircle2 size={40} className="text-white" />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                    <p className="text-zinc-400 text-lg max-w-xs">
                      Thank you for reaching out, Logapriyan. I'll get back to you as soon as possible!
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="mt-8 text-sm font-medium text-zinc-500 hover:text-white transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-500 text-sm">
            <p>© 2026 Logapriyan N. All rights reserved.</p>
            <div className="flex items-center gap-8">
              <a href="https://linkedin.com/in/logapriyan-nagamanickam-2705hr" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">Resume</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
