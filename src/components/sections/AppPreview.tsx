import React from 'react';
import { Container } from '../layout/Container';
import { motion } from 'framer-motion';
import { FadeInView } from '../animations/FadeInView';
import graphsImage from '../../assets/graphs.png';
import { CheckCircle, BarChart3, Calendar, Zap } from 'lucide-react';

export const AppPreview: React.FC = () => {
  const features = [
    { icon: CheckCircle, text: "Track your progress with detailed statistics" },
    { icon: BarChart3, text: "Visualize your learning patterns" },
    { icon: Calendar, text: "Smart scheduling based on your performance" },
    { icon: Zap, text: "Instant feedback on your retention rate" }
  ];

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <FadeInView direction="right">
            <h2 className="text-3xl md:text-4xl font-bree font-bold text-navy mb-6">
              See Your Progress in{' '}
              <span className="text-green">Real-Time</span>
            </h2>
            <p className="text-xl text-navy text-opacity-80 mb-8">
              Our intuitive dashboard gives you complete insight into your learning journey. 
              Track streaks, monitor retention rates, and celebrate your achievements.
            </p>
            
            <motion.div 
              className="space-y-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                visible: {
                  transition: {
                    staggerChildren: 0.1
                  }
                }
              }}
            >
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div 
                    key={index} 
                    className="flex items-start gap-3"
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      visible: { 
                        opacity: 1, 
                        x: 0,
                        transition: { duration: 0.5 }
                      }
                    }}
                  >
                    <Icon className="w-6 h-6 text-green flex-shrink-0 mt-1" />
                    <p className="text-navy text-opacity-80">{feature.text}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </FadeInView>

          {/* App Screenshot */}
          <motion.div 
            className="relative order-first lg:order-last"
            initial={{ opacity: 0, y: 80, rotate: -6 }}
            whileInView={{ opacity: 1, y: 0, rotate: -3 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.17, 0.55, 0.55, 1] }}
          >
            <motion.div 
              className="transform"
              whileHover={{ 
                rotate: 0,
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              <img 
                src={graphsImage} 
                alt="Retentive Dashboard View" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-bl from-green to-navy opacity-5 rounded-2xl pointer-events-none"></div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};