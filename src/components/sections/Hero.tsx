import React from 'react';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';

export const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 bg-cream">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bree font-bold text-navy mb-6 leading-tight">
              Master Any Subject with{' '}
              <span className="text-red">Spaced Repetition</span>
            </h1>
            <p className="text-xl text-navy text-opacity-80 mb-8 leading-relaxed">
              Science-backed learning that moves knowledge from short-term to long-term memory. 
              Study smarter, not harder.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" size="lg">
                Start Free Trial
              </Button>
              <Button variant="secondary" size="lg">
                See How It Works
              </Button>
            </div>
            <p className="mt-6 text-sm text-navy text-opacity-60">
              No credit card required • 14-day free trial
            </p>
          </div>
          
          {/* Placeholder for App Screenshot */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="bg-gradient-to-br from-red to-green opacity-10 absolute inset-0 rounded-2xl"></div>
              <div className="relative z-10">
                <div className="bg-navy bg-opacity-5 rounded-lg p-6 mb-4">
                  <div className="h-4 bg-navy bg-opacity-20 rounded w-3/4 mb-3"></div>
                  <div className="h-4 bg-navy bg-opacity-10 rounded w-full mb-3"></div>
                  <div className="h-4 bg-navy bg-opacity-10 rounded w-5/6"></div>
                </div>
                <div className="flex gap-3">
                  <div className="bg-red bg-opacity-20 rounded-lg p-4 flex-1">
                    <div className="h-3 bg-red bg-opacity-40 rounded w-full"></div>
                  </div>
                  <div className="bg-green bg-opacity-20 rounded-lg p-4 flex-1">
                    <div className="h-3 bg-green bg-opacity-40 rounded w-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};