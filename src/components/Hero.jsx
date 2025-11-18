import React, { useState, useEffect } from 'react'
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion'

const Hero = () => {
  const title = "TEAM NULL"
  const subtitle = "Innovating Beyond Limits"
  
  const [isHovering, setIsHovering] = useState(false)
  const [imageTrail, setImageTrail] = useState([])
  const [imageIndex, setImageIndex] = useState(0)
  const lastPositionRef = React.useRef({ x: 0, y: 0 })
  
  // Dynamically load all images from public/pics folder
  const teamImages = [
    '/pics/WhatsApp Image 2025-08-10 at 12.20.35_e53c0a37.jpg',
    '/pics/WhatsApp Image 2025-08-12 at 18.53.25_eb2549ce.jpg',
    '/pics/WhatsApp Image 2025-09-06 at 13.10.06_4b3c1c9d.jpg',
    '/pics/WhatsApp Image 2025-09-30 at 15.26.49_c7c15adf.jpg',
    '/pics/WhatsApp Image 2025-10-03 at 14.48.32_0446f7f6.jpg',
    '/pics/WhatsApp Image 2025-10-08 at 14.49.03_77035194.jpg',
    '/pics/WhatsApp Image 2025-10-08 at 17.38.21_96c9c119.jpg',
    '/pics/WhatsApp Image 2025-10-09 at 13.44.53_b0db9f18.jpg',
    '/pics/WhatsApp Image 2025-10-09 at 13.44.58_9a1956fb.jpg',
    '/pics/WhatsApp Image 2025-10-09 at 21.25.49_a15781f6.jpg',
    '/pics/WhatsApp Image 2025-10-23 at 14.43.29_52950a22.jpg',
    '/pics/WhatsApp Image 2025-10-27 at 22.18.59_4a9d02e9.jpg',
    '/pics/WhatsApp Image 2025-10-29 at 11.18.52_87b063bb.jpg',
    '/pics/WhatsApp Image 2025-10-29 at 11.19.06_2b365d55.jpg',
    '/pics/WhatsApp Image 2025-10-30 at 15.42.06_cf88328e.jpg',
    '/pics/WhatsApp Image 2025-11-05 at 21.47.18_69fb2271.jpg',
    '/pics/WhatsApp Image 2025-11-05 at 21.47.19_612decda.jpg',
    '/pics/WhatsApp Image 2025-11-14 at 23.32.33_ad22339b.jpg',
  ]

  useEffect(() => {
    const distanceThreshold = 150 // Distance in pixels before spawning new image
    
    const handleMouseMove = (e) => {
      if (!isHovering) return
      
      // Calculate distance from last position
      const deltaX = e.clientX - lastPositionRef.current.x
      const deltaY = e.clientY - lastPositionRef.current.y
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
      
      if (distance < distanceThreshold) return
      
      // Update last position
      lastPositionRef.current = { x: e.clientX, y: e.clientY }
      
      const id = Date.now() + Math.random()
      
      setImageTrail(prev => [...prev, {
        id,
        x: e.clientX,
        y: e.clientY,
        image: teamImages[imageIndex % teamImages.length]
      }])
      
      setImageIndex(prev => prev + 1)
      
      // Remove the image after 1 second
      setTimeout(() => {
        setImageTrail(prev => prev.filter(item => item.id !== id))
      }, 1000)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [isHovering, teamImages, imageIndex])

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.8,
        ease: [0.6, 0.05, 0.01, 0.9],
      },
    }),
  }

  const glowVariants = {
    animate: {
      textShadow: [
        '0 0 20px rgba(174,255,0,0.8), 0 0 40px rgba(174,255,0,0.5)',
        '0 0 30px rgba(255,0,193,0.8), 0 0 60px rgba(255,0,193,0.5)',
        '0 0 20px rgba(0,240,192,0.8), 0 0 40px rgba(0,240,192,0.5)',
        '0 0 20px rgba(174,255,0,0.8), 0 0 40px rgba(174,255,0,0.5)',
      ],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Image trail effect - desktop only */}
      <AnimatePresence>
        {imageTrail.map((item) => (
          <motion.div
            key={item.id}
            className="fixed pointer-events-none z-50 hidden lg:block"
            style={{
              left: item.x - 150,
              top: item.y - 150,
            }}
            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
            animate={{ 
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            exit={{ 
              opacity: 0,
              scale: 0.8,
            }}
            transition={{ 
              duration: 0.3,
              ease: 'easeOut'
            }}
          >
            <div className="relative w-72 rounded-2xl overflow-hidden shadow-2xl">
              {/* Image container */}
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={item.image}
                  alt="Team moment"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Animated background orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.2, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute top-1/2 right-1/3 w-72 h-72 bg-tertiary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative z-10 text-center px-6">
        {/* GIF loop replacing TEAM NULL text */}
        <div className="mb-6 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative"
          >
            <img
              src="/teamnull-unscreen.gif"
              alt="TEAM NULL"
              className="w-full max-w-4xl rounded-2xl"
            />
          </motion.div>
        </div>
      </div>

      {/* Down Arrow */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        initial={{ y: 0, opacity: 0.7 }}
        animate={{ y: [0, 16, 0], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 16L20 28L30 16" stroke="#AEFF00" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </section>
  )
}

export default Hero
