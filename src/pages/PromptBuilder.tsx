import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Send, Zap } from "lucide-react";
import { toast } from "sonner";

export default function PromptBuilder() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [prompt, setPrompt] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'user' | 'assistant', content: string }>>([]);
  const [selectedModel, setSelectedModel] = useState("google/gemini-2.5-flash-lite");
  const [creditsUsed, setCreditsUsed] = useState(0);
  const [dailyLimit] = useState(5); // Free tier limit

  // Pre-fill prompt from navigation state (from Solutions page)
  useEffect(() => {
    if (location.state?.initialPrompt) {
      setPrompt(location.state.initialPrompt);
    }
  }, [location.state]);

  const aiModels = [
    { 
      value: "google/gemini-2.5-flash-lite", 
      label: "Gemini Flash Lite", 
      tier: "free",
      description: "Fast & efficient for simple tasks"
    },
    { 
      value: "google/gemini-2.5-flash", 
      label: "Gemini Flash", 
      tier: "basic",
      description: "Balanced performance & quality"
    },
    { 
      value: "google/gemini-2.5-pro", 
      label: "Gemini Pro", 
      tier: "pro",
      description: "Maximum quality & capabilities"
    },
  ];

  const handleSendPrompt = () => {
    if (!prompt.trim()) return;

    // Check credit limits
    if (creditsUsed >= dailyLimit) {
      toast.error(t('promptBuilder.creditLimitReached'));
      return;
    }

    setChatHistory([...chatHistory, { role: 'user', content: prompt }]);
    setPrompt("");
    setCreditsUsed(prev => prev + 1);
    
    // Simulate AI response
    setTimeout(() => {
      setChatHistory(prev => [...prev, { 
        role: 'assistant', 
        content: t('promptBuilder.aiResponse')
      }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Sparkles className="h-6 w-6 text-primary" />
                <h1 className="text-4xl font-bold text-gradient-primary">
                  {t('promptBuilder.title')}
                </h1>
              </div>
              <p className="text-muted-foreground text-lg">
                {t('promptBuilder.description')}
              </p>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-2 shadow-card">
              <Zap className="w-4 h-4 mr-2" />
              {creditsUsed}/{dailyLimit} {t('promptBuilder.creditsUsed')}
            </Badge>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chat/Prompt Area */}
          <Card className="shadow-card border-2">
            <CardHeader>
              <CardTitle>AI Chat</CardTitle>
              <CardDescription>
                Describe what you want to build, refine with follow-ups
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Chat History */}
              <div className="min-h-96 max-h-96 overflow-y-auto space-y-4 p-4 bg-muted/30 rounded-lg">
                {chatHistory.length === 0 ? (
                  <div className="flex items-center justify-center h-full text-muted-foreground">
                    Start by describing your project...
                  </div>
                ) : (
                  chatHistory.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-lg ${
                        message.role === 'user' 
                          ? 'bg-primary text-primary-foreground ml-8' 
                          : 'bg-card mr-8'
                      }`}
                    >
                      {message.content}
                    </motion.div>
                  ))
                )}
              </div>

              {/* Input Area */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t('promptBuilder.selectModel')}</label>
                  <Select value={selectedModel} onValueChange={setSelectedModel}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {aiModels.map((model) => (
                        <SelectItem key={model.value} value={model.value}>
                          <div className="flex items-center justify-between w-full">
                            <span>{model.label}</span>
                            <Badge variant="outline" className="ml-2">
                              {model.tier}
                            </Badge>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    {aiModels.find(m => m.value === selectedModel)?.description}
                  </p>
                </div>
                
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={t('promptBuilder.placeholder')}
                  className="min-h-24 resize-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendPrompt();
                    }
                  }}
                />
                <Button
                  onClick={handleSendPrompt}
                  className="w-full gradient-primary text-white hover-lift"
                  size="lg"
                  disabled={creditsUsed >= dailyLimit}
                >
                  <Send className="h-4 w-4 mr-2" />
                  {t('promptBuilder.send')}
                </Button>
                {creditsUsed >= dailyLimit && (
                  <p className="text-sm text-destructive text-center">
                    {t('promptBuilder.upgradePrompt')}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Live Preview */}
          <Card className="shadow-card border-2">
            <CardHeader>
              <CardTitle>Live Preview</CardTitle>
              <CardDescription>
                See your changes in real-time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted/30 rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                <div className="text-center text-muted-foreground">
                  <Sparkles className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Preview will appear here</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
