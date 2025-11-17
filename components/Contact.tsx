'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Zap, Github, Linkedin, Twitter } from 'lucide-react'
import Image from 'next/image'

const Contact = () => {
  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-bg-dark">
      <div className="container-max section-padding">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mb-6 sm:mb-8">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-4 mb-4 sm:mb-6">
                Ready to Deploy <span className="gradient-text">Advanced UAV Systems?</span>
              </h2>
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
                Contact our defense technology specialists to discuss your mission requirements 
                and explore how VyomGarud can enhance your operational capabilities.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-text-secondary">contact@vyomgarud.com</div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Phone</div>
                  <div className="text-text-secondary">+1 (555) 123-4567</div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Headquarters</div>
                  <div className="text-text-secondary">Defense Technology District<br />New Delhi, India</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {[
                { icon: Github, href: "#" },
                { icon: Linkedin, href: "#" },
                { icon: Twitter, href: "#" }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-bg-secondary border border-border-dark rounded-lg flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5 text-text-secondary hover:text-primary transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-bg-secondary border border-border-dark rounded-2xl p-8"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-bg-dark border border-border-dark rounded-lg focus:border-primary focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-bg-dark border border-border-dark rounded-lg focus:border-primary focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Organization</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-bg-dark border border-border-dark rounded-lg focus:border-primary focus:outline-none transition-colors"
                  placeholder="Your organization"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Mission Requirements</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-bg-dark border border-border-dark rounded-lg focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Describe your mission requirements and operational needs..."
                />
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                Send Message
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 pt-12 border-t border-border-dark">
        <div className="container-max section-padding">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-lg overflow-hidden flex items-center justify-center">
                <Image
                  src="/assets/images/logo1.png"
                  alt="VyomGarud Logo"
                  width={70}
                  height={70}
                  className="object-contain w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"
                  priority
                />
              </div>
              <span className="font-display font-bold text-lg sm:text-xl">VyomGarud</span>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-8 text-sm text-text-secondary">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Security</a>
              <a href="#" className="hover:text-primary transition-colors">Support</a>
            </div>

            {/* Copyright */}
            <div className="text-sm text-text-secondary">
              © 2024 VyomGarud. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}

export default Contact
