import { loadStripe, Stripe } from '@stripe/stripe-js';
import axios from 'axios';

// Initialize Stripe
let stripePromise: Promise<Stripe | null>;

const getStripe = () => {
  if (!stripePromise) {
    const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

    if (!publishableKey) {
      console.error('Stripe publishable key is not set');
      return null;
    }

    stripePromise = loadStripe(publishableKey);
  }
  return stripePromise;
};

// API Base URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Price IDs - These should match your Stripe Dashboard
export const PRICE_IDS = {
  MONTHLY: import.meta.env.VITE_STRIPE_MONTHLY_PRICE_ID || 'price_monthly_placeholder',
  ANNUAL: import.meta.env.VITE_STRIPE_ANNUAL_PRICE_ID || 'price_annual_placeholder',
};

// Subscription Plans
export type SubscriptionPlan = 'free_trial' | 'monthly' | 'annual';

interface CreateCheckoutSessionParams {
  priceId?: string;
  plan: SubscriptionPlan;
  customerEmail?: string;
  successUrl?: string;
  cancelUrl?: string;
}

/**
 * Create a Stripe Checkout Session
 */
export const createCheckoutSession = async ({
  priceId,
  plan,
  customerEmail,
  successUrl,
  cancelUrl,
}: CreateCheckoutSessionParams) => {
  try {
    // For free trial, we still create a checkout session but with trial period
    const sessionData = {
      priceId: plan === 'monthly' ? PRICE_IDS.MONTHLY : PRICE_IDS.ANNUAL,
      customerEmail,
      successUrl: successUrl || `${window.location.origin}/payment/success`,
      cancelUrl: cancelUrl || `${window.location.origin}/payment/cancel`,
      trialDays: plan === 'free_trial' ? 14 : 0,
    };

    // Call your backend to create the session
    const response = await axios.post(`${API_URL}/stripe/create-checkout-session`, sessionData);

    const { sessionId } = response.data;

    // Redirect to Stripe Checkout
    const stripe = await getStripe();
    if (!stripe) {
      throw new Error('Stripe not initialized');
    }

    const { error } = await stripe.redirectToCheckout({ sessionId });

    if (error) {
      throw error;
    }

    return { sessionId };
  } catch (error) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
};

/**
 * Create a customer portal session for subscription management
 */
export const createCustomerPortalSession = async (customerId: string) => {
  try {
    const response = await axios.post(`${API_URL}/stripe/customer-portal`, {
      customerId,
    });

    const { url } = response.data;

    // Redirect to Stripe Customer Portal
    window.location.href = url;

    return { url };
  } catch (error) {
    console.error('Error creating customer portal session:', error);
    throw error;
  }
};

/**
 * Get subscription status for a customer
 */
export const getSubscriptionStatus = async (customerId: string) => {
  try {
    const response = await axios.get(`${API_URL}/stripe/subscription/${customerId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching subscription status:', error);
    throw error;
  }
};

/**
 * Handle pricing button clicks
 */
export const handlePricingClick = async (plan: SubscriptionPlan) => {
  try {
    // Show loading state (you can pass a callback for this)
    console.log(`Processing ${plan} subscription...`);

    // Check if user is logged in (implement your auth check)
    const userEmail = localStorage.getItem('userEmail'); // Replace with your auth system

    // Create checkout session
    await createCheckoutSession({
      plan,
      customerEmail: userEmail || undefined,
    });
  } catch (error) {
    console.error('Error handling pricing click:', error);
    // Show error message to user
    alert('Something went wrong. Please try again.');
  }
};

/**
 * Verify payment success
 */
export const verifyPaymentSuccess = async (sessionId: string) => {
  try {
    const response = await axios.get(`${API_URL}/stripe/verify-session/${sessionId}`);
    return response.data;
  } catch (error) {
    console.error('Error verifying payment:', error);
    throw error;
  }
};

// Utility function to format price
export const formatPrice = (amount: number, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

// Check if Stripe is properly configured
export const isStripeConfigured = () => {
  const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
  const apiUrl = import.meta.env.VITE_API_URL;

  if (!publishableKey || publishableKey.includes('placeholder')) {
    console.warn('Stripe publishable key not configured');
    return false;
  }

  if (!apiUrl) {
    console.warn('API URL not configured');
    return false;
  }

  return true;
};