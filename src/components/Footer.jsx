import React from 'react'
import { motion } from 'framer-motion'
import { GithubLogo, LinkedinLogo, TwitterLogo, DiscordLogo, Envelope } from 'phosphor-react'

const Footer = () => {
  const socialLinks = [
    { name: 'GitHub', icon: GithubLogo, url: '#' },
    { name: 'LinkedIn', icon: LinkedinLogo, url: '#' },
    { name: 'Twitter', icon: TwitterLogo, url: '#' },
    { name: 'Discord', icon: DiscordLogo, url: '#' },
    { name: 'Email', icon: Envelope, url: 'mailto:team@quantumbyte.dev' },
  ]

  return (
    <footer id="contact" className="relative py-20 px-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(139,212,80,0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main CTA section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-primary">Let's Build </span>
            <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
              Something Epic
            </span>
          </h2>
          <p className="text-xl text-primary/80 mb-10 font-light">
            Ready to collaborate? We're always open to new opportunities and partnerships.
          </p>
          <motion.button
            className="px-12 py-5 bg-gradient-to-r from-primary to-secondary rounded-full font-bold text-lg text-white hover:shadow-2xl transition-all"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.button>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex justify-center gap-6 mb-16 flex-wrap"
        >
          {socialLinks.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.url}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.1, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.2, rotate: 5, y: -10 }}
              className="w-16 h-16 rounded-full gradient-border flex items-center justify-center bg-white/90 backdrop-blur-sm group transition-all"
              aria-label={social.name}
            >
              <social.icon size={32} weight="duotone" className="text-secondary group-hover:text-primary transition-colors" />
            </motion.a>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent mb-12" />

        {/* Bottom section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6"
        >
          {/* Logo */}
          <motion.div
            className="text-2xl font-bold"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-primary">TEAM</span>
            <span className="text-white"> NULL</span>
          </motion.div>

          {/* Copyright */}
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} TEAM NULL. All rights reserved.
          </div>

          {/* Quick links */}
          <div className="flex gap-6 text-sm">
            {['Privacy', 'Terms', 'Cookies'].map((link) => (
              <motion.a
                key={link}
                href="#"
                className="text-primary/70 hover:text-secondary transition-colors"
                whileHover={{ scale: 1.1, y: -2 }}
              >
                {link}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Easter egg */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 1 }}
          className="text-center mt-12 text-xs text-primary/60"
        >
          <motion.p
            whileHover={{ color: '#FF00C1', scale: 1.05 }}
            className="cursor-pointer"
          >
            Made with 💚 and lots of ☕ during a 24-hour hackathon
          </motion.p>
        </motion.div>
      </div>

      {/* Floating orbs */}
      <motion.div
        className="absolute bottom-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
        animate={{
          y: [0, -30, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute top-0 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"
        animate={{
          y: [0, 30, 0],
          opacity: [0.4, 0.2, 0.4],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </footer>
  )
}

export default Footer
