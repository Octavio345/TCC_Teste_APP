import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedView({ 
  children, 
  delay = 0, 
  animation = 'fade', 
  style,
  duration = 0.8
}) {
  const getAnimationProps = () => {
    const baseTransition = {
      duration: duration,
      delay: delay,
      ease: [0.25, 0.1, 0.25, 1]
    };

    switch(animation) {
      case 'slideUp':
        return {
          initial: { opacity: 0, y: 50 },
          animate: { opacity: 1, y: 0 },
          transition: baseTransition
        };
      
      case 'slideLeft':
        return {
          initial: { opacity: 0, x: 50 },
          animate: { opacity: 1, x: 0 },
          transition: baseTransition
        };
      
      case 'fadeInDown':
        return {
          initial: { opacity: 0, y: -50 },
          animate: { opacity: 1, y: 0 },
          transition: baseTransition
        };
      
      case 'fadeInUp':
        return {
          initial: { opacity: 0, y: 50 },
          animate: { opacity: 1, y: 0 },
          transition: baseTransition
        };
      
      case 'spring':
        return {
          initial: { opacity: 0, y: 50, scale: 0.8 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: {
            ...baseTransition,
            type: 'spring',
            damping: 12,
            stiffness: 100,
            mass: 1
          }
        };
      
      default:
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: baseTransition
        };
    }
  };

  return (
    <motion.div style={style} {...getAnimationProps()}>
      {children}
    </motion.div>
  );
}