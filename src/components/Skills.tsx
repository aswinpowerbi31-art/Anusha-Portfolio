import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Figma, 
  Palette, 
  Code, 
  Lightbulb, 
  Layers,
  Smartphone,
  Layout,
  Users,
  TestTube,
  Grid,
  GitBranch,
  Chrome,
  Image,
  MessageSquare,
  Target,
  Clock,
  Zap
} from "lucide-react";

export const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("design");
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

  const categories = [
    { id: "design", label: "UI/UX Design", icon: Figma },
    { id: "development", label: "Development", icon: Code },
    { id: "tools", label: "Design Tools", icon: Palette },
    { id: "soft", label: "Soft Skills", icon: Lightbulb },
  ];

  const skills = {
    design: [
      { name: "Figma", icon: Figma },
      { name: "Adobe XD", icon: Layout },
      { name: "Wireframes", icon: Grid },
      { name: "Prototyping", icon: Layers },
      { name: "User Flows", icon: GitBranch },
      { name: "Usability Testing", icon: TestTube },
      { name: "Responsive Design", icon: Smartphone },
      { name: "Design Systems", icon: Layers },
    ],
    development: [
      { name: "HTML", icon: Code },
      { name: "CSS", icon: Palette },
      { name: "JavaScript", icon: Code },
      { name: "Git/GitHub", icon: GitBranch },
      { name: "Basic React", icon: Code },
      { name: "Responsive Web", icon: Chrome },
    ],
    tools: [
      { name: "Photoshop", icon: Image },
      { name: "Illustrator", icon: Palette },
      { name: "Canva", icon: Layout },
      { name: "InVision", icon: Layers },
      { name: "Sketch", icon: Figma },
      { name: "Miro", icon: Grid },
    ],
    soft: [
      { name: "Creative Thinking", icon: Lightbulb },
      { name: "Problem Solving", icon: Target },
      { name: "Communication", icon: MessageSquare },
      { name: "Collaboration", icon: Users },
      { name: "Time Management", icon: Clock },
      { name: "Adaptability", icon: Zap },
    ],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-16 md:py-24 lg:py-32 bg-background-soft relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)`,
          backgroundSize: '30px 30px',
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold tracking-wider uppercase text-primary mb-4">
            Skills & Expertise
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4 md:mb-6">
            Futuristic <span className="gradient-text">Skill Set</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            A comprehensive toolkit for creating exceptional digital experiences
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-medium transition-all duration-300 text-sm ${
                  activeCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-elegant"
                    : "bg-card text-foreground hover:bg-primary/10 border border-border"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{category.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {skills[activeCategory as keyof typeof skills].map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  className="glass-card p-4 sm:p-6 rounded-xl text-center group border border-border/50 hover:border-primary/30 transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300 shadow-sm"
                    whileHover={{ rotate: 5, scale: 1.1 }}
                  >
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </motion.div>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors text-xs sm:text-sm">
                    {skill.name}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Stats */}
        <motion.div
          className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {[
            { value: "2+", label: "Years Experience" },
            { value: "25+", label: "Skills Mastered" },
            { value: "100%", label: "Client Satisfaction" },
            { value: "4+", label: "Tools Expertise" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-4 rounded-xl bg-background/50"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.p
                className="text-2xl sm:text-3xl font-bold gradient-text"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                {stat.value}
              </motion.p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
