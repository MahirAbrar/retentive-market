import React from 'react';
import { Container } from '../layout/Container';
import { Card } from '../ui/Card';
import { motion } from 'framer-motion';
import { FadeInView } from '../animations/FadeInView';

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const Features: React.FC = () => {
  const features: Feature[] = [
    {
      title: 'Smart Scheduling',
      description: 'AI-powered algorithm determines the optimal time to review each item based on your performance.',
      icon: (
        <svg className="w-12 h-12 text-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Gamified Learning',
      description: 'Build streaks, earn achievements, and track your progress with beautiful visualizations.',
      icon: (
        <svg className="w-12 h-12 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: 'Swiss Design',
      description: 'Clean, distraction-free interface inspired by Swiss design principles. Focus on what matters.',
      icon: (
        <svg className="w-12 h-12 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      )
    }
  ];
  
  return (
    <section id="features" className="py-20 bg-white">
      <Container>
        <FadeInView className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bree font-bold text-navy mb-4">
            Why Choose Retentive?
          </h2>
          <p className="text-xl text-navy text-opacity-70 max-w-2xl mx-auto">
            Built on cognitive science with a delightful user experience
          </p>
        </FadeInView>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 50, scale: 0.9 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.5,
                    ease: [0.17, 0.55, 0.55, 1]
                  }
                }
              }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.2 }
              }}
            >
              <Card hover className="text-center h-full">
                <motion.div 
                  className="flex justify-center mb-4"
                  whileHover={{ 
                    rotate: [0, -10, 10, -10, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bree font-bold text-navy mb-3">
                  {feature.title}
                </h3>
                <p className="text-navy text-opacity-70">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};