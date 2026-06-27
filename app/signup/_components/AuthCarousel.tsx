"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AuthCarouselProps {
  slides?: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
}

export default function AuthCarousel({ slides }: AuthCarouselProps) {
  const defaultSlides = [
    {
      title: "Join a Protected Platform",
      description: "Access a legally protected platform compliant with international copyright standards",
      icon: "🛡️",
    },
    {
      title: "Respect Intellectual Property",
      description: "All content is protected under Indonesian Law No. 28/2014 and Berne Convention",
      icon: "©️",
    },
    {
      title: "Official Ownership",
      description: "CV Rizelwinhaner Teknologi is the rightful proprietor of all works on this platform",
      icon: "🏢",
    },
    {
      title: "Personal Use Only",
      description: "Your account grants limited, non-transferable license for personal, non-commercial use",
      icon: "👤",
    },
    {
      title: "Legal Compliance",
      description: "Violations may result in civil remedies and criminal penalties up to Rp 4 billion",
      icon: "⚠️",
    },
    {
      title: "Indonesian Jurisdiction",
      description: "All disputes subject to Central Jakarta District Court under Indonesian law",
      icon: "🇮🇩",
    },
  ];

  const carouselSlides = slides || defaultSlides;
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [carouselSlides.length]);

  return (
    <div className="auth-carousel">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="carousel-slide"
        >
          <div className="carousel-icon">
            {carouselSlides[currentSlide].icon}
          </div>
          <h3 className="carousel-title">
            {carouselSlides[currentSlide].title}
          </h3>
          <p className="carousel-description">
            {carouselSlides[currentSlide].description}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Dots Indicator */}
      <div className="carousel-dots">
        {carouselSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`carousel-dot ${
              index === currentSlide ? "active" : ""
            }`}
            aria-label={`Go to slide ${index + 1}`}
      />
        ))}
      </div>
    </div>
  );
}