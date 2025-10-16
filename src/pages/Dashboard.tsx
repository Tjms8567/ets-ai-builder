import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layout, Wand2, FolderOpen, Terminal, Sparkles } from "lucide-react";

export default function Dashboard() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Layout,
      title: t('dashboard.startTemplate'),
      description: t('dashboard.startTemplateDesc'),
      to: "/templates",
      gradient: "from-primary to-primary-light",
    },
    {
      icon: Wand2,
      title: t('dashboard.customWizard'),
      description: t('dashboard.customWizardDesc'),
      to: "/wizard",
      gradient: "from-accent to-accent-light",
    },
    {
      icon: FolderOpen,
      title: t('dashboard.myProjects'),
      description: t('dashboard.myProjectsDesc'),
      to: "/projects",
      gradient: "from-primary-light to-accent",
    },
    {
      icon: Terminal,
      title: t('dashboard.advancedPrompt'),
      description: t('dashboard.advancedPromptDesc'),
      to: "/prompt-builder",
      gradient: "from-accent-light to-primary",
    },
  ];

  return (
    <div className="min-h-screen gradient-mesh">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center space-y-6 mb-16"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border border-primary/20"
          >
            <Sparkles className="h-4 w-4 text-primary animate-pulse-subtle" />
            <span className="text-sm font-medium text-primary">{t('dashboard.welcome')}</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight"
          >
            <span className="text-gradient-primary">
              {t('hero.title')}
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            {t('hero.description')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Button size="lg" className="gradient-primary text-white hover-lift hover-glow text-lg px-8 py-6 relative group overflow-hidden">
              <span className="relative z-10">{t('hero.cta')}</span>
              <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Button>
          </motion.div>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.to}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.4, 
                delay: 0.5 + index * 0.1,
                ease: [0.25, 0.1, 0.25, 1]
              }}
            >
              <Link to={feature.to}>
                <Card className="group relative overflow-hidden cursor-pointer border border-border/50 hover:border-primary/50 transition-all h-full bg-card/50 backdrop-blur hover-lift">
                  {/* Animated gradient background */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient}`} />
                  </div>
                  
                  <CardHeader className="relative">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-glow-primary transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                      <feature.icon className="h-7 w-7 text-white" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="relative">
                    <div className="flex items-center text-primary group-hover:translate-x-2 transition-transform">
                      <span className="text-sm font-medium">Get Started</span>
                      <span className="ml-2 group-hover:ml-3 transition-all">→</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
