// tailwind.config.js
import { fontFamily } from "tailwindcss/defaultTheme"

export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
    fontFamily: {
      'highrise': ['Highrise', 'sans-serif'],
    },
    letterSpacing: {
      'highrise-wide': '0.05em',
      'highrise-wider': '0.1em',
    },

      colors: {
        atypic: {
          'purple': '#2a22f0',
          'pink': '#ff74cc', 
          'lime': '#d6f344',
          'graphite': '#0D0D0D',
          'smoke': '#F5F5F5',
          'metallic': '#2B2B2B',
        }
      },
      backgroundColor: {
        'atypic-purple': '#2a22f0',
        'atypic-pink': '#ff74cc',
        'atypic-lime': '#d6f344',
        'atypic-graphite': '#0D0D0D',
        'atypic-smoke': '#F5F5F5',
        'atypic-metallic': '#2B2B2B',
      },
      textColor: {
        'atypic-purple': '#2a22f0',
        'atypic-pink': '#ff74cc',
        'atypic-lime': '#d6f344',
        'atypic-smoke': '#F5F5F5',
      },
      borderColor: {
        'atypic-purple': '#2a22f0',
        'atypic-pink': '#ff74cc',
        'atypic-lime': '#d6f344',
        'atypic-metallic': '#2B2B2B',
      }
    },
  },
  plugins: [],
}