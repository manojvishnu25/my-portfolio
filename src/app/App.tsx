import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  Code,
  Award,
  Briefcase,
  BookOpen,
  Trophy,
  Users,
  Download,
  FileText,
  Menu,
  X
} from 'lucide-react';

export default function App() {
  const [repos, setRepos] = useState([]);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetch('https://api.github.com/users/manojvishnu25/repos')
      .then(res => res.json())
      .then(data => setRepos(data.slice(0, 6)))
      .catch(err => console.error(err));
  }, []);

  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'];

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section.toLowerCase());
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const skills = {
    'Programming Languages': ['Python', 'Java', 'R'],
    'AI/ML & Data Science': ['Machine Learning', 'Data Analysis', 'Deep Learning', 'TensorFlow', 'PyTorch'],
    'Web Development': ['React', 'HTML/CSS', 'JavaScript', 'Tailwind CSS'],
    'Tools & Technologies': ['Git', 'VS Code', 'Jupyter', 'SQL']
  };

  const projects = [
    {
      title: 'AI Lab Booking System',
      description: 'Intelligent system for managing and booking AI lab resources with automated scheduling and conflict resolution.',
      tech: ['Python', 'Machine Learning', 'Flask', 'SQLite'],
      github: 'https://github.com/manojvishnu25'
    },
    {
      title: 'Smart Resource Allocation (SVAS 2.0)',
      description: 'Advanced resource allocation system using AI algorithms to optimize distribution and utilization.',
      tech: ['Python', 'AI', 'Data Analytics', 'React'],
      github: 'https://github.com/manojvishnu25'
    },
    {
      title: 'Gesture Controlled Robot',
      description: 'Robot controlled by hand gestures using computer vision and machine learning for real-time gesture recognition.',
      tech: ['Python', 'OpenCV', 'Arduino', 'ML'],
      github: 'https://github.com/manojvishnu25'
    },
    {
      title: 'Emotion Music Recommender',
      description: 'AI-powered music recommendation system that detects user emotions and suggests music accordingly.',
      tech: ['Python', 'TensorFlow', 'Computer Vision', 'Spotify API'],
      github: 'https://github.com/manojvishnu25'
    }
  ];

  const internships = [
    {
      company: 'Blackstone Informatics',
      role: 'AI/ML Intern',
      description: 'Worked on machine learning models and data analysis projects.'
    },
    {
      company: 'App Innovation Technologies',
      role: 'Development Intern',
      description: 'Developed web applications and implemented AI solutions.'
    }
  ];

  const achievements = [
    '🥇 1st Prize – Project Expo',
    '🥈 NOVA 2nd Prize',
    '🥉 NOVA 3rd Prize',
    '🏑 State-level Hockey Player',
    '🏃 Multiple Sports Relay Winner'
  ];

  const certifications = [
    'Google GDG Gen AI',
    'Deloitte Data Analytics',
    'NPTEL Artificial Intelligence'
  ];

  const activities = [
    'GDG Member',
    'IDEA Lab Ambassador',
    'AI Robowar Participant',
    'Paper Presentation'
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Sticky Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full bg-[#0a0a0a]/90 backdrop-blur-md border-b border-cyan-500/20 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="font-bold text-xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
            >
              MVR
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <motion.button
                  key={item}
                  whileHover={{ scale: 1.1, color: '#06b6d4' }}
                  onClick={() => scrollToSection(item)}
                  className="text-gray-300 hover:text-cyan-400 transition-colors"
                >
                  {item}
                </motion.button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-cyan-400"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden pb-4"
            >
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left py-2 text-gray-300 hover:text-cyan-400"
                >
                  {item}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 to-transparent"></div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10 px-4"
        >
          <motion.h1
            className="text-5xl sm:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
            animate={{
              textShadow: [
                '0 0 20px rgba(6, 182, 212, 0.5)',
                '0 0 40px rgba(6, 182, 212, 0.3)',
                '0 0 20px rgba(6, 182, 212, 0.5)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Manoj Vishnu R
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl sm:text-2xl text-gray-300 mb-4"
          >
            AI & Data Science Student | ML Developer
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-cyan-400 mb-8 italic"
          >
            "Building intelligent systems that solve real-world problems"
          </motion.p>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(6, 182, 212, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('Projects')}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold shadow-lg shadow-cyan-500/50"
            >
              View Projects
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(6, 182, 212, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              href="https://drive.google.com/file/d/1AcfwrfWFkUXQu_x_GOEVF0_sn1fgcPl6/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-semibold shadow-lg shadow-purple-500/50 flex items-center gap-2"
            >
              <FileText size={20} />
              View Resume
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(6, 182, 212, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              href="https://drive.google.com/file/d/1AcfwrfWFkUXQu_x_GOEVF0_sn1fgcPl6/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="px-8 py-3 border-2 border-cyan-500 rounded-lg font-semibold hover:bg-cyan-500/10 flex items-center gap-2"
            >
              <Download size={20} />
              Download Resume
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('Contact')}
              className="px-8 py-3 border-2 border-cyan-500 rounded-lg font-semibold hover:bg-cyan-500/10"
            >
              Contact Me
            </motion.button>
          </div>

          <div className="flex justify-center gap-6 mt-8">
            <motion.a
              whileHover={{ scale: 1.2, color: '#06b6d4' }}
              href="https://github.com/manojvishnu25"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400"
            >
              <Github size={32} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, color: '#06b6d4' }}
              href="https://www.linkedin.com/in/manoj-vishnu-r-ab2704351/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400"
            >
              <Linkedin size={32} />
            </motion.a>
          </div>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            About Me
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 p-8 rounded-xl border border-cyan-500/20 shadow-lg shadow-cyan-500/10"
          >
            <p className="text-lg text-gray-300 leading-relaxed mb-4">
              I'm a passionate B.Tech student specializing in Artificial Intelligence & Data Science, dedicated to solving real-world problems through innovative AI solutions.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-4">
              My focus is on creating simple yet impactful AI systems that make a difference. I believe in the power of machine learning and data-driven decision-making to transform industries and improve lives.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              With a strong foundation in programming, machine learning, and web development, I'm constantly exploring new technologies and pushing the boundaries of what's possible with AI.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-gradient-to-b from-cyan-950/10 to-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Skills
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 p-6 rounded-xl border border-cyan-500/20 shadow-lg shadow-cyan-500/10"
              >
                <h3 className="text-xl font-semibold text-cyan-400 mb-4 flex items-center gap-2">
                  <Code size={24} />
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map(skill => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.1, backgroundColor: 'rgba(6, 182, 212, 0.2)' }}
                      className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-sm text-gray-300"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Projects
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(6, 182, 212, 0.3)' }}
                className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 p-6 rounded-xl border border-cyan-500/20"
              >
                <h3 className="text-xl font-semibold text-cyan-400 mb-3">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map(tech => (
                    <span key={tech} className="px-2 py-1 bg-blue-500/20 border border-blue-500/30 rounded text-xs text-blue-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <motion.a
                  whileHover={{ color: '#06b6d4' }}
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400"
                >
                  <Github size={20} />
                  View on GitHub
                  <ExternalLink size={16} />
                </motion.a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GitHub Repos */}
      <section className="py-20 px-4 bg-gradient-to-b from-cyan-950/10 to-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Latest GitHub Repositories
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {repos.map((repo: any, idx) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(6, 182, 212, 0.4)' }}
                className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 p-6 rounded-xl border border-cyan-500/20 block"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-cyan-400">{repo.name}</h3>
                  <ExternalLink size={16} className="text-gray-400" />
                </div>
                <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                  {repo.description || 'No description available'}
                </p>
                {repo.language && (
                  <span className="inline-block px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full text-xs text-blue-300">
                    {repo.language}
                  </span>
                )}
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Experience
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {internships.map((internship, idx) => (
              <motion.div
                key={internship.company}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 p-6 rounded-xl border border-cyan-500/20"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Briefcase className="text-cyan-400" size={24} />
                  <h3 className="text-xl font-semibold text-cyan-400">{internship.company}</h3>
                </div>
                <p className="text-lg text-gray-300 mb-2">{internship.role}</p>
                <p className="text-gray-400">{internship.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-8 text-center text-cyan-400"
          >
            Achievements
          </motion.h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(6, 182, 212, 0.1)' }}
                className="bg-gradient-to-br from-gray-900/60 to-gray-800/40 p-4 rounded-xl border border-cyan-500/20 text-center"
              >
                <Trophy className="text-yellow-400 mx-auto mb-2" size={24} />
                <p className="text-gray-300">{achievement}</p>
              </motion.div>
            ))}
          </div>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-8 text-center text-cyan-400"
          >
            Certifications
          </motion.h3>

          <div className="grid md:grid-cols-3 gap-4 mb-12">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-gray-900/60 to-gray-800/40 p-4 rounded-xl border border-cyan-500/20 text-center"
              >
                <Award className="text-green-400 mx-auto mb-2" size={24} />
                <p className="text-gray-300">{cert}</p>
              </motion.div>
            ))}
          </div>

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-8 text-center text-cyan-400"
          >
            Activities
          </motion.h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {activities.map((activity, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-gray-900/60 to-gray-800/40 p-4 rounded-xl border border-cyan-500/20 text-center"
              >
                <Users className="text-purple-400 mx-auto mb-2" size={24} />
                <p className="text-gray-300">{activity}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-b from-cyan-950/10 to-transparent">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Get In Touch
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 p-8 rounded-xl border border-cyan-500/20 shadow-lg shadow-cyan-500/10"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <motion.a
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(6, 182, 212, 0.1)' }}
                href="mailto:manojvishnu1674@gmail.com"
                className="flex items-center gap-4 p-4 rounded-lg border border-cyan-500/30 hover:border-cyan-500/60 transition-all"
              >
                <Mail className="text-cyan-400" size={32} />
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="text-gray-200">manojvishnu1674@gmail.com</p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(6, 182, 212, 0.1)' }}
                href="tel:+917904634802"
                className="flex items-center gap-4 p-4 rounded-lg border border-cyan-500/30 hover:border-cyan-500/60 transition-all"
              >
                <Phone className="text-cyan-400" size={32} />
                <div>
                  <p className="text-sm text-gray-400">Phone</p>
                  <p className="text-gray-200">+91 7904634802</p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(6, 182, 212, 0.1)' }}
                href="https://github.com/manojvishnu25"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg border border-cyan-500/30 hover:border-cyan-500/60 transition-all"
              >
                <Github className="text-cyan-400" size={32} />
                <div>
                  <p className="text-sm text-gray-400">GitHub</p>
                  <p className="text-gray-200">manojvishnu25</p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(6, 182, 212, 0.1)' }}
                href="https://www.linkedin.com/in/manoj-vishnu-r-ab2704351/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg border border-cyan-500/30 hover:border-cyan-500/60 transition-all"
              >
                <Linkedin className="text-cyan-400" size={32} />
                <div>
                  <p className="text-sm text-gray-400">LinkedIn</p>
                  <p className="text-gray-200">Manoj Vishnu R</p>
                </div>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-cyan-500/20">
        <div className="max-w-6xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400 text-lg"
          >
            Code. Innovate. Impact.
          </motion.p>
          <p className="text-gray-500 text-sm mt-2">
            © 2026 Manoj Vishnu R. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}