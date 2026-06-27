"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AuthCarousel() {
  return (
    <div className="auth-carousel">

      <motion.div 
        className="carousel-logo-container"
        initial={{ scale: 0.8, opacity: 0, y: -20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      >

        <motion.div
          className="carousel-logo-wrapper"
          animate={{
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >

          <motion.div 
            className="carousel-logo-glow"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
      />
          
          <Image
            src="/assets/logo.png"
            alt="Riz.Net Logo"
            width={120}
            height={120}
            className="carousel-logo"
            priority
      />
        </motion.div>

        <motion.h2 
          className="carousel-brand"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
        >
          Riz.Net
        </motion.h2>

        <motion.p
          className="carousel-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
        >
          Professional • Trusted • 24/7
        </motion.p>

        <motion.div
          className="carousel-decorative-line"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "60px", opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}
    />
      </motion.div>
    </div>
  );
}