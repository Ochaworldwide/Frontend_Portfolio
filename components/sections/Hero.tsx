"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const scrollDown = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl w-full">
        <motion.div
          className="text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Greeting */}
          <motion.p
            variants={itemVariants}
            className="text-sm md:text-base font-semibold text-primary mb-6 uppercase tracking-widest"
          >
            Welcome to my portfolio
          </motion.p>

          {/* Name */}
          <motion.h2
            variants={itemVariants}
            className="text-2xl md:text-4xl font-semibold text-muted-foreground mb-4"
          >
            Hi, I'm <span className="text-primary">Lazarus Gabriel</span>
          </motion.h2>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
          >
            Frontend Engineer
            <span className="text-primary block mt-2">
              Crafting Digital Experiences
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
          >
            I’m Lazarus Gabriel, a frontend engineer focused on building
            accessible, beautiful, and performant web applications using React,
            Next.js, and modern web technologies.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Button
              size="lg"
              className="rounded-full px-8"
              onClick={() =>
                document
                  .querySelector("#projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View My Work
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8"
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Get In Touch
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-4 mb-12"
          >
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-muted"
              asChild
            >
              <a
                href="https://github.com/Ochaworldwide"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-5 w-5" />
              </a>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-muted"
              asChild
            >
              <a
                href="https://www.linkedin.com/in/gabriel-lazarus/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-muted"
              asChild
            >
              <a href="mailto:lazarusgabriel000@gmail.com">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </motion.div>

          {/* Scroll Down Indicator */}
          <motion.button
            variants={itemVariants}
            onClick={scrollDown}
            className="mx-auto block animate-bounce mt-8"
            aria-label="Scroll down"
          >
            <ArrowDown className="h-6 w-6 text-primary" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
