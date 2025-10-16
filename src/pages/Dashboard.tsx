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
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">{t('dashboard.welcome')}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold">
            <span className="bg-clip-text text-transparent gradient-hero">
              {t('hero.title')}
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('hero.description')}
          </p>

          <Button size="lg" className="gradient-primary text-white hover-lift text-lg px-8 py-6">
            {t('hero.cta')}
          </Button>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.to}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={feature.to}>
                <Card className="group hover-lift cursor-pointer border-2 hover:border-primary/50 transition-all h-full shadow-card">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-glow group-hover:scale-110 transition-transform`}>
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full justify-start text-primary">
                      Get Started →
                    </Button>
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
