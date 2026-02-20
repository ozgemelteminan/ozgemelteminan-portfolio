import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Users, Award, Code } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI Enthusiast",
      description: "Passionate about machine learning and artificial intelligence"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "IBM Ambassador",
      description: "Representing IBM and sharing technology insights"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Student Representative",
      description: "Leading and representing student interests"
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Full-Stack Developer",
      description: "Building modern web applications and systems"
    }
  ];

  const techStack = [
    "React", "Python", "Java", "PyTorch", "TensorFlow", 
    "Node.js", "JavaScript", "C++", "SQL", "Git"
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            About Me
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Passionate Computer Engineering student with a focus on AI and software development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="glass rounded-2xl p-8 h-full">
              <h3 className="text-2xl font-semibold text-white mb-6">My Journey</h3>
              <p className="text-white/80 mb-6 leading-relaxed">
                I'm a Computer Engineering student passionate about creating innovative solutions 
                through artificial intelligence and software development. My journey in technology 
                has been driven by curiosity and the desire to build systems that make a difference.
              </p>
              <p className="text-white/80 mb-6 leading-relaxed">
                As an IBM Ambassador, I've had the opportunity to explore cutting-edge technologies 
                and share knowledge with fellow students. My role as a student representative has 
                helped me develop leadership skills while advocating for student needs and interests.
              </p>
              <p className="text-white/80 leading-relaxed">
                I'm particularly interested in machine learning, natural language processing, 
                and computer vision, constantly working on projects that challenge my skills 
                and expand my understanding of these fascinating fields.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="glass rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/10"
              >
                <div className="flex items-start gap-4">
                  <div className="text-violet-400 mt-1">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-2">
                      {item.title}
                    </h4>
                    <p className="text-white/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">
            Tech Stack
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="glass px-4 py-2 rounded-full text-white/80 font-medium cursor-pointer hover:text-white hover:border-violet-500/50 transition-all duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
