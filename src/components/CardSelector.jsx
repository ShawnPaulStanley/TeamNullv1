import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styled from 'styled-components'
import { Trash, Eye, Ticket, ChatCircle, Cloud, ArrowLeft, ArrowRight } from 'phosphor-react'

const CardSelector = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const projects = [
    {
      name: 'Klean',
      description: 'IoT-integrated waste management system with ESP32 sensors for real-time monitoring and dynamic route optimization.',
      icon: Trash,
      github: 'https://github.com/ShawnPaulStanley/KleanV3'
    },
    {
      name: 'NullAccess',
      description: 'Assistive-tech frontend enabling users with limited mobility to interact with UIs using head movement, dwell clicks, and blinks.',
      icon: Eye,
      github: 'https://github.com/Kukyos/AccessNull'
    },
    {
      name: 'Grid Aid',
      description: 'Full-stack ticketing system built with Next.js and TypeScript, offering quick deployment and extensible ticket management.',
      icon: Ticket,
      github: 'https://github.com/Kukyos/NullTicket'
    },
    {
      name: 'Null Chat',
      description: 'Real-time messaging platform with end-to-end encryption and collaborative features.',
      icon: ChatCircle,
      github: 'https://github.com/Kukyos/NullChat'
    },
    {
      name: 'Nebula',
      description: 'Cloud-native deployment automation platform for scalable containerized applications.',
      icon: Cloud,
      github: 'https://github.com/Kukyos/GroundStateFinder'
    },
  ]

  const cardsPerView = 3
  const totalPages = Math.ceil(projects.length / cardsPerView)

  const currentCards = projects.slice(
    currentIndex * cardsPerView,
    currentIndex * cardsPerView + cardsPerView
  )

  const nextCards = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages)
  }

  const prevCards = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages)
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
          <h2 className="text-4xl md:text-6xl font-black">
            <span className="text-primary">Our </span>
            <span className="text-secondary">Projects</span>
          </h2>
        </motion.div>

        {/* Cards Container */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-12 justify-items-center mb-12"
            >
              {currentCards.map((project, index) => (
                <ProjectCard key={project.name} project={project} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center gap-8 mt-12">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={prevCards}
              className="p-4 bg-primary/20 border-2 border-primary rounded-full hover:bg-primary/30 transition-all"
            >
              <ArrowLeft size={28} weight="bold" color="#AEFF00" />
            </motion.button>
            
            <div className="flex gap-3">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <div
                  key={idx}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === currentIndex ? 'bg-primary w-8' : 'bg-primary/30'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={nextCards}
              className="p-4 bg-secondary/20 border-2 border-secondary rounded-full hover:bg-secondary/30 transition-all"
            >
              <ArrowRight size={28} weight="bold" color="#FF00C1" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}

const ProjectCard = ({ project, index }) => {
  const Icon = project.icon

  return (
    <StyledWrapper>
      <div className="card">
        <div className="content">
          {/* Back side - shown first, flips on hover */}
          <div className="back">
            <div className="back-content">
              <Icon size={80} weight="duotone" color="#AEFF00" />
              <strong>{project.name}</strong>
            </div>
          </div>
          
          {/* Front side - shows on hover */}
          <div className="front">
            <div className="front-content">
              <small className="badge">{project.name}</small>
              <div className="description">
                <p className="desc-text">{project.description}</p>
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="github-link"
                >
                  View on GitHub →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StyledWrapper>
  )
}

const StyledWrapper = styled.div`
  .card {
    overflow: visible;
    width: 280px;
    height: 380px;
  }

  .content {
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 600ms;
    box-shadow: 0px 0px 20px 5px rgba(174, 255, 0, 0.3);
    border-radius: 12px;
  }

  .front, .back {
    background-color: #000000;
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    border-radius: 12px;
    overflow: hidden;
  }

  .back {
    width: 100%;
    height: 100%;
    justify-content: center;
    display: flex;
    align-items: center;
    overflow: hidden;
  }

  .back::before {
    position: absolute;
    content: ' ';
    display: block;
    width: 200px;
    height: 200%;
    background: linear-gradient(
      90deg, 
      transparent, 
      #AEFF00, 
      #FF00C1, 
      #00F0C0, 
      #AEFF00, 
      transparent
    );
    animation: rotation_481 4000ms infinite linear;
  }

  .back-content {
    position: absolute;
    width: 98%;
    height: 98%;
    background-color: #000000;
    border-radius: 10px;
    color: white;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 30px;
  }

  .back-content strong {
    font-size: 1.5rem;
    color: #AEFF00;
    font-family: 'Press Start 2P', cursive;
    text-align: center;
    padding: 0 20px;
  }

  .card:hover .content {
    transform: rotateY(180deg);
  }

  @keyframes rotation_481 {
    0% {
      transform: rotateZ(0deg);
    }
    100% {
      transform: rotateZ(360deg);
    }
  }

  .front {
    transform: rotateY(180deg);
    color: white;
    background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
  }

  .front .front-content {
    position: absolute;
    width: 100%;
    height: 100%;
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .front-content .badge {
    background: linear-gradient(135deg, #AEFF00 0%, #FF00C1 100%);
    padding: 8px 16px;
    border-radius: 20px;
    backdrop-filter: blur(2px);
    width: fit-content;
    font-weight: bold;
    color: #000000;
    font-size: 0.9rem;
  }

  .description {
    box-shadow: 0px 0px 15px 5px rgba(174, 255, 0, 0.2);
    width: 100%;
    padding: 20px;
    background: linear-gradient(135deg, rgba(174, 255, 0, 0.1) 0%, rgba(255, 0, 193, 0.1) 100%);
    backdrop-filter: blur(10px);
    border-radius: 10px;
    border: 1px solid rgba(174, 255, 0, 0.3);
  }

  .desc-text {
    font-size: 0.75rem;
    line-height: 1.5;
    margin-bottom: 15px;
    color: #ffffff;
  }

  .github-link {
    display: inline-block;
    color: #AEFF00;
    text-decoration: none;
    font-size: 0.8rem;
    font-weight: bold;
    transition: all 0.3s;
    border-bottom: 2px solid transparent;
  }

  .github-link:hover {
    color: #FF00C1;
    border-bottom: 2px solid #FF00C1;
  }
`;

export default CardSelector
