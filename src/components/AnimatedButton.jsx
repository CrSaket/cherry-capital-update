import React from 'react';
import { motion } from 'framer-motion';

export default function AnimatedButton({ 
  children, 
  onClick, 
  type = "button",
  disabled = false,
  variant = "primary",
  className = "",
  ...props 
}) {
  const variants = {
    primary: "bg-gradient-to-r from-[#DC143C] via-[#b01030] to-[#DC143C] bg-[length:200%_100%] text-white",
    secondary: "bg-gradient-to-r from-[#1a0a0e] via-[#2d1219] to-[#1a0a0e] bg-[length:200%_100%] text-white",
    outline: "bg-transparent border-2 border-[#DC143C] text-[#DC143C] hover:bg-[#DC143C] hover:text-white"
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        relative overflow-hidden rounded-full px-8 py-4 font-medium
        ${variants[variant]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      whileHover={!disabled ? { 
        scale: 1.02,
        backgroundPosition: "100% 0"
      } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      transition={{
        backgroundPosition: { duration: 0.6 },
        scale: { duration: 0.2 }
      }}
      {...props}
    >
      {/* Shine effect */}
      {!disabled && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.6 }}
        />
      )}
      
      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}