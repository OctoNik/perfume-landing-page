/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parfume: {
          50: '#F5F5F0',  // Off-white pearl
          100: '#E6DCC3', // Soft gold
          200: '#C9B180', // Matte gold
          300: '#D4AF37', // True Gold (Accent)
          400: '#B8860B', // Dark goldenrod
          500: '#8C6C38', // Muted bronze
          600: '#4A3B2C', // Light espresso
          700: '#2C1B12', // Deep oud
          800: '#1A0F0A', // Almost black-brown
          900: '#0F0804', // Black void
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        serif: ['Cinzel', 'serif'],
      }
    },
  },
  plugins: [],
}
