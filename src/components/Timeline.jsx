import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const Timeline = () => {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const milestones = [
    {
      phase: 'Phase 01',
      title: 'Ideation',
      description: 'Brainstormed concepts, researched market gaps, and defined our unique value proposition',
      time: 'Hour 0-4',
      color: 'primary',
    },
    {
      phase: 'Phase 02',
      title: 'Design',
      description: 'Created wireframes, designed UI/UX, and established our design system and brand identity',
      time: 'Hour 4-8',
      color: 'secondary',
    },
    {
      phase: 'Phase 03',
      title: 'Development',
      description: 'Built core features, integrated APIs, and implemented AI/ML models for intelligent processing',
      time: 'Hour 8-18',
      color: 'tertiary',
    },
    {
      phase: 'Phase 04',
      title: 'Testing',
      description: 'Rigorous QA, performance optimization, and bug fixes to ensure production-ready quality',
      time: 'Hour 18-22',
      color: 'supporting',
    },
    {
      phase: 'Phase 05',
      title: 'Launch',
      description: 'Final deployment, demo preparation, and presentation polish for maximum impact',
      time: 'Hour 22-24',
      color: 'primary',
    },
  ]

  return (
    <section
      id="timeline"
      ref={containerRef}
      className="min-h-screen py-20 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-6xl md:text-8xl font-black mb-4">
            <span className="text-primary">Our </span>
            <span className="text-secondary">Journey</span>
          </h2>
          <p className="text-xl text-primary/80 font-light tracking-wide">
            24 hours of relentless innovation
          </p>
        </motion.div>

        {/* Horizontal timeline with connecting line */}
        <div className="relative mb-20">
          {/* Connection line */}
          <div className="hidden md:flex absolute top-8 left-0 right-0 items-center justify-between px-8">
            {milestones.slice(0, -1).map((_, index) => (
              <motion.div
                key={index}
                className="flex-1 h-1 bg-gradient-to-r from-tertiary to-tertiary mx-4"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.2, duration: 0.6 }}
              />
            ))}
          </div>

          {/* Timeline cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.phase}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative"
              >
                {/* Phase dot */}
                <motion.div
                  className="w-4 h-4 rounded-full bg-primary mx-auto mb-4 relative z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.2, type: 'spring', stiffness: 200 }}
                />

                {/* Card */}
                <motion.div
                  className="border-2 border-primary rounded-3xl p-6 bg-white/95 backdrop-blur-sm h-full"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-xs font-bold text-tertiary mb-2 uppercase tracking-wider">
                    {milestone.phase}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-primary">
                    {milestone.title}
                  </h3>
                  <p className="text-primary/70 text-sm leading-relaxed mb-4">
                    {milestone.description}
                  </p>
                  <div className="text-xs text-tertiary font-semibold uppercase tracking-wider">
                    {milestone.time}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Timeline
