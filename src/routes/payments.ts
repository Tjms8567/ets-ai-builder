import express from 'express';
import Joi from 'joi';
import { supabase } from '../services/supabase';
import { PaymentService } from '../services/paymentService';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { logger } from '../utils/logger';
import { LanguageRequest } from '../middleware/languageMiddleware';
import { paymentRateLimit } from '../middleware/rateLimiter';

const router = express.Router();
const paymentService = PaymentService.getInstance();

// Validation schemas
const subscribeSchema = Joi.object({
  plan: Joi.string().valid('basic', 'pro').required(),
  currency: Joi.string().valid('USD', 'BDT').required(),
  paymentMethod: Joi.string().valid('stripe', 'ssl_commerz').required()
});

const webhookSchema = Joi.object({
  provider: Joi.string().valid('stripe', 'ssl_commerz').required()
});

// Helper function to get bilingual response
const getBilingualResponse = (req: LanguageRequest, enMessage: string, bnMessage: string) => ({
  en: enMessage,
  bn: bnMessage
});

// GET /api/payments/pricing
router.get('/pricing', (req: LanguageRequest, res) => {
  try {
    const { currency = 'USD' } = req.query;
    const pricing = paymentService.getPricing(currency as 'USD' | 'BDT');

    res.json({
      success: true,
      data: { pricing, currency },
      message: getBilingualResponse(
        req,
        'Pricing information retrieved',
        'মূল্য তথ্য পুনরুদ্ধার করা হয়েছে'
      )
    });
  } catch (error) {
    logger.error('Pricing fetch error:', error);
    res.status(500).json({
      success: false,
      message: getBilingualResponse(
        req,
        'Internal server error',
        'অভ্যন্তরীণ সার্ভার ত্রুটি'
      )
    });
  }
});

// POST /api/payments/subscribe
router.post('/subscribe', authenticateToken, paymentRateLimit, async (req: AuthRequest, res) => {
  try {
    const { error, value } = subscribeSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Validation error: ' + error.details[0].message,
          'যাচাইকরণ ত্রুটি: ' + error.details[0].message
        )
      });
    }

    const { plan, currency, paymentMethod } = value;
    const userId = req.user!.id;
    const userEmail = req.user!.email;

    // Get pricing
    const pricing = paymentService.getPricing(currency);
    const planPricing = pricing[plan];
    const amount = planPricing.price;

    // Create success and cancel URLs
    const baseUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const successUrl = `${baseUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${baseUrl}/payment/cancel`;
    const failUrl = `${baseUrl}/payment/failed`;

    if (paymentMethod === 'stripe') {
      // Handle Stripe payment
      if (currency === 'BDT') {
        return res.status(400).json({
          success: false,
          message: getBilingualResponse(
            req,
            'Stripe does not support BDT currency. Please use SSL Commerz.',
            'স্ট্রাইপ BDT মুদ্রা সমর্থন করে না। অনুগ্রহ করে SSL Commerz ব্যবহার করুন।'
          )
        });
      }

      // Create or get Stripe customer
      let customerId = req.user!.stripe_customer_id;
      if (!customerId) {
        const customerResult = await paymentService.createStripeCustomer(userEmail, req.user!.email);
        if (!customerResult.success) {
          return res.status(500).json({
            success: false,
            message: getBilingualResponse(
              req,
              'Failed to create customer: ' + customerResult.error,
              'গ্রাহক তৈরি করতে ব্যর্থ: ' + customerResult.error
            )
          });
        }
        customerId = customerResult.customerId!;

        // Update user with Stripe customer ID
        await supabase
          .from('users')
          .update({ stripe_customer_id: customerId })
          .eq('id', userId);
      }

      // Create checkout session
      const sessionResult = await paymentService.createStripeCheckoutSession(
        customerId,
        plan,
        currency,
        successUrl,
        cancelUrl
      );

      if (!sessionResult.success) {
        return res.status(500).json({
          success: false,
          message: getBilingualResponse(
            req,
            'Failed to create payment session: ' + sessionResult.error,
            'পেমেন্ট সেশন তৈরি করতে ব্যর্থ: ' + sessionResult.error
          )
        });
      }

      res.json({
        success: true,
        data: {
          sessionId: sessionResult.sessionId,
          url: sessionResult.url,
          amount,
          currency,
          plan
        },
        message: getBilingualResponse(
          req,
          'Payment session created successfully',
          'পেমেন্ট সেশন সফলভাবে তৈরি হয়েছে'
        )
      });
    } else if (paymentMethod === 'ssl_commerz') {
      // Handle SSL Commerz payment
      if (currency !== 'BDT') {
        return res.status(400).json({
          success: false,
          message: getBilingualResponse(
            req,
            'SSL Commerz only supports BDT currency',
            'SSL Commerz শুধুমাত্র BDT মুদ্রা সমর্থন করে'
          )
        });
      }

      // Create SSL Commerz session
      const sessionResult = await paymentService.createSSLCommerzSession(
        amount,
        currency,
        plan,
        userEmail,
        req.user!.email,
        successUrl,
        failUrl,
        cancelUrl
      );

      if (!sessionResult.success) {
        return res.status(500).json({
          success: false,
          message: getBilingualResponse(
            req,
            'Failed to create payment session: ' + sessionResult.error,
            'পেমেন্ট সেশন তৈরি করতে ব্যর্থ: ' + sessionResult.error
          )
        });
      }

      res.json({
        success: true,
        data: {
          sessionId: sessionResult.sessionId,
          url: sessionResult.url,
          amount,
          currency,
          plan
        },
        message: getBilingualResponse(
          req,
          'Payment session created successfully',
          'পেমেন্ট সেশন সফলভাবে তৈরি হয়েছে'
        )
      });
    } else {
      return res.status(400).json({
        success: false,
        message: getBilingualResponse(
          req,
          'Invalid payment method',
          'অবৈধ পেমেন্ট পদ্ধতি'
        )
      });
    }
  } catch (error) {
    logger.error('Payment subscription error:', error);
    res.status(500).json({
      success: false,
      message: getBilingualResponse(
        req,
        'Internal server error during payment',
        'পেমেন্টের সময় অভ্যন্তরীণ সার্ভার ত্রুটি'
      )
    });
  }
});

// POST /api/payments/stripe-webhook
router.post('/stripe-webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  try {
    const signature = req.headers['stripe-signature'] as string;
    const payload = req.body;

    const webhookResult = await paymentService.handleStripeWebhook(payload, signature);

    if (!webhookResult.success) {
      return res.status(400).json({
        success: false,
        message: webhookResult.error
      });
    }

    const event = webhookResult.event;

    // Handle different event types
    switch (event.type) {
      case 'checkout.session.completed':
        await handleStripePaymentSuccess(event.data.object);
        break;
      case 'customer.subscription.updated':
        await handleStripeSubscriptionUpdate(event.data.object);
        break;
      case 'customer.subscription.deleted':
        await handleStripeSubscriptionCancel(event.data.object);
        break;
      default:
        logger.info(`Unhandled Stripe event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    logger.error('Stripe webhook error:', error);
    res.status(400).json({
      success: false,
      message: 'Webhook error'
    });
  }
});

// POST /api/payments/ssl-callback
router.post('/ssl-callback', async (req, res) => {
  try {
    const { val_id, amount, currency, value_a, status } = req.body;

    if (status === 'VALID' || status === 'VALIDATED') {
      // Verify payment
      const verificationResult = await paymentService.verifySSLCommerzPayment(
        val_id,
        parseFloat(amount),
        currency
      );

      if (verificationResult.success && verificationResult.isValid) {
        // Find user by email or other identifier
        // Update user plan
        const plan = value_a; // This should be the plan from the payment

        // Here you would typically find the user and update their plan
        // For now, we'll just log the successful payment
        logger.info(`SSL Commerz payment successful: ${val_id}, Plan: ${plan}`);

        res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment/success?session_id=${val_id}`);
      } else {
        res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment/failed`);
      }
    } else {
      res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment/failed`);
    }
  } catch (error) {
    logger.error('SSL Commerz callback error:', error);
    res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/payment/failed`);
  }
});

// Helper functions for Stripe webhook handling
async function handleStripePaymentSuccess(session: any) {
  try {
    const customerId = session.customer;
    const plan = session.metadata.plan;
    const currency = session.metadata.currency;

    // Find user by Stripe customer ID
    const { data: user, error } = await supabase
      .from('users')
      .select('id')
      .eq('stripe_customer_id', customerId)
      .single();

    if (error || !user) {
      logger.error('User not found for Stripe customer:', customerId);
      return;
    }

    // Update user plan
    await supabase
      .from('users')
      .update({ plan })
      .eq('id', user.id);

    // Record payment transaction
    await supabase
      .from('payment_transactions')
      .insert({
        user_id: user.id,
        provider: 'stripe',
        transaction_id: session.id,
        amount: session.amount_total / 100, // Convert from cents
        currency: currency.toUpperCase(),
        plan,
        status: 'completed'
      });

    logger.info(`Stripe payment processed: User ${user.id}, Plan: ${plan}`);
  } catch (error) {
    logger.error('Error handling Stripe payment success:', error);
  }
}

async function handleStripeSubscriptionUpdate(subscription: any) {
  try {
    const customerId = subscription.customer;
    const status = subscription.status;

    // Find user by Stripe customer ID
    const { data: user, error } = await supabase
      .from('users')
      .select('id, plan')
      .eq('stripe_customer_id', customerId)
      .single();

    if (error || !user) {
      logger.error('User not found for Stripe subscription update:', customerId);
      return;
    }

    // Update plan based on subscription status
    let newPlan = 'free';
    if (status === 'active') {
      // Determine plan from subscription items
      const items = subscription.items.data;
      if (items.length > 0) {
        const priceId = items[0].price.id;
        // Map price ID to plan (you'd need to implement this mapping)
        newPlan = 'basic'; // Simplified for now
      }
    }

    await supabase
      .from('users')
      .update({ plan: newPlan })
      .eq('id', user.id);

    logger.info(`Stripe subscription updated: User ${user.id}, Status: ${status}, Plan: ${newPlan}`);
  } catch (error) {
    logger.error('Error handling Stripe subscription update:', error);
  }
}

async function handleStripeSubscriptionCancel(subscription: any) {
  try {
    const customerId = subscription.customer;

    // Find user by Stripe customer ID
    const { data: user, error } = await supabase
      .from('users')
      .select('id')
      .eq('stripe_customer_id', customerId)
      .single();

    if (error || !user) {
      logger.error('User not found for Stripe subscription cancellation:', customerId);
      return;
    }

    // Downgrade to free plan
    await supabase
      .from('users')
      .update({ plan: 'free' })
      .eq('id', user.id);

    logger.info(`Stripe subscription cancelled: User ${user.id} downgraded to free`);
  } catch (error) {
    logger.error('Error handling Stripe subscription cancellation:', error);
  }
}

export default router;