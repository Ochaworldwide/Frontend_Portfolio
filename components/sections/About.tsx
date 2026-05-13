'use client'

import { motion } from 'framer-motion'
import { useInView } from '@/hooks/useInView'

export function About() {
  const { ref, isInView } = useInView()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section Title */}
          <motion.div
            variants={itemVariants}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
          </motion.div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Column */}
            <motion.div
              variants={itemVariants}
              className="space-y-6"
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                I&apos;m a frontend engineer with 5+ years of experience building beautiful, scalable web applications. My passion is creating digital experiences that are not just functional but also delightful to use.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I specialize in modern JavaScript frameworks, particularly React and Next.js, and I&apos;m passionate about clean code, performance optimization, and accessibility best practices.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                When I&apos;m not coding, you can find me exploring new technologies, contributing to open source, or sharing knowledge with the developer community.
              </p>
            </motion.div>

            {/* Right Column - Stats */}
            <motion.div
              variants={itemVariants}
              className="space-y-8"
            >
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-4xl font-bold text-primary mb-2">5+</p>
                <p className="text-foreground font-semibold">Years of Experience</p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-4xl font-bold text-primary mb-2">40+</p>
                <p className="text-foreground font-semibold">Projects Completed</p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-4xl font-bold text-primary mb-2">15+</p>
                <p className="text-foreground font-semibold">Happy Clients</p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-4xl font-bold text-primary mb-2">98%</p>
                <p className="text-foreground font-semibold">Client Satisfaction</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
