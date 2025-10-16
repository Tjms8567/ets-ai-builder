import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function Payments() {
  const { t } = useTranslation();

  const plans = [
    {
      name: t('payments.plans.free.name'),
      price: t('payments.plans.free.price'),
      features: [
        t('payments.plans.free.features.0'),
        t('payments.plans.free.features.1'),
        t('payments.plans.free.features.2'),
        t('payments.plans.free.features.3'),
      ],
      popular: false,
      aiModel: 'google/gemini-2.5-flash-lite',
    },
    {
      name: t('payments.plans.basic.name'),
      price: t('payments.plans.basic.price'),
      features: [
        t('payments.plans.basic.features.0'),
        t('payments.plans.basic.features.1'),
        t('payments.plans.basic.features.2'),
        t('payments.plans.basic.features.3'),
        t('payments.plans.basic.features.4'),
      ],
      popular: true,
      aiModel: 'google/gemini-2.5-flash',
    },
    {
      name: t('payments.plans.pro.name'),
      price: t('payments.plans.pro.price'),
      features: [
        t('payments.plans.pro.features.0'),
        t('payments.plans.pro.features.1'),
        t('payments.plans.pro.features.2'),
        t('payments.plans.pro.features.3'),
        t('payments.plans.pro.features.4'),
        t('payments.plans.pro.features.5'),
      ],
      popular: false,
      aiModel: 'google/gemini-2.5-pro',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {t('payments.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('payments.description')}
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card 
                className={`relative hover-lift shadow-card h-full ${
                  plan.popular ? 'border-primary border-2 shadow-glow' : 'border-2'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="gradient-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  </div>
                )}
                <CardHeader className="text-center pb-8 pt-8">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <div className="mb-4">
                    <span className="text-4xl font-bold">{plan.price.split('/')[0]}</span>
                    {plan.price.includes('/') && (
                      <span className="text-muted-foreground">/{plan.price.split('/')[1]}</span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${
                      plan.popular ? 'gradient-primary text-white hover-lift' : ''
                    }`}
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    {t('payments.subscribe')}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
