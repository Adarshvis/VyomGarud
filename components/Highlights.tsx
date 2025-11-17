'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Zap, Shield } from 'lucide-react'

const Highlights = () => {
  const highlights = [
    {
      icon: CheckCircle,
      title: "Mission-Proven Reliability",
      description: "500+ successful deployments with 99.9% mission success rate in critical operations worldwide."
    },
    {
      icon: Zap,
      title: "Rapid Deployment Ready",
      description: "Quick-launch capability with 15-minute setup time for immediate response to emerging threats."
    },
    {
      icon: Shield,
      title: "Military-Grade Security",
      description: "Advanced encryption and secure communication protocols certified for classified operations."
    }
  ]

  return (
    <section className="py-20 bg-bg-secondary">
      <div className="container-max section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why Choose VyomGarud</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mt-4 mb-6">
            <span className="gradient-text">Proven Excellence</span> in Every Mission
          </h2>
        </motion.div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              {/* Icon Container */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300"
              >
                <highlight.icon className="w-10 h-10 text-primary" />
              </motion.div>

              {/* Content */}
              <h3 className="font-display font-bold text-xl mb-4 group-hover:text-primary transition-colors duration-300">
                {highlight.title}
              </h3>
              
              <p className="text-text-secondary leading-relaxed">
                {highlight.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 pt-16 border-t border-border-dark"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">15+</div>
              <div className="text-sm text-text-secondary uppercase tracking-wider">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-text-secondary uppercase tracking-wider">Missions Completed</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm text-text-secondary uppercase tracking-wider">Defense Partners</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-text-secondary uppercase tracking-wider">Support Available</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Highlights
