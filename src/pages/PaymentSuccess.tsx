import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';
import { CheckCircle, ArrowRight, Loader } from 'lucide-react';
import { motion } from 'framer-motion';
import { verifyPaymentSuccess } from '../services/stripe';

export const PaymentSuccess: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [verified, setVerified] = useState(false);
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    const verifyPayment = async () => {
      if (sessionId) {
        try {
          await verifyPaymentSuccess(sessionId);
          setVerified(true);
        } catch (error) {
          console.error('Error verifying payment:', error);
        }
      }
      setLoading(false);
    };

    verifyPayment();
  }, [sessionId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <Container>
          <div className="text-center">
            <Loader className="w-12 h-12 text-navy animate-spin mx-auto mb-4" />
            <p className="text-xl text-navy">Verifying your payment...</p>
          </div>
        </Container>
      </div>
    );
  }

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
            <div className="w-24 h-24 bg-green rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
          </motion.div>

          <h1 className="text-4xl font-bree font-bold text-navy mb-4">
            Welcome to Retentive!
          </h1>

          <p className="text-xl text-navy text-opacity-80 mb-8">
            Your subscription is now active. Get ready to unlock your superhuman memory!
          </p>

          <div className="bg-white rounded-2xl p-8 mb-8 shadow-lg">
            <h2 className="text-2xl font-bree font-bold text-navy mb-4">
              What's Next?
            </h2>
            <div className="space-y-4 text-left">
              <div className="flex items-start gap-3">
                <div className="bg-green bg-opacity-20 rounded-full p-2 flex-shrink-0">
                  <ArrowRight className="w-4 h-4 text-green" />
                </div>
                <div>
                  <h3 className="font-bold text-navy mb-1">Download the App</h3>
                  <p className="text-navy text-opacity-70">
                    Get Retentive on your phone and desktop to start learning anywhere
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-green bg-opacity-20 rounded-full p-2 flex-shrink-0">
                  <ArrowRight className="w-4 h-4 text-green" />
                </div>
                <div>
                  <h3 className="font-bold text-navy mb-1">Create Your First Topic</h3>
                  <p className="text-navy text-opacity-70">
                    Start with a subject you're passionate about learning
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-green bg-opacity-20 rounded-full p-2 flex-shrink-0">
                  <ArrowRight className="w-4 h-4 text-green" />
                </div>
                <div>
                  <h3 className="font-bold text-navy mb-1">Set Your Schedule</h3>
                  <p className="text-navy text-opacity-70">
                    Choose your learning mode and stick to the review schedule
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/download">
              <Button variant="primary" size="lg">
                Download Retentive Now
              </Button>
            </Link>
            <Link to="/">
              <Button variant="secondary" size="lg">
                Back to Home
              </Button>
            </Link>
          </div>

          <p className="text-sm text-navy text-opacity-60 mt-8">
            Need help? Contact us at support@retentive.app
          </p>
        </motion.div>
      </Container>
    </div>
  );
};