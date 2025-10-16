import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Globe, Smartphone, Server, BarChart3, Search,
  Sparkles, Zap, Rocket, Target, TrendingUp
} from "lucide-react";

interface Solution {
  title: string;
  description: string;
  category: string;
  prompt: string;
  icon: any;
}

export default function Solutions() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isAuthenticated] = useState(false); // TODO: Connect to actual auth

  const solutions: Solution[] = [
    // WEBSITES
    { title: "Affiliate Review & Comparison Sites", description: "Sites for promoting products with affiliate links and tracking commissions", category: "website", prompt: "Create an affiliate review and comparison website with product cards, comparison tables, affiliate link tracking, and commission analytics", icon: TrendingUp },
    { title: "AI Chatbot Landing Page", description: "Promote AI-powered chatbot solutions with interactive demos", category: "website", prompt: "Build an AI chatbot landing page with interactive demo, feature showcase, pricing tiers, and CTA sections", icon: Sparkles },
    { title: "App Landing Page", description: "Promote your app & drive downloads", category: "website", prompt: "Create an app landing page with hero section, feature highlights, screenshots gallery, testimonials, and app store download buttons", icon: Smartphone },
    { title: "Consultant & Freelancer Portfolio", description: "Build high-impact personal brand websites", category: "website", prompt: "Design a consultant portfolio with services section, case studies, testimonials, contact form, and booking calendar", icon: Target },
    { title: "Course & Online Learning Landing", description: "High-converting course pages that drive enrollments", category: "website", prompt: "Build an online course landing page with curriculum overview, instructor bio, student testimonials, pricing, and enrollment form", icon: Target },
    { title: "Custom AI Landing Page", description: "Product launch pages, app landing pages, and more", category: "website", prompt: "Create a modern AI product landing page with animated hero, feature sections, pricing table, and newsletter signup", icon: Rocket },
    { title: "Documentation Sites", description: "Create and manage project or product documentation", category: "website", prompt: "Build a documentation website with searchable content, sidebar navigation, code syntax highlighting, and dark mode", icon: Globe },
    { title: "Ebook & Lead Magnet Landing", description: "High-converting ebook and lead magnet pages", category: "website", prompt: "Create an ebook landing page with preview, benefits list, author bio, testimonials, and email capture form", icon: Target },
    { title: "Event Landing Page", description: "Conference websites, ticketing pages, and more", category: "website", prompt: "Design an event landing page with countdown timer, schedule, speaker profiles, ticket tiers, and registration form", icon: Zap },
    { title: "HR & Job Board Website", description: "Connect talent with opportunities", category: "website", prompt: "Build a job board with job listings, search filters, company profiles, application forms, and employer dashboard", icon: Target },
    { title: "Marketing Campaign Landing", description: "Lead generation pages, sales funnels, and more", category: "website", prompt: "Create a marketing campaign landing page with compelling hero, benefits sections, social proof, and multi-step lead form", icon: TrendingUp },
    { title: "Membership & Subscription", description: "Launch subscription-based platforms", category: "website", prompt: "Build a membership website with subscription tiers, member-only content areas, payment integration, and user dashboard", icon: Server },
    { title: "Newsletter Landing Page", description: "Full marketing funnels and interactive tutorials", category: "website", prompt: "Design a newsletter landing page with previous issues showcase, subscriber benefits, archive, and signup form with preferences", icon: Globe },
    { title: "Newsletter Platforms", description: "Design, send, and manage email newsletters", category: "website", prompt: "Create a newsletter platform with template builder, subscriber management, campaign analytics, and automated sending", icon: Server },
    { title: "Nonprofit & Fundraising", description: "Professional fundraising pages that maximize donations", category: "website", prompt: "Build a nonprofit website with mission statement, impact stories, donation forms with progress tracking, and volunteer signup", icon: Target },
    { title: "Personal Blog", description: "Portfolio websites, newsletters, and more", category: "website", prompt: "Create a personal blog with article grid, categories, tags, author profile, social sharing, and comment system", icon: Globe },
    { title: "Podcast & Content Creator", description: "Attract and retain subscribers", category: "website", prompt: "Design a podcast website with episode player, show notes, guest profiles, subscription options, and newsletter integration", icon: Sparkles },
    { title: "Portfolio Websites", description: "Showcase individual or company work and achievements", category: "website", prompt: "Build a portfolio website with project grid, case study pages, about section, skills showcase, and contact form", icon: Target },
    { title: "Product Hunt Launch Page", description: "High-impact launch pages for maximum visibility", category: "website", prompt: "Create a Product Hunt launch page with product demo video, feature highlights, maker story, early bird offers, and upvote CTA", icon: Rocket },
    { title: "Product Launch Page", description: "Capture attention and drive sales", category: "website", prompt: "Build a product launch page with countdown timer, product showcase, pre-order form, early bird pricing, and social proof", icon: Rocket },
    { title: "SaaS Landing Page", description: "Professional, high-performance landing pages", category: "website", prompt: "Create a SaaS landing page with value proposition, feature sections, integration showcase, testimonials, pricing, and demo request", icon: Zap },
    { title: "SaaS Pricing & Comparison", description: "Conversion-optimized layouts and plan comparisons", category: "website", prompt: "Design a SaaS pricing page with feature comparison table, plan toggle (monthly/yearly), FAQ section, and CTA buttons", icon: TrendingUp },
    { title: "Small Business Website", description: "E-commerce stores, service pages, and more", category: "website", prompt: "Build a small business website with services overview, about us, team profiles, portfolio, testimonials, and contact form", icon: Globe },
    { title: "Startup Landing Page", description: "Investor pitch pages, product showcases", category: "website", prompt: "Create a startup landing page with problem-solution sections, product demo, team bios, investor info, and pitch deck download", icon: Rocket },
    { title: "Startup MVP Showcase", description: "Validate MVPs with high-converting pages", category: "website", prompt: "Build an MVP showcase page with product walkthrough, beta signup, feedback form, roadmap, and early adopter benefits", icon: Sparkles },
    { title: "Waitlist & Pre-Launch Landing", description: "Capture early user interest before launch", category: "website", prompt: "Create a waitlist landing page with email capture, social sharing incentives, countdown timer, and referral tracking", icon: Target },
    { title: "Web3 & Crypto Project", description: "Modern designs and investor-focused messaging", category: "website", prompt: "Build a Web3 project website with tokenomics, roadmap timeline, team profiles, whitepaper download, and wallet connection", icon: Zap },
    { title: "Webinar & Virtual Event", description: "Optimized landing pages for webinars", category: "website", prompt: "Design a webinar landing page with speaker bios, agenda, registration form, countdown timer, and automated email reminders", icon: Target },
    { title: "Website Analytics", description: "Monitor and analyze website traffic", category: "website", prompt: "Create a website analytics dashboard with traffic charts, user behavior flows, conversion funnels, and real-time visitor tracking", icon: BarChart3 },

    // FRONTEND APPS
    { title: "3D Model Viewers", description: "High-performance 3D model rendering apps", category: "frontend", prompt: "Build a 3D model viewer app with drag-to-rotate, zoom controls, lighting adjustments, and screenshot capture", icon: Smartphone },
    { title: "AI Art Generators", description: "Digital art tools that leverage AI", category: "frontend", prompt: "Create an AI art generator with prompt input, style selection, image generation, gallery view, and download options", icon: Sparkles },
    { title: "Calendar Applications", description: "Scheduling, event management, and reminders", category: "frontend", prompt: "Build a calendar app with month/week/day views, event creation, drag-to-reschedule, reminders, and export to ICS", icon: Smartphone },
    { title: "Digital Whiteboards", description: "Collaborative brainstorming and visual planning", category: "frontend", prompt: "Create a digital whiteboard with drawing tools, shapes, sticky notes, real-time collaboration, and export to image", icon: Smartphone },
    { title: "E-commerce Storefronts", description: "Online stores with payment and catalog management", category: "frontend", prompt: "Build an e-commerce storefront with product grid, filters, shopping cart, checkout flow, and order tracking", icon: Smartphone },
    { title: "Event Management Platforms", description: "Real-time scheduling and engagement", category: "frontend", prompt: "Create an event management platform with event creation, RSVP tracking, attendee lists, check-in system, and analytics", icon: Smartphone },
    { title: "Feedback Collection Apps", description: "Gather user feedback on design and usability", category: "frontend", prompt: "Build a feedback collection app with rating widgets, comment forms, screenshot annotation, and feedback dashboard", icon: Smartphone },
    { title: "Flashcard Apps", description: "Study tools with spaced repetition", category: "frontend", prompt: "Create a flashcard app with deck creation, spaced repetition algorithm, progress tracking, and study statistics", icon: Smartphone },
    { title: "Interactive Games", description: "Games playable directly in web browsers", category: "frontend", prompt: "Build an interactive web game with game mechanics, scoring system, levels, leaderboard, and responsive controls", icon: Smartphone },
    { title: "Interactive Maps & Geolocation", description: "Real-time mapping with geolocation", category: "frontend", prompt: "Create an interactive map app with location markers, search, route planning, real-time tracking, and custom overlays", icon: Smartphone },
    { title: "Interactive Tutorials", description: "Engage and educate users", category: "frontend", prompt: "Build an interactive tutorial platform with step-by-step guides, progress tracking, quizzes, and completion certificates", icon: Smartphone },
    { title: "Invoice Generators", description: "Create and send invoices efficiently", category: "frontend", prompt: "Create an invoice generator with item lists, tax calculations, client management, PDF export, and email sending", icon: Smartphone },
    { title: "Kanban Boards", description: "Task tracking and project management", category: "frontend", prompt: "Build a Kanban board with drag-and-drop cards, custom columns, task details, labels, due dates, and team assignment", icon: Smartphone },
    { title: "Math Solvers", description: "Problem-solving platforms", category: "frontend", prompt: "Create a math solver app with equation input, step-by-step solutions, graphing calculator, and formula reference", icon: Smartphone },
    { title: "Meditation & Mindfulness Apps", description: "Personalized meditation with AI-driven techniques", category: "frontend", prompt: "Build a meditation app with guided sessions, breathing exercises, progress tracking, ambient sounds, and daily reminders", icon: Smartphone },
    { title: "Mind Mapping Tools", description: "Map ideas visually with collaboration", category: "frontend", prompt: "Create a mind mapping tool with node creation, drag connections, colors and icons, zoom/pan, and export to image", icon: Smartphone },
    { title: "Music & Media Players", description: "Interactive music and video players", category: "frontend", prompt: "Build a media player with playlist management, playback controls, volume mixer, equalizer, and shuffle/repeat modes", icon: Smartphone },
    { title: "Onboarding Flows", description: "Walkthroughs and tutorials for users", category: "frontend", prompt: "Create an onboarding flow with step indicators, tooltips, interactive demos, progress tracking, and skip options", icon: Smartphone },
    { title: "Press & Media Kit Page", description: "Media-friendly press kit pages", category: "frontend", prompt: "Build a press kit page with brand assets download, company info, press releases, media contact, and high-res images", icon: Globe },
    { title: "Product Configurators", description: "Dynamic product customization", category: "frontend", prompt: "Create a product configurator with option selectors, real-time preview, price updates, custom text input, and add to cart", icon: Smartphone },
    { title: "Quiz Platforms", description: "Create and share custom quizzes", category: "frontend", prompt: "Build a quiz platform with question types, timer, scoring, results page, social sharing, and analytics", icon: Smartphone },
    { title: "Real Estate & Property Listing", description: "Showcase properties with engaging pages", category: "frontend", prompt: "Create a real estate listing app with property cards, image galleries, filters, map view, and contact forms", icon: Smartphone },
    { title: "Resume Builders", description: "Interactive UI templates and export-ready designs", category: "frontend", prompt: "Build a resume builder with template selection, section editor, live preview, PDF export, and ATS optimization tips", icon: Smartphone },
    { title: "Social Media Apps", description: "Social media experiences for product previews", category: "frontend", prompt: "Create a social media app with post feed, like/comment, profile pages, follow system, and image upload", icon: Smartphone },
    { title: "Stock Market Trackers", description: "AI-powered insights and real-time portfolio management", category: "frontend", prompt: "Build a stock market tracker with real-time quotes, portfolio tracking, price charts, watchlists, and news feed", icon: Smartphone },
    { title: "SVG Editors", description: "Scalable vector graphics with editing tools", category: "frontend", prompt: "Create an SVG editor with drawing tools, shape library, path editing, layers panel, and export to SVG/PNG", icon: Smartphone },
    { title: "Time Trackers", description: "Automated reporting and time tracking", category: "frontend", prompt: "Build a time tracker with start/stop timer, project categorization, time logs, reports, and productivity analytics", icon: Smartphone },
    { title: "Trivia & Puzzle Games", description: "Interactive quiz games with AI-generated questions", category: "frontend", prompt: "Create a trivia game with multiple categories, difficulty levels, scoring, leaderboard, and daily challenges", icon: Smartphone },
    { title: "UI Frameworks", description: "Building and managing UI component libraries", category: "frontend", prompt: "Build a UI framework showcase with component demos, code examples, customization options, and documentation", icon: Smartphone },
    { title: "Web-Based Graphic Design Tools", description: "AI-powered design automation", category: "frontend", prompt: "Create a graphic design tool with templates, drag-and-drop editor, text styling, image filters, and export options", icon: Smartphone },

    // FULL-STACK APPS
    { title: "Auction & Bidding Platforms", description: "Online auction marketplaces with bid automation", category: "fullstack", prompt: "Build an auction platform with item listings, real-time bidding, bid history, automatic winner selection, and payment integration", icon: Server },
    { title: "Carbon Footprint Calculators", description: "Personalized carbon reduction insights", category: "fullstack", prompt: "Create a carbon footprint calculator with activity inputs, emission calculations, reduction tips, and progress tracking", icon: Server },
    { title: "CMS Platforms", description: "Managing and publishing digital content", category: "fullstack", prompt: "Build a CMS with content editor, media library, user roles, publishing workflow, and API for frontend consumption", icon: Server },
    { title: "CRM Systems", description: "AI-powered CRM automation", category: "fullstack", prompt: "Create a CRM system with contact management, deal pipeline, email integration, task tracking, and sales analytics", icon: Server },
    { title: "Customer Feedback Tools", description: "Gathering and analyzing customer feedback", category: "fullstack", prompt: "Build a feedback tool with surveys, NPS scoring, sentiment analysis, feedback dashboard, and automated follow-ups", icon: Server },
    { title: "Dating Applications", description: "Connecting individuals based on interests", category: "fullstack", prompt: "Create a dating app with user profiles, matching algorithm, chat messaging, like/pass system, and privacy controls", icon: Server },
    { title: "Ecommerce Websites", description: "Selling products or services online", category: "fullstack", prompt: "Build an ecommerce website with product catalog, shopping cart, payment gateway, order management, and customer accounts", icon: Server },
    { title: "Event Management Solutions", description: "Organizing events, RSVPs, and ticketing", category: "fullstack", prompt: "Create an event management system with event creation, ticket sales, attendee registration, check-in app, and analytics", icon: Server },
    { title: "Interactive Storytelling Apps", description: "Dynamic, user-driven storytelling", category: "fullstack", prompt: "Build an interactive story app with branching narratives, user choices, progress saving, and multiple endings", icon: Server },
    { title: "Job Matching Platforms", description: "Connecting job seekers with employers", category: "fullstack", prompt: "Create a job matching platform with candidate profiles, job postings, AI matching, application tracking, and interview scheduling", icon: Server },
    { title: "Language Learning Tools", description: "Multimedia, games, and quizzes for learning", category: "fullstack", prompt: "Build a language learning platform with lessons, vocabulary flashcards, pronunciation practice, quizzes, and progress tracking", icon: Server },
    { title: "Learning Platforms", description: "Educational content and learner progress tracking", category: "fullstack", prompt: "Create a learning platform with course catalog, video lessons, assignments, quizzes, certificates, and student dashboard", icon: Server },
    { title: "Mentorship Platforms", description: "AI-powered matchmaking and career growth", category: "fullstack", prompt: "Build a mentorship platform with mentor profiles, matching algorithm, session scheduling, goal tracking, and messaging", icon: Server },
    { title: "Micro Blogging Platforms", description: "Publishing articles or short posts", category: "fullstack", prompt: "Create a micro blogging platform with post editor, follows, likes, comments, hashtags, and personalized feed", icon: Server },
    { title: "Peer-to-Peer Lending Platforms", description: "Secure, transparent lending powered by AI", category: "fullstack", prompt: "Build a P2P lending platform with loan requests, investor dashboard, risk assessment, payment processing, and transaction history", icon: Server },
    { title: "Project Management Tools", description: "AI-enhanced project tracking", category: "fullstack", prompt: "Create a project management tool with task boards, Gantt charts, team collaboration, file sharing, and time tracking", icon: Server },
    { title: "Remote Work & Coliving Platforms", description: "Flexible coliving solutions with AI-enhanced search", category: "fullstack", prompt: "Build a coliving platform with property listings, amenity filters, booking system, community features, and reviews", icon: Server },
    { title: "SEO Tools", description: "Optimizing website visibility on search engines", category: "fullstack", prompt: "Create an SEO tool with keyword research, site audits, backlink analysis, rank tracking, and optimization recommendations", icon: Server },
    { title: "Short-Term Rental Platforms", description: "Rental marketplaces with intelligent search", category: "fullstack", prompt: "Build a rental platform with property listings, booking calendar, payment processing, reviews, and host/guest messaging", icon: Server },
    { title: "Survey Builders", description: "Creating and distributing surveys or forms", category: "fullstack", prompt: "Create a survey builder with drag-and-drop form editor, logic branching, response collection, analytics, and export options", icon: Server },
    { title: "Telemedicine Platforms", description: "AI-driven virtual consultations", category: "fullstack", prompt: "Build a telemedicine platform with doctor profiles, appointment booking, video consultations, prescription management, and patient records", icon: Server },

    // DASHBOARDS
    { title: "Ad Campaign Dashboards", description: "Real-time advertising performance insights", category: "dashboard", prompt: "Create an ad campaign dashboard with performance metrics, ROI tracking, A/B test results, spend analysis, and recommendations", icon: BarChart3 },
    { title: "AI-Powered Business Insights", description: "Real-time insights and AI recommendations", category: "dashboard", prompt: "Build a business insights dashboard with KPI tracking, trend analysis, predictive forecasting, and AI-powered recommendations", icon: BarChart3 },
    { title: "Customer Support Dashboards", description: "Real-time analytics on support interactions", category: "dashboard", prompt: "Create a support dashboard with ticket metrics, response times, customer satisfaction scores, agent performance, and trends", icon: BarChart3 },
    { title: "Data Visualization Dashboards", description: "Representing data graphically", category: "dashboard", prompt: "Build a data visualization dashboard with customizable charts, data filters, export options, and interactive visualizations", icon: BarChart3 },
    { title: "Ecommerce Analytics Tools", description: "Tracking conversion rates and cart abandonment", category: "dashboard", prompt: "Create an ecommerce analytics dashboard with sales metrics, conversion funnels, product performance, and customer insights", icon: BarChart3 },
    { title: "Energy Consumption Dashboards", description: "Track usage and optimize for sustainability", category: "dashboard", prompt: "Build an energy dashboard with consumption tracking, cost analysis, efficiency recommendations, and environmental impact metrics", icon: BarChart3 },
    { title: "Esports & Gaming Performance", description: "Live analytics and historical data", category: "dashboard", prompt: "Create a gaming performance dashboard with match statistics, player rankings, win rates, skill progression, and team analytics", icon: BarChart3 },
    { title: "Financial Management Platforms", description: "Budgeting, investment tracking, wealth management", category: "dashboard", prompt: "Build a financial dashboard with account balances, expense tracking, budget vs actual, investment portfolio, and financial goals", icon: BarChart3 },
    { title: "Fitness & Workout Dashboards", description: "Real-time fitness tracking with AI insights", category: "dashboard", prompt: "Create a fitness dashboard with workout logs, progress charts, calorie tracking, personal records, and goal milestones", icon: BarChart3 },
    { title: "Fleet Management Dashboards", description: "Smart tracking to improve efficiency", category: "dashboard", prompt: "Build a fleet management dashboard with vehicle locations, maintenance schedules, fuel consumption, driver performance, and route optimization", icon: BarChart3 },
    { title: "Incident Response Dashboards", description: "AI-powered monitoring and automated resolution", category: "dashboard", prompt: "Create an incident response dashboard with real-time alerts, incident tracking, resolution times, root cause analysis, and team coordination", icon: BarChart3 },
    { title: "Influencer Marketing Dashboards", description: "Campaign tracking and ROI analysis", category: "dashboard", prompt: "Build an influencer marketing dashboard with campaign performance, engagement metrics, audience insights, ROI tracking, and influencer comparison", icon: BarChart3 },
  ];

  const categories = [
    { value: "all", label: "All Solutions", icon: Sparkles },
    { value: "website", label: "Websites", icon: Globe },
    { value: "frontend", label: "Frontend Apps", icon: Smartphone },
    { value: "fullstack", label: "Full-Stack Apps", icon: Server },
    { value: "dashboard", label: "Dashboards", icon: BarChart3 },
  ];

  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSolutions = solutions.filter(solution => {
    const matchesCategory = activeCategory === "all" || solution.category === activeCategory;
    const matchesSearch = solution.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         solution.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSolutionClick = (solution: Solution) => {
    if (isAuthenticated) {
      // Navigate to prompt builder with pre-filled prompt
      navigate('/prompt-builder', { state: { initialPrompt: solution.prompt } });
    } else {
      // Navigate to signup
      navigate('/signup', { state: { returnTo: '/prompt-builder', prompt: solution.prompt } });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-mesh py-12">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4 glass px-4 py-2">
            <Sparkles className="w-4 h-4 mr-2 inline" />
            100+ Pre-Built Solutions
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient-primary">Let AI help you build</span>
            <br />
            <span className="text-foreground">your next big idea</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            eT'sAi lets you turn your idea into a real, working app or website without writing code.
            Choose from our solution library and watch AI build it for you.
          </p>

          {/* Search */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search solutions... (e.g., 'ecommerce', 'dashboard', 'AI chatbot')"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 text-lg glass border-2"
              />
            </div>
          </div>
        </motion.div>

        {/* Category Tabs */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-8">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto gap-2 bg-transparent">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <TabsTrigger
                  key={category.value}
                  value={category.value}
                  className="glass data-[state=active]:gradient-primary data-[state=active]:text-white h-12"
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {category.label}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>

        {/* Results Count */}
        <div className="mb-6 text-center">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredSolutions.length}</span> solutions
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSolutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(index * 0.05, 1) }}
              >
                <Card 
                  className="h-full hover-lift shadow-card border-2 hover:border-primary/50 cursor-pointer group glass"
                  onClick={() => handleSolutionClick(solution)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="p-3 rounded-lg bg-gradient-primary/10 group-hover:bg-gradient-primary/20 transition-colors">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <Badge variant="outline" className="capitalize">
                        {solution.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-gradient-primary transition-all">
                      {solution.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {solution.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      className="w-full gradient-primary text-white hover-lift group-hover:shadow-glow-primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSolutionClick(solution);
                      }}
                    >
                      <Rocket className="w-4 h-4 mr-2" />
                      {isAuthenticated ? 'Start Building' : 'Sign Up to Build'}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredSolutions.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-2xl font-semibold mb-2">No solutions found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your search or browse all categories
            </p>
            <Button onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}>
              Clear Filters
            </Button>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center glass rounded-2xl p-12 border-2"
        >
          <h2 className="text-3xl font-bold mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Use our Advanced Prompt Builder to describe exactly what you want to build, 
            and let AI create a custom solution for you.
          </p>
          <Button 
            size="lg" 
            className="gradient-primary text-white hover-lift shadow-glow-primary"
            onClick={() => navigate('/prompt-builder')}
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Try Advanced Prompt Builder
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
