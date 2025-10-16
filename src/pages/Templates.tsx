import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye } from "lucide-react";

export default function Templates() {
  const { t } = useTranslation();

  const templates = [
    {
      name: "E-commerce Store",
      description: "Full-featured online store with cart and checkout",
      category: "E-commerce",
      thumbnail: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600",
    },
    {
      name: "Restaurant Menu",
      description: "Beautiful menu showcase with online ordering",
      category: "Restaurant",
      thumbnail: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600",
    },
    {
      name: "Portfolio",
      description: "Showcase your work with style",
      category: "Portfolio",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
    },
    {
      name: "Blog",
      description: "Share your stories and insights",
      category: "Blog",
      thumbnail: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600",
    },
    {
      name: "Service Business",
      description: "Professional services website",
      category: "Business",
      thumbnail: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600",
    },
    {
      name: "Education Platform",
      description: "Online courses and learning management",
      category: "Education",
      thumbnail: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {t('nav.templates')}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from professionally designed templates and customize them to your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template, index) => (
            <motion.div
              key={template.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover-lift shadow-card border-2 hover:border-primary/50 group">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={template.thumbnail}
                    alt={template.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <Badge className="absolute top-3 right-3 bg-primary">
                    {template.category}
                  </Badge>
                  <Button
                    size="icon"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 hover:bg-white"
                  >
                    <Eye className="h-5 w-5 text-primary" />
                  </Button>
                </div>
                <CardHeader>
                  <CardTitle>{template.name}</CardTitle>
                  <CardDescription>{template.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full gradient-primary text-white hover-lift">
                    Use Template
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
