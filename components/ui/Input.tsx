'use client';

import React, { useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  error?: string;
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, icon, error, label, ...props }, ref) => {
    const [focused, setFocused] = useState(false);

    return (
      <div className="relative w-full">
        {label && (
          <label className="block text-sm font-medium text-foreground/80 mb-2 ml-1">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className={cn(
              "absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300 z-10",
              focused ? "text-primary" : "text-slate-400"
            )}>
              {icon}
            </div>
          )}
          <input
            ref={ref}
            onFocus={(e) => {
              setFocused(true);
              if (props.onFocus) props.onFocus(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              if (props.onBlur) props.onBlur(e);
            }}
            className={cn(
              "w-full h-12 bg-white/40 dark:bg-black/10 backdrop-blur-md border rounded-xl px-4 transition-all duration-300 outline-none text-foreground",
              icon ? "pl-12" : "pl-4",
              focused ? "border-primary ring-4 ring-primary/10 shadow-lg shadow-primary/5" : "border-white/20 hover:border-white/40",
              error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : "",
              className
            )}
            {...props}
          />
          {focused && (
            <motion.div 
              layoutId="input-glow"
              className="absolute inset-0 rounded-xl z-0 pointer-events-none"
              style={{ boxShadow: '0 0 20px 0px rgba(34, 197, 94, 0.2)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
        </div>
        {error && (
          <motion.p 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="text-red-500 text-xs mt-2 ml-1"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
