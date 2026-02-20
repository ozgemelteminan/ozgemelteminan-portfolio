import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "AI-based Music Composition",
      description: "An intelligent system that composes original music using deep learning algorithms and neural networks.",
      tech: ["Python", "TensorFlow", "LSTM", "Music Theory"],
      github: "#",
      demo: "#",
      gradient: "from-pink-500 to-purple-600"
    },
    {
      title: "NLP Greek-TR Translation Model",
      description: "A natural language processing model for translating between Greek and Turkish languages using transformer architecture.",
      tech: ["Python", "Transformers", "PyTorch", "NLP"],
      github: "#",
      demo: "#",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Computer Vision Segmentation",
      description: "Advanced image segmentation project using deep learning for medical image analysis and object detection.",
      tech: ["Python", "OpenCV", "PyTorch", "CNN"],
      github: "#",
      demo: "#",
      gradient: "from-green-500 to-teal-500"
    },
    {
      title: "Smart Campus System",
      description: "A comprehensive IoT solution for campus management with real-time monitoring and automation features.",
      tech: ["React", "Node.js", "IoT", "MongoDB"],
      github: "#",
      demo: "#",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Blockchain Voting System",
      description: "Secure and transparent voting system built on blockchain technology ensuring data integrity and anonymity.",
      tech: ["Solidity", "Web3.js", "React", "Ethereum"],
      github: "#",
      demo: "#",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      title: "AI Chatbot Assistant",
      description: "Intelligent conversational AI assistant with natural language understanding and contextual responses.",
      tech: ["Python", "DialogFlow", "Flask", "NLP"],
      github: "#",
      demo: "#",
      gradient: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Featured Projects
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A showcase of my technical projects spanning AI, web development, and innovative solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass rounded-xl overflow-hidden group cursor-pointer"
            >
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <motion.a
                    href={project.github}
                    whileHover={{ scale: 1.1 }}
                    className="p-2 glass rounded-full text-white hover:text-violet-300 transition-colors"
                  >
                    <Github size={16} />
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    whileHover={{ scale: 1.1 }}
                    className="p-2 glass rounded-full text-white hover:text-violet-300 transition-colors"
                  >
                    <ExternalLink size={16} />
                  </motion.a>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-violet-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/70 mb-4 leading-relaxed text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/80 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/ozgemeltem"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={20} />
            View More on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
