import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Rocket, Github, Users, Trash2, Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function Projects() {
  const { t } = useTranslation();

  // Mock projects data
  const projects = [
    {
      id: 1,
      name: "My E-commerce Store",
      status: "deployed",
      lastUpdated: "2 hours ago",
      thumbnail: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400",
    },
    {
      id: 2,
      name: "Restaurant Website",
      status: "draft",
      lastUpdated: "1 day ago",
      thumbnail: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">{t('projects.title')}</h1>
            <p className="text-muted-foreground">Manage all your websites in one place</p>
          </div>
          <Link to="/wizard">
            <Button className="gradient-primary text-white hover-lift">
              <Plus className="h-4 w-4 mr-2" />
              New Project
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover-lift shadow-card border-2 hover:border-primary/50">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge
                      variant={project.status === 'deployed' ? 'default' : 'secondary'}
                      className={project.status === 'deployed' ? 'bg-primary' : ''}
                    >
                      {t(`projects.status.${project.status}`)}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle>{project.name}</CardTitle>
                  <CardDescription>Updated {project.lastUpdated}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Edit className="h-3 w-3 mr-1" />
                      {t('projects.actions.edit')}
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <Rocket className="h-3 w-3 mr-1" />
                      {t('projects.actions.deploy')}
                    </Button>
                    <Button size="sm" variant="outline">
                      <Github className="h-3 w-3 mr-1" />
                      GitHub
                    </Button>
                    <Button size="sm" variant="outline">
                      <Users className="h-3 w-3 mr-1" />
                      Share
                    </Button>
                    <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
