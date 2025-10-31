import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Robot, Lightning, TrendUp } from 'phosphor-react'

const Project = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  const features = [
    {
      title: 'AI-Powered',
      description: 'Leveraging cutting-edge machine learning algorithms to solve complex problems',
      icon: Robot,
    },
    {
      title: 'Real-Time',
      description: 'Lightning-fast processing with sub-second response times',
      icon: Lightning,
    },
    {
      title: 'Scalable',
      description: 'Built to handle millions of requests with cloud-native architecture',
      icon: TrendUp,
    },
  ]

  return (
    <section
      id="project"
      ref={containerRef}
      className="min-h-screen flex items-center justify-center py-20 px-6 relative overflow-hidden"
    >
      {/* Parallax background elements */}
      <motion.div
        style={{ y }}
        className="absolute top-1/4 right-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-100, 100]) }}
        className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
      />

      <motion.div style={{ opacity }} className="max-w-6xl w-full">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-8xl font-black mb-6">
            <span className="text-primary">Our </span>
            <span className="text-secondary">Vision</span>
          </h2>
          <motion.p
            className="text-2xl text-primary/80 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            Building the future of technology, one innovation at a time. 
            Our hackathon project pushes boundaries and redefines what's possible.
          </motion.p>
        </motion.div>

        {/* Main project card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative mb-16"
        >
          <div className="gradient-border rounded-3xl overflow-hidden">
            <div className="bg-white/90 p-12">
              <motion.h3
                className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent"
                whileHover={{ scale: 1.02 }}
              >
                Project QuantumLeap
              </motion.h3>
              <motion.p
                className="text-xl text-primary/80 leading-relaxed mb-8"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                A revolutionary platform that combines artificial intelligence with quantum computing 
                principles to deliver unprecedented computational power. Our solution tackles real-world 
                challenges in data processing, optimization, and predictive analytics.
              </motion.p>

              {/* Tech stack tags */}
              <div className="flex flex-wrap gap-3 mb-8">
                {['React', 'Node.js', 'TensorFlow', 'Docker', 'AWS', 'GraphQL'].map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="px-4 py-2 bg-supporting/30 rounded-full text-sm font-semibold text-primary border border-primary/30"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="relative group"
            >
              <div className="gradient-border rounded-2xl p-8 bg-white/90 backdrop-blur-sm h-full">
                <motion.div
                  className="mb-4"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon size={64} weight="duotone" className="text-secondary" />
                </motion.div>
                <h4 className="text-2xl font-bold mb-3 text-primary transition-colors">
                  {feature.title}
                </h4>
                <p className="text-primary/70 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover glow */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-secondary/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity -z-10"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center mt-16"
        >
          <motion.button
            className="px-10 py-5 bg-gradient-to-r from-secondary via-tertiary to-primary rounded-full font-bold text-xl hover:shadow-2xl hover:box-glow-secondary transition-all"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            View Full Documentation
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Project
