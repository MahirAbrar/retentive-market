import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';
import { XCircle, ArrowLeft, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';

export const PaymentCancel: React.FC = () => {
  const navigate = useNavigate();

  const handleRetryPayment = () => {
    // Navigate back to pricing section
    navigate('/#pricing');
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mb-8"
          >
            <div className="w-24 h-24 bg-red bg-opacity-20 rounded-full flex items-center justify-center mx-auto">
              <XCircle className="w-12 h-12 text-red" />
            </div>
          </motion.div>

          <h1 className="text-4xl font-bree font-bold text-navy mb-4">
            Payment Cancelled
          </h1>

          <p className="text-xl text-navy text-opacity-80 mb-8">
            No worries! Your payment was cancelled and you haven't been charged.
          </p>

          <div className="bg-white rounded-2xl p-8 mb-8 shadow-lg">
            <h2 className="text-2xl font-bree font-bold text-navy mb-4">
              Why Choose Retentive?
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-left">
                <CreditCard className="w-6 h-6 text-green flex-shrink-0" />
                <p className="text-navy text-opacity-80">
                  <span className="font-bold">14-day free trial</span> - Try it risk-free
                </p>
              </div>
              <div className="flex items-center gap-3 text-left">
                <CreditCard className="w-6 h-6 text-green flex-shrink-0" />
                <p className="text-navy text-opacity-80">
                  <span className="font-bold">Cancel anytime</span> - No long-term commitment
                </p>
              </div>
              <div className="flex items-center gap-3 text-left">
                <CreditCard className="w-6 h-6 text-green flex-shrink-0" />
                <p className="text-navy text-opacity-80">
                  <span className="font-bold">Just $3/month</span> - Less than a coffee
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              onClick={handleRetryPayment}
            >
              Try Again
            </Button>
            <Link to="/">
              <Button variant="secondary" size="lg">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>

          <p className="text-sm text-navy text-opacity-60 mt-8">
            Questions? Contact us at support@retentive.app
          </p>
        </motion.div>
      </Container>
    </div>
  );
};