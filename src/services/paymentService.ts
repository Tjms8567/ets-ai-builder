import Stripe from 'stripe';
import axios from 'axios';
import { logger } from '../utils/logger';

export class PaymentService {
  private static instance: PaymentService;
  private stripe: Stripe;

  constructor() {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error('STRIPE_SECRET_KEY environment variable is required');
    }

    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2023-10-16',
    });
  }

  static getInstance(): PaymentService {
    if (!PaymentService.instance) {
      PaymentService.instance = new PaymentService();
    }
    return PaymentService.instance;
  }

  // Stripe payment methods
  async createStripeCustomer(email: string, name?: string): Promise<{ success: boolean; customerId?: string; error?: string }> {
    try {
      const customer = await this.stripe.customers.create({
        email,
        name,
      });

      return {
        success: true,
        customerId: customer.id
      };
    } catch (error: any) {
      logger.error('Stripe customer creation error:', error);
      return {
        success: false,
        error: error.message || 'Failed to create Stripe customer'
      };
    }
  }

  async createStripeCheckoutSession(
    customerId: string,
    plan: 'basic' | 'pro',
    currency: 'USD' | 'BDT' = 'USD',
    successUrl: string,
    cancelUrl: string
  ): Promise<{ success: boolean; sessionId?: string; url?: string; error?: string }> {
    try {
      const prices = {
        basic: {
          USD: 'price_basic_usd', // Replace with actual Stripe price IDs
          BDT: 'price_basic_bdt'
        },
        pro: {
          USD: 'price_pro_usd',
          BDT: 'price_pro_bdt'
        }
      };

      const priceId = prices[plan][currency];

      const session = await this.stripe.checkout.sessions.create({
        customer: customerId,
        payment_method_types: ['card'],
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        mode: 'subscription',
        success_url: successUrl,
        cancel_url: cancelUrl,
        metadata: {
          plan,
          currency
        }
      });

      return {
        success: true,
        sessionId: session.id,
        url: session.url
      };
    } catch (error: any) {
      logger.error('Stripe checkout session creation error:', error);
      return {
        success: false,
        error: error.message || 'Failed to create checkout session'
      };
    }
  }

  async handleStripeWebhook(payload: string, signature: string): Promise<{ success: boolean; event?: any; error?: string }> {
    try {
      const event = this.stripe.webhooks.constructEvent(
        payload,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET!
      );

      return {
        success: true,
        event
      };
    } catch (error: any) {
      logger.error('Stripe webhook verification error:', error);
      return {
        success: false,
        error: error.message || 'Webhook verification failed'
      };
    }
  }

  // SSL Commerz payment methods
  async createSSLCommerzSession(
    amount: number,
    currency: 'BDT',
    plan: 'basic' | 'pro',
    customerEmail: string,
    customerName: string,
    successUrl: string,
    failUrl: string,
    cancelUrl: string
  ): Promise<{ success: boolean; sessionId?: string; url?: string; error?: string }> {
    try {
      const storeId = process.env.SSL_COMMERZ_STORE_ID;
      const storePass = process.env.SSL_COMMERZ_STORE_PASS;
      const isSandbox = process.env.SSL_COMMERZ_SANDBOX === 'true';

      const baseUrl = isSandbox 
        ? 'https://sandbox.sslcommerz.com/gwprocess/v4/api.php'
        : 'https://securepay.sslcommerz.com/gwprocess/v4/api.php';

      const sessionId = `etsai_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      const data = {
        store_id: storeId,
        store_passwd: storePass,
        total_amount: amount,
        currency: currency,
        tran_id: sessionId,
        success_url: successUrl,
        fail_url: failUrl,
        cancel_url: cancelUrl,
        emi_option: 0,
        cus_name: customerName,
        cus_email: customerEmail,
        cus_add1: 'Dhaka',
        cus_city: 'Dhaka',
        cus_country: 'Bangladesh',
        shipping_method: 'NO',
        product_name: `eT'sAi ${plan} Plan`,
        product_category: 'Software',
        product_profile: 'general',
        value_a: plan,
        value_b: 'etsai_subscription'
      };

      const response = await axios.post(baseUrl, data, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      });

      if (response.data.status === 'SUCCESS') {
        return {
          success: true,
          sessionId,
          url: response.data.GatewayPageURL
        };
      } else {
        return {
          success: false,
          error: response.data.failedreason || 'SSL Commerz session creation failed'
        };
      }
    } catch (error: any) {
      logger.error('SSL Commerz session creation error:', error);
      return {
        success: false,
        error: error.message || 'Failed to create SSL Commerz session'
      };
    }
  }

  async verifySSLCommerzPayment(
    sessionId: string,
    amount: number,
    currency: string
  ): Promise<{ success: boolean; isValid?: boolean; error?: string }> {
    try {
      const storeId = process.env.SSL_COMMERZ_STORE_ID;
      const storePass = process.env.SSL_COMMERZ_STORE_PASS;
      const isSandbox = process.env.SSL_COMMERZ_SANDBOX === 'true';

      const baseUrl = isSandbox 
        ? 'https://sandbox.sslcommerz.com/gwprocess/v4/api.php'
        : 'https://securepay.sslcommerz.com/gwprocess/v4/api.php';

      const data = {
        store_id: storeId,
        store_passwd: storePass,
        val_id: sessionId,
        format: 'json'
      };

      const response = await axios.post(baseUrl, data, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      });

      if (response.data.status === 'VALID' || response.data.status === 'VALIDATED') {
        return {
          success: true,
          isValid: true
        };
      } else {
        return {
          success: true,
          isValid: false
        };
      }
    } catch (error: any) {
      logger.error('SSL Commerz payment verification error:', error);
      return {
        success: false,
        error: error.message || 'Failed to verify SSL Commerz payment'
      };
    }
  }

  // Get pricing information
  getPricing(currency: 'USD' | 'BDT' = 'USD') {
    const pricing = {
      USD: {
        basic: {
          price: 9.99,
          features: ['Up to 5 projects', 'Basic AI generation', 'GitHub integration', 'Email support']
        },
        pro: {
          price: 29.99,
          features: ['Unlimited projects', 'Advanced AI generation', 'GitHub integration', 'Vercel deployment', 'Priority support', 'Custom domains']
        }
      },
      BDT: {
        basic: {
          price: 999,
          features: ['Up to 5 projects', 'Basic AI generation', 'GitHub integration', 'Email support']
        },
        pro: {
          price: 2999,
          features: ['Unlimited projects', 'Advanced AI generation', 'GitHub integration', 'Vercel deployment', 'Priority support', 'Custom domains']
        }
      }
    };

    return pricing[currency];
  }
}