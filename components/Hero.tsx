'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Shield, Zap } from 'lucide-react'
import Image from 'next/image'

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0)
  
  const images = [
    {
      src: '/assets/images/img1.png',
      alt: 'VyomGarud UAV System 1'
    },
    {
      src: '/assets/images/img2.png',
      alt: 'VyomGarud UAV System 2'
    },
    {
      src: '/assets/images/img3.png',
      alt: 'VyomGarud UAV System 3'
    }
  ]

  // Auto-rotate carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [images.length])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-dark via-bg-secondary to-bg-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,123,0,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,123,0,0.05),transparent_50%)]" />
      
      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,123,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,123,0,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative z-10 container-max section-padding">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              
              <h1 className="font-display font-bold text-2xl sm:text-3xl md:text-6xl lg:text-7xl xl:text-8xl mb-4 sm:mb-6">
                <span className="gradient-text">VyomGarud</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-text-secondary mb-6 sm:mb-8 max-w-2xl mx-auto lg:mx-0">
                Advanced UAV systems engineered for defense, surveillance, and autonomous operations. 
                Redefining aerial superiority with cutting-edge drone technology.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button className="btn-primary flex items-center gap-2 group">
                Explore Systems
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="btn-secondary flex items-center gap-2 group">
                <Play className="w-4 h-4 group-hover:scale-110 transition-transform" />
                Watch Demo
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-border-dark"
            >
              <div className="text-center lg:text-left">
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-primary">500+</div>
                <div className="text-xs sm:text-sm text-text-secondary">Missions Completed</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-primary">99.9%</div>
                <div className="text-xs sm:text-sm text-text-secondary">Mission Success Rate</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-primary">24/7</div>
                <div className="text-xs sm:text-sm text-text-secondary">Operational Ready</div>
              </div>
            </motion.div>
          </div>

          {/* Right Content - UAV Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="relative">
              {/* Image Carousel */}
              <div className="relative w-full h-64 sm:h-80 md:h-96 rounded-xl sm:rounded-2xl border border-border-dark overflow-hidden">
                {/* Image Container */}
                <div className="relative w-full h-full">
                  {images.map((image, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ 
                        opacity: currentImage === index ? 1 : 0,
                        scale: currentImage === index ? 1 : 1.1
                      }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        priority={index === 0}
                      />
                      {/* Dark overlay for better text visibility */}
                      <div className="absolute inset-0 bg-black/20" />
                    </motion.div>
                  ))}
                </div>
                
                {/* Tech Elements Overlay */}
                <div className="absolute top-4 left-4 bg-bg-dark/90 backdrop-blur-sm rounded-lg p-2 z-10">
                  <div className="text-xs text-primary font-mono">STATUS: ACTIVE</div>
                </div>
                
                <div className="absolute bottom-4 right-4 bg-bg-dark/90 backdrop-blur-sm rounded-lg p-2 z-10">
                  <div className="text-xs text-primary font-mono">ALT: 15,000 FT</div>
                </div>
                
                <div className="absolute top-4 right-4 bg-bg-dark/90 backdrop-blur-sm rounded-lg p-2 z-10">
                  <div className="text-xs text-primary font-mono">GPS: LOCKED</div>
                </div>
              </div>

              {/* Radio Button Controls */}
              <div className="flex justify-center gap-2 sm:gap-3 mt-4 sm:mt-6">
                {images.map((_, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setCurrentImage(index)}
                    className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 transition-all duration-300 ${
                      currentImage === index
                        ? 'bg-primary border-primary shadow-lg shadow-primary/50'
                        : 'bg-transparent border-primary/50 hover:border-primary'
                    }`}
                    aria-label={`View image ${index + 1}`}
                  />
                ))}
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full opacity-60"
              />
              
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 w-6 h-6 bg-primary/60 rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-primary rounded-full flex justify-center"
        >
          <div className="w-1 h-3 bg-primary rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
