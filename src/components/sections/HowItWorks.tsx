import React from 'react';
import { Container } from '../layout/Container';
import { motion } from 'framer-motion';
import { FadeInView } from '../animations/FadeInView';
import topicsImage from '../../assets/topics.png';

interface Step {
  number: number;
  title: string;
  description: string;
}

export const HowItWorks: React.FC = () => {
  const steps: Step[] = [
    {
      number: 1,
      title: 'Create Topics',
      description: 'Organize your knowledge into main subjects that you want to master.'
    },
    {
      number: 2,
      title: 'Add Subtopics',
      description: 'Break down complex topics into bite-sized, manageable subtopics.'
    },
    {
      number: 3,
      title: 'Study Your Subtopics',
      description: 'Review your original content and materials at the perfect moments for maximum retention.'
    },
    {
      number: 4,
      title: 'Review at Optimal Times',
      description: 'Our algorithm tells you exactly when to review for maximum retention.'
    },
    {
      number: 5,
      title: 'Ace Everything!',
      description: 'Ace your exams! Ace your work! Ace your studies! Become unstoppable.'
    }
  ];
  
  return (
    <section id="how-it-works" className="py-20 bg-cream">
      <Container>
        <FadeInView className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bree font-bold text-navy mb-4">
            How It Works
          </h2>
          <p className="text-xl text-navy text-opacity-70 max-w-2xl mx-auto mb-3">
            Transform into a learning superhuman with our science-backed method
          </p>
          <p className="text-lg text-red font-bold">
            Become the person everyone thinks has superhuman memory!
          </p>
        </FadeInView>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              className="relative"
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
            >
              {/* Connection Line (hidden on mobile and last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-navy bg-opacity-20 -z-10"></div>
              )}
              
              <div className="text-center">
                {/* Step Number */}
                <motion.div 
                  className="w-24 h-24 mx-auto mb-4 bg-red rounded-full flex items-center justify-center text-cream text-3xl font-bree font-bold shadow-lg"
                  whileHover={{ 
                    scale: 1.1,
                    rotate: 360,
                    transition: { duration: 0.5 }
                  }}
                >
                  {step.number}
                </motion.div>
                
                {/* Step Content */}
                <h3 className="text-xl font-bree font-bold text-navy mb-2">
                  {step.title}
                </h3>
                <p className="text-navy text-opacity-70">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Topics Screenshot Preview */}
        <div className="mt-16">
          <FadeInView className="text-center mb-8">
            <h3 className="text-2xl font-bree font-bold text-navy mb-3">
              See It In Action
            </h3>
            <p className="text-lg text-navy text-opacity-70 max-w-2xl mx-auto">
              Organize your learning with our intuitive topic management system
            </p>
          </FadeInView>
          
          <motion.div 
            className="relative max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.17, 0.55, 0.55, 1] }}
          >
            <motion.div 
              className="transform"
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              <img 
                src={topicsImage} 
                alt="Retentive Topics Interface" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent opacity-5 rounded-2xl pointer-events-none"></div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};