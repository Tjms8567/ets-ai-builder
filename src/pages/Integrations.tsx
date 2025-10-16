import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Database, Github, Rocket, Brain, CreditCard, Phone, Mail } from "lucide-react";

export default function Integrations() {
  const { t } = useTranslation();

  const integrations = [
    {
      icon: Database,
      name: t('integrations.supabase'),
      description: "Authentication, Database, and Storage",
      connected: false,
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Github,
      name: t('integrations.github'),
      description: "Version control and deployment",
      connected: false,
      color: "from-gray-700 to-gray-900",
    },
    {
      icon: Rocket,
      name: t('integrations.vercel'),
      description: "Deploy your websites instantly",
      connected: false,
      color: "from-black to-gray-800",
    },
    {
      icon: Brain,
      name: t('integrations.openai'),
      description: "AI-powered code generation",
      connected: false,
      color: "from-primary to-primary-light",
    },
    {
      icon: CreditCard,
      name: t('integrations.stripe'),
      description: "Accept online payments",
      connected: false,
      color: "from-blue-500 to-purple-600",
    },
    {
      icon: CreditCard,
      name: t('integrations.sslcommerz'),
      description: "Bangladesh payment gateway",
      connected: false,
      color: "from-accent to-accent-light",
    },
    {
      icon: Phone,
      name: t('integrations.twilio'),
      description: "SMS and phone verification",
      connected: false,
      color: "from-red-500 to-pink-600",
    },
    {
      icon: Mail,
      name: t('integrations.google'),
      description: "Google OAuth login",
      connected: false,
      color: "from-blue-500 to-red-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{t('integrations.title')}</h1>
          <p className="text-muted-foreground">Connect third-party services to enhance your websites</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((integration, index) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="hover-lift shadow-card border-2 hover:border-primary/50 h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${integration.color} flex items-center justify-center shadow-glow`}>
                      <integration.icon className="h-6 w-6 text-white" />
                    </div>
                    {integration.connected ? (
                      <Badge className="bg-primary">
                        {t('integrations.connected')}
                      </Badge>
                    ) : (
                      <Badge variant="outline">
                        Not Connected
                      </Badge>
                    )}
                  </div>
                  <CardTitle>{integration.name}</CardTitle>
                  <CardDescription>{integration.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    className={integration.connected ? "w-full" : "w-full gradient-primary text-white hover-lift"}
                    variant={integration.connected ? "outline" : "default"}
                  >
                    {integration.connected ? t('integrations.configure') : t('integrations.connect')}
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
