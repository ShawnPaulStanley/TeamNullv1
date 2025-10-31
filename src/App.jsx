import React, { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Hero from './components/Hero'
import Team from './components/Team'
import CardSelector from './components/CardSelector'
import ParticleBackground from './components/ParticleBackground'

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="relative bg-base min-h-screen">
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Cursor glow effect */}
      <motion.div
        className="fixed pointer-events-none z-50 w-96 h-96 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(0,0,0,0.3) 0%, rgba(255,0,193,0.2) 50%, transparent 70%)',
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
        animate={{
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      />

      {/* Animated background grid */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(139,212,80,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(139,212,80,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>
      
      <main className="relative z-10">
        <Hero />
        <Team />
        <CardSelector />
      </main>

      {/* Scroll progress indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-tertiary z-50"
        style={{ scaleX: scrollYProgress, transformOrigin: '0%' }}
      />
    </div>
  )
}

export default App
