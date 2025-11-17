import { motion } from "framer-motion";
import { ArrowRight, Pointer } from "lucide-react";
import bg from "../assets/bg.gif";
import type { Variants } from "framer-motion"
import { useEffect, useState } from "react";

// Variants para las animaciones
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      duration: 0.8
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
};

const gradientTextVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1,
      ease: "easeOut"
    }
  }
};

const buttonVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  },
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.2
    }
  }
};

const scrollIndicatorVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: 1
    }
  }
};

// Hook personalizado para detectar viewport
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Verificar si estamos en el cliente
    if (typeof window !== 'undefined') {
      const checkMobile = () => {
        setIsMobile(window.innerWidth < 768);
      };

      // Verificar inicialmente
      checkMobile();

      // Agregar listener para cambios de tamaño
      window.addEventListener('resize', checkMobile);

      // Cleanup
      return () => window.removeEventListener('resize', checkMobile);
    }
  }, []);

  return isMobile;
};

function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Usar el hook personalizado
  const isMobile = useIsMobile();

  return (
    <motion.section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Fondo con GIF */}
      <motion.div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      
      {/* Overlay para mejorar legibilidad */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"></div>

      {/* Efectos de color sobre el GIF */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2a22f0]/20 via-transparent to-[#ff74cc]/15"></div>

      <motion.div 
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
      >
        <div className="space-y-8">
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-highrise-wider leading-snug font-highrise"
            variants={containerVariants}
          >
            <motion.span 
              className="block text-white font-highrise"
              variants={itemVariants}
            >
              Música Fresca
            </motion.span>
            <motion.span 
              className="block font-highrise mt-2 bg-gradient-to-b from-[#512aff] via-[#fa66ff] to-purple-400 bg-clip-text text-transparent"
              variants={gradientTextVariants}
            >
              Para Gente Fresca
            </motion.span>
          </motion.h1>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            variants={containerVariants}
          >
            <motion.button
              onClick={() => scrollToSection("eventos")}
              className="px-8 py-4 bg-transparent border-2 border-[#ff74cc] hover:bg-[#ff74cc]/20 text-white font-bold rounded-lg transition-all tracking-wide backdrop-blur-sm flex items-center gap-2"
              variants={buttonVariants}
              whileHover="hover"
            >
              Ver Galería
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Indicador de scroll - SOLO ajustar el centrado horizontal */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center z-10">
        <motion.div 
          variants={scrollIndicatorVariants}
          animate="visible"
        >
          <div className="flex flex-col items-center gap-2">
            {isMobile ? (
              <>
                <motion.div 
                  className="w-10 h-10 border-2 border-white/80 rounded-full flex items-center justify-center backdrop-blur-sm bg-black/20"
                  animate={{
                    y: [0, 10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Pointer className="w-5 h-5 text-white/80" />
                </motion.div>
              </>
            ) : (
              <>
                <motion.div 
                  className="w-6 h-10 border-2 border-white/80 rounded-full flex justify-center backdrop-blur-sm bg-black/20"
                  animate={{
                    y: [0, 10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <div className="w-1.5 h-2 bg-white/80 rounded-full mt-2"></div>
                </motion.div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Hero;