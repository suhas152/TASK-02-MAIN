import { useState, useRef, Suspense } from "react";
import { motion } from "framer-motion";

const StarBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-white rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: Math.random(),
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            width: Math.random() * 3 + 'px',
            height: Math.random() * 3 + 'px',
          }}
        />
      ))}
    </div>
  );
};

export default StarBackground;
