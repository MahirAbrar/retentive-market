import React from 'react';
import { Container } from '../layout/Container';
import { motion } from 'framer-motion';
import { FadeInView } from '../animations/FadeInView';
import { Zap, Clock, TrendingUp, Calendar, ArrowRight, Timer, BookOpen } from 'lucide-react';

interface ModeDetail {
  name: string;
  icon: React.ReactNode;
  intervals: string;
  chunkDefinition: string;
  perSession: string;
  reviewTime: string;
  howItWorks: string;
  bestFor: string;
  color: string;
  bgColor: string;
}

export const HowModesWork: React.FC = () => {
  const modes: ModeDetail[] = [
    {
      name: 'Ultra-Cram Mode',
      icon: <Zap className="w-6 h-6" />,
      intervals: '30s → 2h → 1d → 3d...',
      chunkDefinition: '50-75 words (4-6 sentences) - one focused fact or concept',
      perSession: '3-4 chunks = 150-300 words total',
      reviewTime: '1.5-2 minutes',
      howItWorks: 'Learn 3-4 small chunks. Review those SAME chunks after 30 seconds, again after 2 hours, next day, then 3 days later. The rapid early reviews burn it into memory fast. You\'re not adding new content each time - just reinforcing the same material.',
      bestFor: 'Night before an exam, urgent deadlines',
      color: 'text-red',
      bgColor: 'bg-red'
    },
    {
      name: 'Cram Mode',
      icon: <Clock className="w-6 h-6" />,
      intervals: '2h → 1d → 3d → 7d...',
      chunkDefinition: '50-75 words (4-6 sentences) - one core concept',
      perSession: '3-5 chunks = 150-375 words total',
      reviewTime: '1.5-2.5 minutes',
      howItWorks: 'Learn 3-5 chunks in the morning. Review those SAME chunks 2 hours later (before lunch), then once tomorrow, 3 days later, then weekly. Less intense than Ultra-Cram but still builds strong memory quickly.',
      bestFor: 'Important presentations, job interviews in a week',
      color: 'text-red',
      bgColor: 'bg-red'
    },
    {
      name: 'Steady Mode',
      icon: <TrendingUp className="w-6 h-6" />,
      intervals: '1d → 3d → 7d → 14d...',
      chunkDefinition: '75-125 words (5-8 sentences) - concept with context/examples',
      perSession: '4-6 chunks = 300-750 words total',
      reviewTime: '3-4.5 minutes',
      howItWorks: 'Learn 4-6 medium-sized chunks today. Review those SAME chunks tomorrow, then 3 days from now, a week later, then every 2 weeks. Each chunk can include more detail since you have time between reviews to process it.',
      bestFor: 'Regular coursework, professional development, languages',
      color: 'text-green',
      bgColor: 'bg-green'
    },
    {
      name: 'Extended Mode',
      icon: <Calendar className="w-6 h-6" />,
      intervals: '3d → 7d → 14d → 30d...',
      chunkDefinition: '100-150 words (7-10 sentences) - detailed topic with multiple examples',
      perSession: '5-7 chunks = 500-1050 words total',
      reviewTime: '5-7 minutes',
      howItWorks: 'Learn 5-7 comprehensive chunks with full context. Don\'t review for 3 days (lets your brain consolidate naturally). Then review those SAME chunks on day 4, day 10, day 24, then monthly. The longer gaps require deeper initial understanding.',
      bestFor: 'Background knowledge, supplementary topics, general interest',
      color: 'text-navy',
      bgColor: 'bg-navy'
    }
  ];

  return (
    <section className="py-20 bg-cream">
      <Container>
        <FadeInView className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bree font-bold text-navy mb-4">
            How Each Mode Actually Works
          </h2>
          <p className="text-xl text-navy text-opacity-70 max-w-3xl mx-auto">
            Understand exactly what you'll be learning and when you'll review it
          </p>
        </FadeInView>

        <div className="space-y-8">
          {modes.map((mode, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className={`${mode.bgColor} bg-opacity-10 p-6 border-b border-navy border-opacity-10`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`${mode.bgColor} bg-opacity-20 p-3 rounded-full`}>
                    <div className={mode.color}>
                      {mode.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bree font-bold text-navy">
                    {mode.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="bg-white rounded-lg px-3 py-1">
                    <span className="text-navy text-opacity-60">Intervals:</span>
                    <span className="font-mono text-navy ml-2">{mode.intervals}</span>
                  </div>
                  <div className="bg-white rounded-lg px-3 py-1">
                    <Timer className="inline w-4 h-4 text-navy text-opacity-60 mr-1" />
                    <span className="text-navy font-bold">{mode.reviewTime}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left Column - What & How Much */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bree text-lg text-navy mb-2 flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-green" />
                        What is 1 chunk?
                      </h4>
                      <p className="text-navy text-opacity-80 bg-cream rounded-lg p-3">
                        {mode.chunkDefinition}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-bree text-lg text-navy mb-2">Per session:</h4>
                      <p className={`${mode.color} font-bold text-lg bg-cream rounded-lg p-3`}>
                        {mode.perSession}
                      </p>
                    </div>

                    <div className="bg-navy rounded-lg p-4">
                      <h4 className="font-bree text-sm text-white text-opacity-80 mb-1">Best for:</h4>
                      <p className="text-white font-bold">{mode.bestFor}</p>
                    </div>
                  </div>

                  {/* Right Column - How it Works */}
                  <div>
                    <h4 className="font-bree text-lg text-navy mb-3 flex items-center gap-2">
                      <ArrowRight className="w-5 h-5 text-green" />
                      How it works:
                    </h4>
                    <div className="bg-gradient-to-br from-cream to-white rounded-lg p-4">
                      <p className="text-navy text-opacity-90 leading-relaxed">
                        {mode.howItWorks}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <FadeInView className="mt-12">
          <div className="bg-navy rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bree font-bold text-cream mb-4">
              The Key Principle
            </h3>
            <p className="text-lg text-cream text-opacity-90 max-w-3xl mx-auto mb-3">
              You review the <span className="text-green font-bold">SAME chunks</span> at each interval,
              not new material. This is what makes spaced repetition so powerful.
            </p>
            <p className="text-cream text-opacity-80">
              Each review strengthens the neural pathways until the information becomes permanent.
            </p>
          </div>
        </FadeInView>
      </Container>
    </section>
  );
};