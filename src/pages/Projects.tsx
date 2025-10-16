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
    <div className="min-h-screen gradient-mesh py-12">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4"
        >
          <div>
            <h1 className="text-4xl font-bold mb-2 text-gradient-primary">{t('projects.title')}</h1>
            <p className="text-muted-foreground">Manage all your websites in one place</p>
          </div>
          <Link to="/wizard">
            <Button className="gradient-primary text-white hover-lift hover-glow relative group overflow-hidden">
              <span className="relative z-10 flex items-center">
                <Plus className="h-4 w-4 mr-2" />
                New Project
              </span>
              <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Card className="group overflow-hidden hover-lift bg-card/50 backdrop-blur border border-border/50 hover:border-primary/50 transition-all">
                <div className="relative h-48 overflow-hidden bg-muted">
                  <motion.img
                    src={project.thumbnail}
                    alt={project.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-3 right-3">
                    <Badge
                      variant={project.status === 'deployed' ? 'default' : 'secondary'}
                      className={`${project.status === 'deployed' ? 'bg-primary shadow-glow-primary' : 'glass'} backdrop-blur`}
                    >
                      {t(`projects.status.${project.status}`)}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="group-hover:text-primary transition-colors">{project.name}</CardTitle>
                  <CardDescription>Updated {project.lastUpdated}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" className="flex-1 hover:border-primary/50 transition-fast">
                      <Edit className="h-3 w-3 mr-1" />
                      {t('projects.actions.edit')}
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 hover:border-primary/50 transition-fast">
                      <Rocket className="h-3 w-3 mr-1" />
                      {t('projects.actions.deploy')}
                    </Button>
                    <Button size="sm" variant="outline" className="hover:border-primary/50 transition-fast">
                      <Github className="h-3 w-3 mr-1" />
                      GitHub
                    </Button>
                    <Button size="sm" variant="outline" className="hover:border-primary/50 transition-fast">
                      <Users className="h-3 w-3 mr-1" />
                      Share
                    </Button>
                    <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10 transition-fast">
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
