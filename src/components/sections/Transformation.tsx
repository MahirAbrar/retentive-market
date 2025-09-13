import React from 'react';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { BookOpen, Target, Briefcase, Globe, Rocket, Trophy } from 'lucide-react';

export const Transformation: React.FC = () => {
  const benefits = [
    { icon: BookOpen, text: "Remember everything you read, forever" },
    { icon: Target, text: "Ace every exam without cramming" },
    { icon: Briefcase, text: "Impress colleagues with your recall" },
    { icon: Globe, text: "Master multiple languages effortlessly" },
    { icon: Rocket, text: "Learn 10x faster than traditional methods" },
    { icon: Trophy, text: "Join the top 1% of learners" }
  ];

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bree font-bold text-navy mb-6">
            Your Transformation Awaits
          </h2>
          <p className="text-2xl text-red font-bold mb-4">
            From Ordinary to Extraordinary
          </p>
          <p className="text-xl text-navy text-opacity-80 mb-12">
            Join thousands who've unlocked their brain's true potential. 
            With Retentive, you're not just studying—you're upgrading your mind.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div 
                  key={index} 
                  className="bg-cream rounded-lg p-4 text-left hover:shadow-lg transition-shadow duration-200 flex items-center gap-3"
                >
                  <Icon className="w-6 h-6 text-red flex-shrink-0" />
                  <p className="text-lg text-navy font-bree">{benefit.text}</p>
                </div>
              );
            })}
          </div>
          
          <div className="bg-gradient-to-r from-red to-green p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bree font-bold mb-4">
              The Science is Clear
            </h3>
            <p className="text-lg mb-6">
              Studies show spaced repetition can increase retention by up to 200%. 
              Stop forgetting. Start becoming superhuman.
            </p>
            <Button variant="primary" size="lg" className="bg-white text-navy hover:bg-cream">
              Unlock Your Potential Now
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};