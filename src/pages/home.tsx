import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Smartphone,
  Globe,
  Palette,
  FileText,
  GraduationCap,
  Database,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Github,
  Linkedin,
  Star,
  Phone,
} from "lucide-react";
import { useState } from "react";

const techStack = [
  { name: "Flutter", icon: "🦋" },
  { name: "React", icon: "⚛️" },
  { name: "Node.js", icon: "🟢" },
  { name: "Figma", icon: "🎨" },
];

const skills = [
  { name: "Flutter", icon: Smartphone, color: "from-blue-500 to-cyan-500" },
  { name: "React", icon: Globe, color: "from-cyan-500 to-blue-500" },
  { name: "UI/UX", icon: Palette, color: "from-purple-500 to-pink-500" },
  { name: "System Analysis", icon: FileText, color: "from-pink-500 to-rose-500" },
  { name: "Databases", icon: Database, color: "from-green-500 to-emerald-500" },
  { name: "Full Documentation", icon: GraduationCap, color: "from-orange-500 to-amber-500" },
];

const services = [
  {
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications using Flutter and modern frameworks",
    icon: Smartphone,
    gradient: "from-purple-500 to-blue-500",
  },
  {
    title: "Web Development",
    description: "Modern, responsive websites and web applications with React and Next.js",
    icon: Globe,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "UI/UX Design",
    description: "Beautiful, user-friendly interfaces designed in Figma with modern principles",
    icon: Palette,
    gradient: "from-pink-500 to-purple-500",
  },
  {
    title: "System Analysis",
    description: "Complete system analysis and requirements documentation for your project",
    icon: FileText,
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    title: "Graduation Projects",
    description: "Full-stack graduation projects from idea to implementation with documentation",
    icon: GraduationCap,
    gradient: "from-orange-500 to-rose-500",
  },
  {
    title: "Databases & Backend",
    description: "Scalable backend solutions with modern databases and APIs",
    icon: Database,
    gradient: "from-green-500 to-teal-500",
  },
];

const projects = [
  {
    title: "E-Commerce Mobile App",
    description: "Full-featured shopping app with payment integration",
    image: "/images/project-mobile.png",
    tags: ["Flutter", "Firebase", "UI/UX"],
  },
  {
    title: "Portfolio Website",
    description: "Modern responsive portfolio with animations",
    image: "/images/project-web.png",
    tags: ["React", "Tailwind", "Framer Motion"],
  },
  {
    title: "Healthcare Dashboard",
    description: "Medical records management system",
    image: "/images/project-uiux.png",
    tags: ["UI/UX", "Figma", "React"],
  },
  {
    title: "University Management System",
    description: "Complete system analysis and documentation",
    image: "/images/project-analysis.png",
    tags: ["Analysis", "Documentation", "UML"],
  },
  {
    title: "Food Delivery App",
    description: "Graduation project with full documentation",
    image: "/images/project-graduation.png",
    tags: ["Flutter", "Node.js", "MongoDB"],
  },
];

const packages = [
  {
    name: "Basic Package",
    subtitle: "Perfect for Simple Projects",
    category: "Category D",
    features: [
      "7 UML Diagrams (Use Case, Class, ER, Activity)",
      "5-7 Screens Mobile App",
      "Firebase Authentication (Email & Password)",
      "Basic Firestore Database",
      "Simple CRUD Operations",
      "Basic UI/UX Design (3-4 screens, simple interface)",
      "15-20 Pages Documentation",
      "Basic Word Document",
      "1 Revision",
      "5 Days Doctor Review Period",
    ],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Standard Package",
    subtitle: "Great for University Projects",
    category: "Category C",
    features: [
      "7-10 UML Diagrams (Complete set with Sequence, State, Deployment)",
      "12-18 Screens Mobile App",
      "Firebase Authentication + Google/Phone Login",
      "Organized Firestore Database",
      "Advanced CRUD + Search & Filter",
      "Professional UI/UX Design (5-7 screens, Figma prototype)",
      "70-120 Pages Professional Documentation",
      "12-20 Slides PowerPoint Presentation",
      "Training Video (10-15 minutes)",
      "3-5 Revisions",
      "Support Until Defense",
    ],
    gradient: "from-purple-500 to-pink-500",
    popular: true,
  },
  {
    name: "Professional Package",
    subtitle: "Enterprise-Level Quality",
    category: "Category B",
    features: [
      "10-15 UML Diagrams (Industry Standard with all diagram types)",
      "20+ Screens Mobile App",
      "Multi-factor Authentication",
      "Firebase + Cloud SQL Database",
      "Node.js Backend + RESTful APIs",
      "Admin Dashboard Panel",
      "Advanced Integrations (Maps, Payments, Notifications)",
      "Premium UI/UX Design (Complete Design System, High-Fidelity Prototype)",
      "110-130 Pages Academic Documentation",
      "15-20 Slides Professional Presentation",
      "Training Sessions + Mock Defense",
      "4-5 Major Revisions",
      "Extended Support + Video Tutorials",
    ],
    gradient: "from-pink-500 to-rose-500",
  },
  {
    name: "Elite Package",
    subtitle: "Research-Grade Excellence",
    category: "Category A",
    features: [
      "15+ Advanced UML Diagrams (Enterprise Architecture)",
      "25+ Screens with Clean Architecture/MVVM",
      "Enterprise Security + Encryption",
      "Microservices Architecture + Advanced Backend",
      "Real-time Features + Cloud Functions",
      "Full Admin Dashboard + Analytics",
      "AI/ML Integration (Optional)",
      "Complete Brand Identity + Design System",
      "150-250 Pages Research-Level Documentation",
      "20-30 Slides World-Class Presentation",
      "Comprehensive Training Program",
      "Mock Defense Sessions",
      "Unlimited Revisions During Development",
      "Post-Delivery Support (1 Month)",
    ],
    gradient: "from-orange-500 to-amber-500",
  },
];

const stats = [
  { label: "Projects Delivered", value: "50+", icon: CheckCircle2 },
  { label: "Mobile Apps Built", value: "30+", icon: Smartphone },
  { label: "Students Helped", value: "40+", icon: GraduationCap },
  { label: "Years of Experience", value: "3+", icon: Sparkles },
];

const testimonials = [
  {
    name: "Ahmed Hassan",
    role: "Computer Science Student",
    content: "Sohaila delivered an amazing graduation project! The app was perfect and the documentation helped me get an A+. Highly recommended!",
    image: "/images/testimonial-1.png",
    rating: 5,
  },
  {
    name: "Sara Mohamed",
    role: "Startup Founder",
    content: "Professional work and excellent communication. Sohaila built our mobile app exactly as we envisioned. The UI is stunning!",
    image: "/images/testimonial-2.png",
    rating: 5,
  },
  {
    name: "Omar Khaled",
    role: "Engineering Student",
    content: "Best decision for my graduation project. Sohaila handled everything from design to deployment. Worth every penny!",
    image: "/images/testimonial-3.png",
    rating: 5,
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-purple-blue">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-10" />
        
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 blur-3xl opacity-50 animate-pulse" />
                <img
                  src="/images/profile.png"
                  alt="Sohaila Hesham"
                  className="relative w-40 h-40 rounded-full border-4 border-white/30 shadow-2xl mx-auto object-cover"
                />
              </div>
            </motion.div>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-5xl md:text-7xl font-bold text-white mb-4"
            >
              Sohaila Hesham
            </motion.h1>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-block mb-6"
            >
              <div className="glass-card px-6 py-2 rounded-full">
                <span className="text-white text-lg font-medium">
                  Freelance Developer & Designer
                </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto"
            >
              I build mobile apps, websites, UI/UX designs, and full graduation projects
              for students and clients.
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-wrap gap-4 justify-center mb-12"
            >
              <Button size="lg" className="bg-white text-purple-600 hover:bg-white/90 font-semibold px-8">
                Get Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 font-semibold px-8"
              >
                Hire Sohaila
              </Button>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex gap-6 justify-center items-center"
            >
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="glass-card px-4 py-3 rounded-lg flex items-center gap-2"
                >
                  <span className="text-2xl">{tech.icon}</span>
                  <span className="text-white font-medium">{tech.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/60"
          >
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-white/60 rounded-full" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 blur-3xl" />
                  <img
                    src="/images/profile.png"
                    alt="Sohaila Hesham"
                    className="relative w-full max-w-md rounded-3xl shadow-2xl"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  About <span className="text-gradient">Sohaila</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  I'm Sohaila Hesham, a freelance developer specializing in mobile development,
                  web development, UI/UX, and system analysis. I help students and clients turn
                  ideas into real applications with clean design and modern technologies.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  With years of experience delivering successful projects, I provide end-to-end
                  solutions from concept to deployment, ensuring every project exceeds
                  expectations.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="group"
                    >
                      <Card className="p-4 hover-lift cursor-pointer border-2">
                        <div className={`bg-gradient-to-br ${skill.color} w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                          <skill.icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-semibold text-sm">{skill.name}</h3>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              My <span className="text-gradient">Services</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive development services tailored to your needs
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 h-full hover-lift cursor-pointer group neon-border">
                  <div className={`bg-gradient-to-br ${service.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block mb-4">
              <span className="text-sm font-semibold px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 text-purple-600 border border-purple-500/20">
                Projects by Sohaila Hesham
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="text-gradient">Portfolio</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore some of my recent work and successful projects
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover-lift cursor-pointer group">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 gradient-soft-pink">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Graduation <span className="text-gradient">Packages</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Complete project packages designed for university students
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto mb-12">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold px-6 py-2.5 rounded-full shadow-xl flex items-center gap-2 border-2 border-white/20">
                      <Star className="w-4 h-4 fill-white" />
                      Most Popular
                    </span>
                  </div>
                )}
                <Card className={`relative p-0 h-full overflow-hidden hover-lift transition-all duration-300 ${
                  pkg.popular 
                    ? "border-2 border-purple-500 shadow-2xl shadow-purple-500/20 md:scale-[1.02]" 
                    : "border-border hover:border-muted-foreground/20"
                }`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${pkg.gradient} opacity-5`}></div>
                  
                  <div className="relative p-8">
                    <div className="text-center mb-6">
                      <div className="inline-block mb-3">
                        <span className={`text-xs font-bold px-4 py-1.5 rounded-full bg-gradient-to-r ${pkg.gradient} text-white shadow-lg`}>
                          {pkg.category}
                        </span>
                      </div>
                      <h3 className={`text-2xl font-bold mb-2 bg-gradient-to-br ${pkg.gradient} bg-clip-text text-transparent`}>{pkg.name}</h3>
                      <p className="text-sm text-muted-foreground font-medium">{pkg.subtitle}</p>
                    </div>
                    
                    <div className={`h-1 w-full bg-gradient-to-r ${pkg.gradient} opacity-30 mb-6 rounded-full shadow-sm`}></div>
                    
                    <ul className="space-y-3.5 mb-8">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 group">
                          <div className={`bg-gradient-to-br ${pkg.gradient} rounded-full p-1 flex-shrink-0 mt-0.5 shadow-md group-hover:scale-110 transition-transform`}>
                            <CheckCircle2 className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-sm leading-relaxed text-foreground/90">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      className={`w-full bg-gradient-to-r ${pkg.gradient} text-white hover:opacity-90 hover:scale-105 transition-all shadow-lg hover:shadow-xl h-12 text-base font-semibold`}
                    >
                      Get Started
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl p-6 border border-purple-500/20 backdrop-blur-sm">
              <p className="text-base text-foreground font-semibold flex items-center justify-center gap-2">
                <span className="text-2xl">💡</span>
                <span className="text-gray-900 dark:text-white">Pricing varies based on project complexity and requirements. Contact me for a customized quote!</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 gradient-purple-blue relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="glass-card p-6 rounded-2xl">
                  <stat.icon className="w-10 h-10 text-white mx-auto mb-4" />
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/80 text-sm">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Client <span className="text-gradient">Testimonials</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-2">
              Authentic Student Reviews
            </p>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              What students and clients say about working with me
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mb-12"
          >
            <div className="bg-blue-50 dark:bg-blue-950/30 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-center text-foreground/90 leading-relaxed">
                All testimonials are from real students who have used my services. I invite former clients to share their honest experiences and feedback.
              </p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 h-full hover-lift">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Contact <span className="text-gradient">Sohaila</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Let's discuss your project and bring your ideas to life
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Card className="p-8">
                  <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Input
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Input
                        type="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Textarea
                        placeholder="Tell me about your project..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows={5}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full gradient-purple-blue text-white">
                      Send Message
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </form>
                </Card>
              </motion.div>

              <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <a href="tel:+201010725105" className="block">
                  <Card className="p-6 hover-lift cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Phone className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Phone</h4>
                        <p className="text-sm text-muted-foreground">01010725105</p>
                      </div>
                    </div>
                  </Card>
                </a>

                <a href="https://wa.me/201010725105" target="_blank" rel="noopener noreferrer" className="block">
                  <Card className="p-6 hover-lift cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <MessageCircle className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">WhatsApp</h4>
                        <p className="text-sm text-muted-foreground">01010725105</p>
                      </div>
                    </div>
                  </Card>
                </a>

                <a href="mailto:sohailahesham301@gmail.com" className="block">
                  <Card className="p-6 hover-lift cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Mail className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Email</h4>
                        <p className="text-sm text-muted-foreground">sohailahesham301@gmail.com</p>
                      </div>
                    </div>
                  </Card>
                </a>

                <a href="https://www.linkedin.com/in/sohaila-hesham-985211372/" target="_blank" rel="noopener noreferrer" className="block">
                  <Card className="p-6 hover-lift cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-blue-600 to-blue-700 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Linkedin className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">LinkedIn</h4>
                        <p className="text-sm text-muted-foreground">sohaila-hesham-985211372</p>
                      </div>
                    </div>
                  </Card>
                </a>

                <a href="https://github.com/Soly85745" target="_blank" rel="noopener noreferrer" className="block">
                  <Card className="p-6 hover-lift cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-gray-800 to-gray-900 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Github className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">GitHub</h4>
                        <p className="text-sm text-muted-foreground">Soly85745</p>
                      </div>
                    </div>
                  </Card>
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 bg-card border-t">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-purple-500" />
              <span className="text-xl font-bold text-gradient">Sohaila Hesham</span>
            </div>
            <p className="text-muted-foreground mb-6">
              Freelance Developer & Designer
            </p>
            <div className="flex gap-4 justify-center mb-6">
              <a href="https://wa.me/201010725105" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <MessageCircle className="w-5 h-5" />
                </Button>
              </a>
              <a href="mailto:sohailahesham301@gmail.com">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Mail className="w-5 h-5" />
                </Button>
              </a>
              <a href="https://www.linkedin.com/in/sohaila-hesham-985211372/" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Linkedin className="w-5 h-5" />
                </Button>
              </a>
              <a href="https://github.com/Soly85745" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Github className="w-5 h-5" />
                </Button>
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 — Sohaila Hesham. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
