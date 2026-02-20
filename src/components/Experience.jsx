import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Award, Users, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "IBM Ambassador",
      organization: "IBM",
      period: "2023 - Present",
      type: "Leadership Role",
      icon: <Award className="w-6 h-6" />,
      description: [
        "Representing IBM brand and technologies to university community",
        "Organizing tech talks and workshops on AI and cloud computing",
        "Mentoring students on IBM technologies and career development",
        "Building bridges between academia and industry professionals"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Student Representative",
      organization: "Computer Engineering Department",
      period: "2022 - Present",
      type: "Leadership Role",
      icon: <Users className="w-6 h-6" />,
      description: [
        "Advocating for student needs and academic improvements",
        "Facilitating communication between students and faculty",
        "Leading initiatives for curriculum development and student welfare",
        "Organizing academic and social events for department community"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Research Assistant",
      organization: "AI Research Lab",
      period: "2023 - Present",
      type: "Research",
      icon: <Briefcase className="w-6 h-6" />,
      description: [
        "Contributing to machine learning research projects",
        "Developing and testing AI models for various applications",
        "Collaborating with faculty and graduate students on publications",
        "Presenting research findings at academic conferences"
      ],
      color: "from-green-500 to-teal-500"
    },
    {
      title: "Software Development Intern",
      organization: "Tech Startup",
      period: "Summer 2023",
      type: "Internship",
      icon: <Briefcase className="w-6 h-6" />,
      description: [
        "Developed full-stack web applications using modern technologies",
        "Collaborated with cross-functional teams on product development",
        "Implemented responsive designs and optimized user experiences",
        "Participated in agile development processes and code reviews"
      ],
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Experience
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            My professional journey and leadership experiences in technology and academia
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline line */}
              {index < experiences.length - 1 && (
                <div className="absolute left-6 top-16 w-px h-full bg-gradient-to-b from-violet-500/50 to-transparent hidden md:block" />
              )}

              <div className="flex flex-col md:flex-row gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`w-12 h-12 rounded-full bg-gradient-to-r ${exp.color} flex items-center justify-center text-white shadow-lg`}
                  >
                    {exp.icon}
                  </motion.div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    className="glass rounded-xl p-6"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-1">
                          {exp.title}
                        </h3>
                        <p className="text-violet-300 font-medium">
                          {exp.organization}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 mt-2 md:mt-0">
                        <Calendar className="w-4 h-4 text-white/60" />
                        <span className="text-white/60 text-sm">
                          {exp.period}
                        </span>
                        <span className="px-2 py-1 bg-violet-500/20 rounded-full text-xs text-violet-300 font-medium">
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {exp.description.map((item, itemIndex) => (
                        <motion.li
                          key={itemIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: 0.1 * itemIndex }}
                          viewport={{ once: true }}
                          className="text-white/70 flex items-start gap-2"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 flex-shrink-0" />
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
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
          className="mt-16 text-center"
        >
          <div className="glass rounded-xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Looking Forward
            </h3>
            <p className="text-white/70 leading-relaxed">
              I'm actively seeking opportunities to expand my experience in AI research, 
              software engineering, and technology leadership. My goal is to contribute 
              to innovative projects that leverage artificial intelligence to solve 
              real-world problems and make a positive impact on society.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
