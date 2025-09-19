import React from 'react';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';
import { FadeInView } from '../animations/FadeInView';
import topicsRecentImage from '../../assets/topics-recent.png';
import { BookOpen, Target, Briefcase, Globe, Rocket, Trophy, TrendingUp, Brain } from 'lucide-react';

export const Transformation: React.FC = () => {
  const benefits = [
    { icon: BookOpen, text: "Remember everything you read, forever" },
    { icon: Target, text: "Ace every exam without cramming" },
    { icon: Briefcase, text: "Impress colleagues with your recall" },
    { icon: Globe, text: "Master multiple languages effortlessly" },
    { icon: Rocket, text: "Learn 10x faster than traditional methods" },
    { icon: Trophy, text: "Join the top 1% of learners" }
  ];

  const stats = [
    { icon: Brain, value: '93%', label: 'Better Retention' },
    { icon: TrendingUp, value: '2.5x', label: 'Faster Learning' },
    { icon: Trophy, value: '85%', label: 'Achieve Goals' }
  ];

  return (
    <section className="py-20 bg-white">
      <Container>
        <FadeInView className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bree font-bold text-navy mb-6">
            Your Transformation Awaits
          </h2>
          <p className="text-2xl text-red font-bold mb-4">
            From Ordinary to Extraordinary
          </p>
          <p className="text-xl text-navy text-opacity-80 max-w-2xl mx-auto">
            Join thousands who've unlocked their brain's true potential. 
            With Retentive, you're not just studying—you're upgrading your mind.
          </p>
        </FadeInView>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Screenshot */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.17, 0.55, 0.55, 1] }}
          >
            <motion.div
              whileHover={{ 
                scale: 1.05,
                rotate: 1,
                transition: { duration: 0.3 }
              }}
            >
              <img 
                src={topicsRecentImage} 
                alt="Recent Learning Activity" 
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-red to-green opacity-5 rounded-2xl pointer-events-none"></div>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="grid grid-cols-3 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2
                }
              }
            }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div 
                  key={index}
                  className="text-center bg-cream rounded-lg p-6"
                  variants={{
                    hidden: { opacity: 0, y: 20, scale: 0.9 },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      scale: 1,
                      transition: { duration: 0.5 }
                    }
                  }}
                  whileHover={{ 
                    scale: 1.1,
                    transition: { duration: 0.2 }
                  }}
                >
                  <Icon className="w-10 h-10 text-green mx-auto mb-3" />
                  <div className="text-3xl font-bree font-bold text-navy">{stat.value}</div>
                  <div className="text-sm text-navy text-opacity-70">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
        
        <div className="max-w-4xl mx-auto">
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12"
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
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div 
                  key={index} 
                  className="bg-cream rounded-lg p-4 text-left hover:shadow-lg transition-shadow duration-200 flex items-center gap-3"
                  variants={{
                    hidden: { opacity: 0, x: index % 2 === 0 ? -30 : 30 },
                    visible: { 
                      opacity: 1, 
                      x: 0,
                      transition: { duration: 0.5 }
                    }
                  }}
                  whileHover={{ scale: 1.03 }}
                >
                  <Icon className="w-6 h-6 text-red flex-shrink-0" />
                  <p className="text-lg text-navy font-bree">{benefit.text}</p>
                </motion.div>
              );
            })}
          </motion.div>
          
          <FadeInView className="mt-12">
            <div className="bg-navy rounded-2xl p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-red to-green opacity-10"></div>
              <div className="relative z-10">
                <h3 className="text-3xl font-bree font-bold text-cream mb-4">
                  The Science is Clear
                </h3>
                <div className="max-w-2xl mx-auto">
                  <p className="text-xl text-cream text-opacity-90 mb-3">
                    Studies show spaced repetition can increase retention by up to
                    <span className="text-green font-bold text-2xl mx-2">200%</span>
                  </p>
                  <p className="text-lg text-cream text-opacity-80 mb-8">
                    Stop forgetting. Start becoming superhuman.
                  </p>
                </div>
                <motion.div
                  className="inline-block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="primary"
                    size="lg"
                    className="bg-green text-white hover:bg-opacity-90 px-8 py-4 text-lg"
                  >
                    Unlock Your Potential Now
                  </Button>
                </motion.div>
              </div>
            </div>
          </FadeInView>
        </div>
      </Container>
    </section>
  );
};