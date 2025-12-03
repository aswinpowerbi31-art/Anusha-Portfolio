import { useEffect, useRef, useState } from "react";
import { ExternalLink, Figma, GraduationCap, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import projectFinance from "@/assets/project-finance.png";
import projectTravel from "@/assets/project-travel.png";
import projectEv from "@/assets/project-ev.png";
import projectMl from "@/assets/project-ml.png";

export const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "AI Finance Tracker",
      description:
        "Mobile app UI for personal finance management with AI-powered insights, budget tracking, and expense categorization.",
      role: "UI/UX Designer",
      tools: ["Figma", "Adobe XD", "Prototyping"],
      year: "2024",
      image: projectFinance,
    },
    {
      title: "AI Travel Companion",
      description:
        "Intelligent travel planning app with personalized recommendations, itinerary management, and real-time updates.",
      role: "UI/UX Designer",
      tools: ["Figma", "User Research", "Wireframing"],
      year: "2024",
      image: projectTravel,
    },
    {
      title: "EV Solar Charging Station",
      description:
        "Mobile app for finding and managing EV charging stations powered by solar energy, with booking and payment features.",
      role: "UI/UX Designer",
      tools: ["Adobe XD", "Prototyping", "User Testing"],
      year: "2024",
      image: projectEv,
    },
    {
      title: "Software Defect Prediction",
      description:
        "ML-powered dashboard UI for predicting software defects, with data visualization and analytics features.",
      role: "UI Designer",
      tools: ["Figma", "Data Visualization", "Dashboards"],
      year: "2021-2025",
      image: projectMl,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-16 md:py-24 lg:py-32 bg-background-soft relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-primary-cyan/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold tracking-wider uppercase text-primary mb-4">
            Portfolio
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4 md:mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            A showcase of my best UI/UX design work across mobile and web platforms
          </p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative glass-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500"
              whileHover={{ scale: 1.02, y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Project Image */}
              <div className="relative h-48 sm:h-56 md:h-64 bg-gradient-to-br from-primary/5 to-primary-cyan/5 overflow-hidden">
                <motion.img 
                  src={project.image} 
                  alt={`${project.title} - ${project.description}`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <motion.div
                  className="absolute top-3 sm:top-4 right-3 sm:right-4"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  <span className="inline-block px-3 sm:px-4 py-1.5 text-xs font-semibold bg-background/90 backdrop-blur-sm text-foreground rounded-full border border-border shadow-sm">
                    {project.year}
                  </span>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 md:p-8">
                <div className="mb-4">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-primary font-semibold">
                    {project.role}
                  </p>
                </div>

                <p className="text-sm text-muted-foreground mb-4 md:mb-6 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tools */}
                <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                  {project.tools.map((tool, idx) => (
                    <motion.span
                      key={idx}
                      className="px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs font-medium bg-background rounded-full border border-border hover:border-primary hover:bg-primary/5 transition-colors"
                      whileHover={{ scale: 1.05 }}
                    >
                      {tool}
                    </motion.span>
                  ))}
                </div>

                {/* Action Buttons */}
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group/btn border-border hover:border-primary hover:bg-primary/5"
                  >
                    <Figma className="w-4 h-4 mr-2" />
                    View Design
                    <ExternalLink className="w-3 h-3 ml-2 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                  </Button>
                </motion.div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary-cyan/0 group-hover:from-primary/5 group-hover:to-primary-cyan/5 transition-all duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

        {/* Education Section */}
        <motion.div
          className="mt-16 md:mt-24 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="text-center mb-8 md:mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              <span className="gradient-text">Education</span>
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {[
              {
                icon: GraduationCap,
                title: "B.E. Computer Science",
                institution: "Mookambigai College Of Engineering",
                period: "2021 – 2025",
              },
              {
                icon: BookOpen,
                title: "Higher Secondary Certificate",
                institution: "St. Antony's Higher Secondary School",
                period: "2020 – 2021",
              },
            ].map((edu, index) => (
              <motion.div
                key={index}
                className="glass-card p-6 sm:p-8 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4"
                  whileHover={{ rotate: 10, scale: 1.1 }}
                >
                  <edu.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <h4 className="text-lg sm:text-xl font-bold mb-2 text-foreground">
                  {edu.title}
                </h4>
                <p className="text-sm text-muted-foreground mb-2">
                  {edu.institution}
                </p>
                <p className="text-xs text-primary font-medium">{edu.period}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
