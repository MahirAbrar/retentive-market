import React from "react";
import { Container } from "../layout/Container";
import { Button } from "../ui/Button";
import { Brain } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "../../assets/timing-performance.png";

export const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className="pt-32 pb-20 bg-cream">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bree font-bold text-navy mb-6 leading-tight"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { 
                  opacity: 1, 
                  y: 0,
                  transition: { duration: 0.6, ease: "easeOut" }
                }
              }}
            >
              Unlock Your{" "}
              <motion.span 
                className="text-red"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                Superhuman Memory
              </motion.span>
            </motion.h1>
            <motion.p 
              className="text-xl text-navy text-opacity-80 mb-4 leading-relaxed"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { 
                  opacity: 1, 
                  y: 0,
                  transition: { duration: 0.5 }
                }
              }}
            >
              Science-backed spaced repetition that transforms you into the person 
              everyone thinks has a photographic memory.
            </motion.p>
            <motion.div 
              className="flex items-center gap-2 text-lg text-green font-bold mb-8"
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { 
                  opacity: 1, 
                  x: 0,
                  transition: { duration: 0.5 }
                }
              }}
            >
              <Brain className="w-6 h-6" />
              <span>Become the human everyone thinks is superhuman!</span>
            </motion.div>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { 
                  opacity: 1, 
                  y: 0,
                  transition: { duration: 0.5 }
                }
              }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="primary" size="lg" onClick={() => scrollToSection('#pricing')}>
                  Start Free Trial
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="secondary" size="lg" onClick={() => scrollToSection('#download')}>
                  Download Now
                </Button>
              </motion.div>
            </motion.div>
            <motion.p 
              className="mt-6 text-sm text-navy text-opacity-60"
              variants={{
                hidden: { opacity: 0 },
                visible: { 
                  opacity: 1,
                  transition: { delay: 0.8, duration: 0.5 }
                }
              }}
            >
              No credit card required • 14-day free trial
            </motion.p>
          </motion.div>

          {/* App Screenshot */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: 3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.div 
              className="transform"
              whileHover={{ 
                rotate: 0,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              <img 
                src={heroImage} 
                alt="Retentive App Interface" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <motion.div 
                className="absolute inset-0 bg-gradient-to-tr from-red to-green opacity-5 rounded-2xl pointer-events-none"
                animate={{
                  background: [
                    "linear-gradient(to top right, #E74C3C, #27AE60)",
                    "linear-gradient(to top right, #27AE60, #E74C3C)",
                    "linear-gradient(to top right, #E74C3C, #27AE60)"
                  ]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
