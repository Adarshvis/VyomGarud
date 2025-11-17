'use client'

import { motion } from 'framer-motion'
import { Radar, Camera, Satellite, Cpu, Shield, Zap } from 'lucide-react'

const Capabilities = () => {
  const capabilities = [
    {
      icon: Radar,
      title: "Advanced Radar Systems",
      description: "Multi-frequency radar arrays for all-weather detection and tracking of targets with precision accuracy.",
      features: ["360° Coverage", "Weather Resistant", "Long Range Detection"]
    },
    {
      icon: Camera,
      title: "Multi-Spectrum Imaging",
      description: "High-resolution optical and thermal imaging systems for comprehensive surveillance and reconnaissance.",
      features: ["4K Resolution", "Thermal Vision", "Night Operations"]
    },
    {
      icon: Satellite,
      title: "Satellite Communication",
      description: "Secure satellite links enabling global command and control with real-time data transmission.",
      features: ["Global Coverage", "Encrypted Links", "Real-time Data"]
    },
    {
      icon: Cpu,
      title: "AI-Powered Analytics",
      description: "Advanced machine learning algorithms for autonomous target identification and threat assessment.",
      features: ["Auto Detection", "Threat Analysis", "Predictive AI"]
    }
  ]

  return (
    <section id="capabilities" className="py-12 sm:py-16 lg:py-20 bg-bg-dark">
      <div className="container-max section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Capabilities</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-4 mb-4 sm:mb-6">
            Advanced <span className="gradient-text">UAV Systems</span>
          </h2>
          <p className="text-base sm:text-lg text-text-secondary max-w-3xl mx-auto px-4">
            Our cutting-edge drone technology integrates multiple advanced systems to deliver 
            unparalleled performance in defense and surveillance operations.
          </p>
        </motion.div>

        {/* Capabilities Grid */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-bg-secondary border border-border-dark rounded-2xl p-8 card-hover"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <capability.icon className="w-8 h-8 text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-2xl mb-4 group-hover:text-primary transition-colors duration-300">
                  {capability.title}
                </h3>
                
                <p className="text-text-secondary mb-6 leading-relaxed">
                  {capability.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {capability.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span className="text-sm text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Badge */}
                <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                  <div className="w-8 h-8 border border-primary rounded-lg flex items-center justify-center">
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-bg-secondary border border-border-dark rounded-2xl p-8 md:p-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-primary" />
              <span className="text-primary font-semibold">Military Grade</span>
            </div>
            <h3 className="font-display font-bold text-2xl md:text-3xl mb-4">
              Ready for Mission-Critical Operations
            </h3>
            <p className="text-text-secondary mb-8 max-w-2xl mx-auto">
              All systems are tested and certified for military deployment with 99.9% reliability 
              in extreme conditions and hostile environments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                Request Technical Specs
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
              >
                Schedule Demo
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Capabilities
