import React, { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const Team = () => {
  const [hoveredMember, setHoveredMember] = useState(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const sectionRef = useRef(null)
  
  // Scroll-based animations
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })
  
  // Title animations
  const titleScale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.5, 1.2, 1, 0.8])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0.3])
  
  // Cards container animations
  const cardsScale = useTransform(scrollYProgress, [0.1, 0.4, 0.95], [0.7, 1, 0.98])
  const cardsOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.95, 1], [0, 1, 1, 0.8])

  const teams = {
    Klean: [
      { 
        name: 'Pooja', 
        role: 'CEO', 
        gradient: 'from-secondary to-supporting',
        image: '/members/pooja.jpg',
        quote: 'Turning data into insights.'
      },
      { 
        name: 'Namrata', 
        role: 'COO', 
        gradient: 'from-tertiary to-primary',
        image: '/members/namrata.jpg',
        quote: 'Design is where art meets function.'
      },
      { 
        name: 'Shawn', 
        role: 'CTO', 
        gradient: 'from-primary to-supporting',
        image: '/members/shawn.jpg',
        quote: 'Code is poetry written in logic.'
      },
    ],
    NullAccess: [
      { 
        name: 'Jennifer', 
        role: 'CEO', 
        gradient: 'from-primary to-tertiary',
        image: '/members/jennifer.jpeg',
        quote: 'Crafting experiences pixel by pixel.'
      },
      { 
        name: 'Rose', 
        role: 'COO', 
        gradient: 'from-supporting to-secondary',
        image: '/members/rose.jpg',
        quote: 'Automating the impossible.'
      },
      { 
        name: 'Armaan', 
        role: 'CTO', 
        gradient: 'from-secondary to-tertiary',
        image: '/members/armaan.jpeg',
        quote: 'Building the backbone of innovation.'
      },
    ]
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateY: -30 },
    visible: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.05, 0.01, 0.9],
      },
    },
  }

  return (
    <section ref={sectionRef} id="team" className="relative min-h-screen flex items-center justify-center py-20 px-6">
      {/* Hover Image Preview - Follows Cursor */}
      {hoveredMember && (
        <div 
          className="fixed pointer-events-none"
          style={{ 
            zIndex: 10000,
            left: mousePosition.x + 20,
            top: mousePosition.y + 20
          }}
        >
          <div className={`w-64 h-64 rounded-2xl overflow-hidden border-4 border-black shadow-2xl bg-gradient-to-br ${hoveredMember.gradient}`}>
            <img
              src={hoveredMember.image}
              alt={hoveredMember.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      <div className="max-w-7xl w-full">
        <motion.div
          style={{ 
            scale: titleScale,
            opacity: titleOpacity
          }}
          className="mb-16"
        >
          <h2 className="text-6xl md:text-8xl font-black mb-4">
            <span className="text-primary">Meet The </span>
            <span className="text-secondary">Teams</span>
          </h2>
          <p className="text-xl text-tertiary font-light tracking-wide">
            Two teams, infinite possibilities
          </p>
        </motion.div>

        {/* Team Klean */}
        <motion.div
          style={{ 
            scale: cardsScale,
            opacity: cardsOpacity
          }}
          className="mb-16"
        >
          <motion.h3 
            className="text-4xl md:text-5xl font-bold text-tertiary mb-8 text-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
          >
            Klean
          </motion.h3>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          >
            {teams.Klean.map((member, index) => (
              <motion.div
                key={member.name}
                variants={cardVariants}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="relative group cursor-pointer perspective-1000"
                onMouseEnter={() => setHoveredMember(member)}
                onMouseLeave={() => setHoveredMember(null)}
                onMouseMove={(e) => {
                  setMousePosition({ x: e.clientX, y: e.clientY })
                }}
              >
                <div className="relative h-80 rounded-2xl overflow-hidden gradient-border">
                  {/* Background gradient */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-20`}
                    whileHover={{ opacity: 0.4 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Content */}
                  <div className="relative h-full flex flex-col items-center justify-center p-8 bg-base/95 backdrop-blur-sm">
                    {/* Avatar circle */}
                    <motion.div
                      className={`w-32 h-32 rounded-full bg-gradient-to-br ${member.gradient} mb-6 flex items-center justify-center text-5xl font-black text-base`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      {member.name[0]}
                    </motion.div>

                    {/* Name */}
                    <motion.h3
                      className="text-3xl font-bold text-primary mb-2 transition-all"
                      whileHover={{ scale: 1.1 }}
                    >
                      {member.name}
                    </motion.h3>

                    {/* Role */}
                    <p className="text-tertiary text-sm tracking-wider uppercase font-medium">
                      {member.role}
                    </p>

                    {/* Hover effect overlay */}
                    <motion.div
                      className="absolute inset-0 border-2 border-secondary rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                      initial={false}
                    />
                  </div>
                </div>

                {/* Glow effect on hover */}
                <motion.div
                  className={`absolute -inset-0.5 bg-gradient-to-r ${member.gradient} rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity -z-10`}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Team NullAccess */}
        <motion.div
          style={{ 
            scale: cardsScale,
            opacity: cardsOpacity
          }}
          className="mb-16"
        >
          <motion.h3 
            className="text-4xl md:text-5xl font-bold text-secondary mb-8 text-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
          >
            NullAccess
          </motion.h3>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {teams.NullAccess.map((member, index) => (
              <motion.div
                key={member.name}
                variants={cardVariants}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                className="relative group cursor-pointer perspective-1000"
                onMouseEnter={() => setHoveredMember(member)}
                onMouseLeave={() => setHoveredMember(null)}
                onMouseMove={(e) => {
                  setMousePosition({ x: e.clientX, y: e.clientY })
                }}
              >
                <div className="relative h-80 rounded-2xl overflow-hidden gradient-border">
                  {/* Background gradient */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-20`}
                    whileHover={{ opacity: 0.4 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Content */}
                  <div className="relative h-full flex flex-col items-center justify-center p-8 bg-base/95 backdrop-blur-sm">
                    {/* Avatar circle */}
                    <motion.div
                      className={`w-32 h-32 rounded-full bg-gradient-to-br ${member.gradient} mb-6 flex items-center justify-center text-5xl font-black text-base`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      {member.name[0]}
                    </motion.div>

                    {/* Name */}
                    <motion.h3
                      className="text-3xl font-bold text-primary mb-2 transition-all"
                      whileHover={{ scale: 1.1 }}
                    >
                      {member.name}
                    </motion.h3>

                    {/* Role */}
                    <p className="text-tertiary text-sm tracking-wider uppercase font-medium">
                      {member.role}
                    </p>

                    {/* Hover effect overlay */}
                    <motion.div
                      className="absolute inset-0 border-2 border-secondary rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                      initial={false}
                    />
                  </div>
                </div>

                {/* Glow effect on hover */}
                <motion.div
                  className={`absolute -inset-0.5 bg-gradient-to-r ${member.gradient} rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity -z-10`}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Team stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="grid grid-cols-3 gap-8 mt-20 text-center"
        >
          {[
            { number: '6', label: 'Team Members' },
            { number: '∞', label: 'Ideas Generated' },
            { number: '24', label: 'Hours of Grind' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.1 }}
              className="p-6"
            >
              <motion.h4
                className="text-6xl font-black text-secondary mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + index * 0.1, type: 'spring', stiffness: 200 }}
              >
                {stat.number}
              </motion.h4>
              <p className="text-tertiary uppercase tracking-widest text-sm font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Team
