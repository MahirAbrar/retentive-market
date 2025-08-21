import React from 'react';
import { Container } from '../layout/Container';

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
      description: 'Organize your learning material into topics and subjects that make sense to you.'
    },
    {
      number: 2,
      title: 'Add Questions',
      description: 'Create flashcards with questions and answers, or import from existing decks.'
    },
    {
      number: 3,
      title: 'Start Learning',
      description: 'Review cards at scientifically optimized intervals to maximize retention.'
    },
    {
      number: 4,
      title: 'Track Progress',
      description: 'Monitor your learning with detailed statistics and beautiful visualizations.'
    }
  ];
  
  return (
    <section id="how-it-works" className="py-20 bg-cream">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bree font-bold text-navy mb-4">
            How It Works
          </h2>
          <p className="text-xl text-navy text-opacity-70 max-w-2xl mx-auto">
            Get started in minutes with our simple 4-step process
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connection Line (hidden on mobile and last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-navy bg-opacity-20 -z-10"></div>
              )}
              
              <div className="text-center">
                {/* Step Number */}
                <div className="w-24 h-24 mx-auto mb-4 bg-red rounded-full flex items-center justify-center text-cream text-3xl font-bree font-bold shadow-lg">
                  {step.number}
                </div>
                
                {/* Step Content */}
                <h3 className="text-xl font-bree font-bold text-navy mb-2">
                  {step.title}
                </h3>
                <p className="text-navy text-opacity-70">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};