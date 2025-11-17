'use client'

import { motion } from 'framer-motion'
import { Target, Shield, Zap, Eye } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-bg-secondary">
      <div className="container-max section-padding">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mb-6">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">About VyomGarud</span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-4 mb-4 sm:mb-6">
                Pioneering the Future of 
                <span className="gradient-text"> Aerial Defense</span>
              </h2>
            </div>
            
            <p className="text-base sm:text-lg text-text-secondary mb-6 sm:mb-8 leading-relaxed">
              VyomGarud represents the pinnacle of unmanned aerial vehicle technology, 
              engineered for critical defense and surveillance operations. Our advanced 
              systems combine cutting-edge AI, precision engineering, and military-grade 
              reliability to deliver unmatched performance in the most demanding environments.
            </p>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
              <div className="text-center p-3 sm:p-4 bg-bg-dark rounded-lg border border-border-dark">
                <div className="text-xl sm:text-2xl font-bold text-primary mb-1">15+</div>
                <div className="text-xs sm:text-sm text-text-secondary">Years Experience</div>
              </div>
              <div className="text-center p-3 sm:p-4 bg-bg-dark rounded-lg border border-border-dark">
                <div className="text-xl sm:text-2xl font-bold text-primary mb-1">50+</div>
                <div className="text-xs sm:text-sm text-text-secondary">Defense Partners</div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Learn More About Our Mission
            </motion.button>
          </motion.div>

          {/* Right Content - Mission Points */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                icon: Target,
                title: "Precision Engineering",
                description: "Every component designed for maximum accuracy and reliability in critical missions."
              },
              {
                icon: Shield,
                title: "Military-Grade Security",
                description: "Advanced encryption and secure communication protocols protect sensitive operations."
              },
              {
                icon: Zap,
                title: "Autonomous Intelligence",
                description: "AI-powered systems enable independent decision-making and adaptive responses."
              },
              {
                icon: Eye,
                title: "Advanced Surveillance",
                description: "Multi-spectrum sensors provide comprehensive situational awareness and intelligence."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-4 p-6 bg-bg-dark rounded-xl border border-border-dark card-hover"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-text-secondary">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
