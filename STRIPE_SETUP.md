# Stripe Integration Setup Guide for Retentive

This guide will walk you through setting up Stripe payments for your Retentive marketing website.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Stripe Account Setup](#stripe-account-setup)
3. [Backend Requirements](#backend-requirements)
4. [Frontend Setup](#frontend-setup)
5. [Testing](#testing)
6. [Deployment Checklist](#deployment-checklist)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Accounts
- [ ] Stripe account (create at https://stripe.com)
- [ ] Backend server (Node.js, Python, Ruby, etc.)
- [ ] Domain with HTTPS for production

### Technical Requirements
- [ ] Node.js 18+ installed
- [ ] npm or yarn package manager
- [ ] Backend API server ready
- [ ] Environment variables management

---

## Stripe Account Setup

### 1. Create Stripe Products

Log into your Stripe Dashboard and create the following products:

#### Free Trial Setup
- No product needed (handled via trial period on subscriptions)
- 14-day trial period on all subscriptions

#### Monthly Subscription
```
Product Name: Retentive Monthly
Price: $3.00 USD
Billing Period: Monthly
Product ID: Save this for later use
Price ID: price_xxxx (save this)
```

#### Annual Subscription
```
Product Name: Retentive Annual
Price: $30.00 USD
Billing Period: Yearly
Product ID: Save this for later use
Price ID: price_yyyy (save this)
```

### 2. Get Your API Keys

Navigate to **Developers > API Keys**:

```
Test Mode Keys:
- Publishable key: pk_test_... (for frontend)
- Secret key: sk_test_... (for backend only!)

Production Keys (when ready):
- Publishable key: pk_live_...
- Secret key: sk_live_...
```

**⚠️ NEVER expose secret keys in frontend code!**

### 3. Configure Webhooks

Go to **Developers > Webhooks** and add endpoint:

```
Endpoint URL: https://your-backend.com/api/stripe/webhook
Events to listen for:
- checkout.session.completed
- customer.subscription.created
- customer.subscription.updated
- customer.subscription.deleted
- invoice.payment_succeeded
- invoice.payment_failed
```

Save the webhook signing secret: `whsec_...`

---

## Backend Requirements

Your backend API needs to handle the following endpoints:

### 1. Create Checkout Session
```
POST /api/stripe/create-checkout-session
Body: {
  priceId: string,
  customerEmail?: string,
  trialDays?: number
}
Response: {
  sessionId: string,
  url: string
}
```

### 2. Handle Webhooks
```
POST /api/stripe/webhook
Headers: {
  'stripe-signature': string
}
Body: Raw Stripe event
```

### 3. Get Subscription Status
```
GET /api/stripe/subscription/:customerId
Response: {
  status: 'active' | 'trialing' | 'canceled' | 'past_due',
  currentPeriodEnd: timestamp,
  plan: 'monthly' | 'annual' | 'none'
}
```

### 4. Customer Portal
```
POST /api/stripe/customer-portal
Body: {
  customerId: string
}
Response: {
  url: string (Stripe portal URL)
}
```

### Example Backend Code (Node.js/Express)

```javascript
// server.js
const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const app = express();

// Create checkout session
app.post('/api/stripe/create-checkout-session', async (req, res) => {
  const { priceId, customerEmail } = req.body;

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price: priceId,
        quantity: 1,
      }],
      mode: 'subscription',
      success_url: `${process.env.FRONTEND_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/payment/cancel`,
      customer_email: customerEmail,
      subscription_data: {
        trial_period_days: 14, // Free trial
      },
    });

    res.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Webhook handler
app.post('/api/stripe/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      // Save customer info to database
      await saveCustomerToDatabase(session);
      break;

    case 'customer.subscription.updated':
      const subscription = event.data.object;
      // Update subscription in database
      await updateSubscriptionInDatabase(subscription);
      break;

    // Handle other events...
  }

  res.json({ received: true });
});
```

---

## Frontend Setup

### 1. Install Dependencies

```bash
npm install @stripe/stripe-js axios react-router-dom
```

### 2. Environment Variables

Create `.env` file:
```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
VITE_API_URL=http://localhost:3001/api
```

Create `.env.production` file:
```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your_key_here
VITE_API_URL=https://api.retentive.app/api
```

### 3. Update .gitignore

Ensure these are in your `.gitignore`:
```
.env
.env.local
.env.production
```

### 4. Stripe Service Implementation

The `src/services/stripe.ts` file has been created with:
- Stripe initialization
- Checkout session creation
- Subscription management

### 5. Update Pricing Component

The Pricing component now includes:
- Click handlers for each pricing tier
- Loading states during checkout
- Error handling

### 6. Payment Result Pages

- Success page shows confirmation
- Cancel page allows retry
- Both pages redirect appropriately

---

## Testing

### Test Card Numbers

Use these test cards in Stripe's test mode:

```
Success: 4242 4242 4242 4242
Requires Auth: 4000 0025 0000 3155
Declined: 4000 0000 0000 9995
```

Any future date for expiry, any 3 digits for CVC.

### Testing Webhooks Locally

Install Stripe CLI:
```bash
# macOS
brew install stripe/stripe-cli/stripe

# Windows
scoop install stripe

# Linux
# Download from https://github.com/stripe/stripe-cli
```

Forward webhooks to local server:
```bash
stripe listen --forward-to localhost:3001/api/stripe/webhook
```

### Test Scenarios

1. **Free Trial Start**
   - Click "Start Free Trial"
   - Enter test card
   - Verify no charge for 14 days

2. **Monthly Subscription**
   - Select monthly plan
   - Complete checkout
   - Verify $3 charge

3. **Annual Subscription**
   - Select annual plan
   - Complete checkout
   - Verify $30 charge

4. **Subscription Management**
   - Cancel subscription
   - Update payment method
   - Switch plans

---

## Deployment Checklist

### Before Going Live

- [ ] Switch to production Stripe keys
- [ ] Update webhook URLs to production
- [ ] Enable HTTPS on all endpoints
- [ ] Set up proper CORS configuration
- [ ] Configure rate limiting
- [ ] Set up error monitoring (Sentry, etc.)
- [ ] Test payment flow end-to-end
- [ ] Set up customer support email
- [ ] Create refund policy page
- [ ] Add terms of service
- [ ] Add privacy policy

### Security Checklist

- [ ] Secret keys only on backend
- [ ] HTTPS everywhere
- [ ] Webhook signature verification
- [ ] Input validation on all endpoints
- [ ] SQL injection protection
- [ ] Rate limiting implemented
- [ ] Error messages don't leak info

### Monitoring Setup

- [ ] Stripe Dashboard notifications
- [ ] Failed payment alerts
- [ ] Webhook failure monitoring
- [ ] Server error tracking
- [ ] Conversion tracking (Analytics)

---

## Troubleshooting

### Common Issues

#### "No such price" error
- Verify price IDs match Stripe Dashboard
- Check if using test vs live keys consistently

#### Webhook 400 errors
- Verify webhook secret is correct
- Ensure raw body parsing for webhooks
- Check signature verification

#### Checkout not redirecting
- Verify success/cancel URLs are absolute
- Check CORS configuration
- Ensure session creation succeeds

#### Subscription status not updating
- Check webhook events are received
- Verify database updates in webhook handler
- Check webhook signature verification

### Debug Tips

1. **Enable Stripe logs**: Dashboard > Developers > Logs
2. **Use Stripe CLI**: `stripe logs tail` for real-time logs
3. **Check browser console**: For frontend errors
4. **Verify API responses**: Use network tab in browser
5. **Test webhooks**: Use Stripe CLI to replay events

---

## Support Resources

- **Stripe Documentation**: https://stripe.com/docs
- **Stripe Support**: https://support.stripe.com
- **API Reference**: https://stripe.com/docs/api
- **Testing Guide**: https://stripe.com/docs/testing
- **Best Practices**: https://stripe.com/docs/best-practices

---

## Next Steps

1. Set up your Stripe account and create products
2. Implement backend API endpoints
3. Test payment flow in development
4. Deploy to staging environment
5. Complete security review
6. Launch to production

Remember to test thoroughly in Stripe's test mode before going live!