import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Wizard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    businessType: "",
    features: [] as string[],
    theme: "",
    businessName: "",
    description: "",
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const businessTypes = [
    { value: "ecommerce", label: t('wizard.businessTypes.ecommerce') },
    { value: "restaurant", label: t('wizard.businessTypes.restaurant') },
    { value: "portfolio", label: t('wizard.businessTypes.portfolio') },
    { value: "blog", label: t('wizard.businessTypes.blog') },
    { value: "service", label: t('wizard.businessTypes.service') },
    { value: "education", label: t('wizard.businessTypes.education') },
  ];

  const featureOptions = [
    { id: "products", label: t('wizard.features.products') },
    { id: "cart", label: t('wizard.features.cart') },
    { id: "auth", label: t('wizard.features.auth') },
    { id: "payments", label: t('wizard.features.payments') },
    { id: "booking", label: t('wizard.features.booking') },
    { id: "blog", label: t('wizard.features.blog') },
    { id: "gallery", label: t('wizard.features.gallery') },
    { id: "contact", label: t('wizard.features.contact') },
  ];

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Generate website
      navigate('/wizard/preview');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const toggleFeature = (featureId: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(featureId)
        ? prev.features.filter(f => f !== featureId)
        : [...prev.features, featureId]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-medium text-muted-foreground">
              Step {step} of {totalSteps}
            </h2>
            <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="shadow-card border-2">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <CardTitle className="text-2xl">
                    {t(`wizard.step${step}`)}
                  </CardTitle>
                </div>
                <CardDescription>
                  {step === 1 && "Choose the type of business you want to build"}
                  {step === 2 && "Select the features you need"}
                  {step === 3 && "Customize your website's appearance"}
                  {step === 4 && "Add your business information"}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Step 1: Business Type */}
                {step === 1 && (
                  <div className="space-y-4">
                    <Label>Select Business Type</Label>
                    <Select
                      value={formData.businessType}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, businessType: value }))}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Choose your business type..." />
                      </SelectTrigger>
                      <SelectContent>
                        {businessTypes.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Step 2: Features */}
                {step === 2 && (
                  <div className="space-y-4">
                    <Label>Select Features</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {featureOptions.map(feature => (
                        <div key={feature.id} className="flex items-center space-x-2 p-4 rounded-lg border hover:bg-accent/50 transition-colors cursor-pointer">
                          <Checkbox
                            id={feature.id}
                            checked={formData.features.includes(feature.id)}
                            onCheckedChange={() => toggleFeature(feature.id)}
                          />
                          <Label htmlFor={feature.id} className="cursor-pointer flex-1">
                            {feature.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Design */}
                {step === 3 && (
                  <div className="space-y-4">
                    <div>
                      <Label>Choose Theme</Label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-2">
                        {['modern', 'classic', 'minimal'].map(theme => (
                          <div
                            key={theme}
                            onClick={() => setFormData(prev => ({ ...prev, theme }))}
                            className={`p-6 rounded-lg border-2 cursor-pointer transition-all hover-scale ${
                              formData.theme === theme ? 'border-primary shadow-glow' : 'border-border'
                            }`}
                          >
                            <div className="w-full h-20 rounded gradient-primary mb-2" />
                            <p className="text-sm font-medium capitalize text-center">{theme}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Content */}
                {step === 4 && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="businessName">{t('wizard.content.businessName')}</Label>
                      <Input
                        id="businessName"
                        value={formData.businessName}
                        onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                        placeholder="Enter your business name..."
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">{t('wizard.content.description')}</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Describe your business..."
                        className="mt-2 min-h-32"
                      />
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    disabled={step === 1}
                  >
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    {t('wizard.back')}
                  </Button>
                  <Button
                    onClick={handleNext}
                    className="gradient-primary text-white hover-lift"
                  >
                    {step === totalSteps ? (
                      <>
                        <Sparkles className="h-4 w-4 mr-2" />
                        {t('wizard.generate')}
                      </>
                    ) : (
                      <>
                        {t('wizard.next')}
                        <ChevronRight className="h-4 w-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
