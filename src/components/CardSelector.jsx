import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CardSelector = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const projects = [
    {
      name: 'Klean',
      description: 'IoT-integrated waste management system with ESP32 sensors for real-time monitoring and dynamic route optimization.',
      gradient: 'from-primary via-supporting to-tertiary'
    },
    {
      name: 'NullAccess',
      description: 'Assistive-tech frontend enabling users with limited mobility to interact with UIs using head movement, dwell clicks, and blinks.',
      gradient: 'from-secondary via-tertiary to-primary'
    },
    {
      name: 'Grid Aid',
      description: 'Full-stack ticketing system built with Next.js and TypeScript, offering quick deployment and extensible ticket management.',
      gradient: 'from-tertiary via-primary to-supporting'
    },
  ]

  const cardsPerView = 3
  const totalGroups = Math.ceil(projects.length / cardsPerView)

  const currentCards = projects.slice(
    currentIndex * cardsPerView,
    currentIndex * cardsPerView + cardsPerView
  )

  const nextCards = () => {
    setCurrentIndex((prev) => (prev + 1) % totalGroups)
  }

  const prevCards = () => {
    setCurrentIndex((prev) => (prev - 1 + totalGroups) % totalGroups)
  }

  const getTilt = (index) => {
    if (index === 0) return -8 // Left card tilts left
    if (index === 1) return 0  // Middle card straight
    return 8                    // Right card tilts right
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center py-20 px-6 bg-base">
      <div className="max-w-7xl w-full">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-6xl md:text-8xl font-black">
            <span className="text-primary">Our </span>
            <span className="text-secondary">Projects</span>
          </h2>
        </motion.div>

        {/* Cards Container */}
        <div className="relative perspective-1000">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-12 px-4"
            >
              {currentCards.map((project, index) => (
                <motion.div
                  key={project.name}
                  initial={{ opacity: 0, y: 50, rotate: getTilt(index) }}
                  animate={{ opacity: 1, y: 0, rotate: getTilt(index) }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  whileHover={{ scale: 1.02, rotate: 0, zIndex: 20 }}
                  className="relative aspect-[3/4] rounded-3xl overflow-hidden border-4 shadow-2xl cursor-pointer bg-base/95 backdrop-blur-sm"
                  style={{ 
                    borderImage: `linear-gradient(135deg, var(--tw-gradient-stops)) 1`,
                    borderImageSlice: 1
                  }}
                >
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10`} />
                  
                  {/* Content */}
                  <div className="relative h-full flex flex-col items-center justify-center p-8 text-center z-10">
                    <motion.h3 
                      className="text-5xl md:text-6xl font-black text-white mb-6 drop-shadow-lg"
                      whileHover={{ scale: 1.05 }}
                    >
                      {project.name}
                    </motion.h3>
                    <p className="text-white/90 text-lg font-medium tracking-wide">
                      {project.description}
                    </p>
                  </div>

                  {/* Border glow on hover */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 transition-opacity rounded-3xl pointer-events-none`}
                    whileHover={{ opacity: 0.3 }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center gap-6">
            <motion.button
              onClick={prevCards}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-16 h-16 rounded-full bg-primary text-base font-black text-4xl flex items-center justify-center shadow-xl hover:bg-primary/80 transition-colors"
            >
              ←
            </motion.button>

            {/* Page Indicator */}
            <div className="flex gap-3">
              {Array.from({ length: totalGroups }).map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-3 rounded-full transition-all ${
                    currentIndex === index
                      ? 'bg-secondary w-12'
                      : 'bg-primary/30 w-3 hover:bg-primary/50'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>

            <motion.button
              onClick={nextCards}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-16 h-16 rounded-full bg-primary text-base font-black text-4xl flex items-center justify-center shadow-xl hover:bg-primary/80 transition-colors"
            >
              →
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CardSelector
