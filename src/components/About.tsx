import { useEffect, useRef, useState } from "react";
import { Sparkles, Target, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";

export const About = () => {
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

  const stats = [
    {
      icon: Sparkles,
      number: "02+",
      label: "Internships",
      description: "Professional experience",
    },
    {
      icon: Target,
      number: "04+",
      label: "Mobile App UI Projects",
      description: "Successfully delivered",
    },
    {
      icon: Zap,
      number: "100%",
      label: "Responsive Design",
      description: "All devices covered",
    },
    {
      icon: Users,
      number: "Design Systems",
      label: "Expert",
      description: "Prototyping & Testing",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <section ref={sectionRef} id="about" className="py-16 md:py-24 lg:py-32 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-primary-cyan/5 rounded-full blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-6 md:space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
          >
            <motion.div className="space-y-4" variants={itemVariants}>
              <motion.p
                className="text-sm font-semibold tracking-wider uppercase text-primary"
                initial={{ opacity: 0, x: -20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5 }}
              >
                About Me
              </motion.p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                Creative & User-Focused{" "}
                <span className="gradient-text">Designer</span>
              </h2>
            </motion.div>

            <motion.p
              className="text-base sm:text-lg text-muted-foreground leading-relaxed"
              variants={itemVariants}
            >
              Creative and user-focused UI/UX Designer skilled in crafting intuitive
              web and mobile interfaces using <strong className="text-foreground">Figma</strong> and{" "}
              <strong className="text-foreground">Adobe XD</strong>. Passionate about delivering modern digital
              experiences aligned with global standards.
            </motion.p>

            <motion.p
              className="text-base sm:text-lg text-muted-foreground leading-relaxed"
              variants={itemVariants}
            >
              I specialize in creating seamless user journeys through wireframes,
              prototypes, and high-fidelity designs. My approach combines creative
              thinking with data-driven decision making to solve complex design
              challenges.
            </motion.p>

            <motion.div className="flex flex-wrap gap-2 sm:gap-3" variants={itemVariants}>
              {["Figma", "Adobe XD", "Wireframing", "Prototyping", "User Testing"].map(
                (skill, index) => (
                  <motion.span
                    key={skill}
                    className="px-3 sm:px-4 py-2 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-medium border border-primary/20"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05, backgroundColor: "hsl(var(--primary) / 0.2)" }}
                  >
                    {skill}
                  </motion.span>
                )
              )}
            </motion.div>
          </motion.div>

          {/* Right Content - Stats Grid */}
          <motion.div
            className="grid grid-cols-2 gap-4 sm:gap-6"
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  className="glass-card p-4 sm:p-6 rounded-2xl group border border-border/50 hover:border-primary/30 transition-all duration-300"
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="flex flex-col items-start space-y-3">
                    <motion.div
                      className="p-2.5 sm:p-3 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:scale-110 transition-all duration-300"
                      whileHover={{ rotate: 5 }}
                    >
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </motion.div>
                    <div className="space-y-1">
                      <motion.p
                        className="text-xl sm:text-2xl md:text-3xl font-bold gradient-text"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.3 + index * 0.1 }}
                      >
                        {stat.number}
                      </motion.p>
                      <p className="text-xs sm:text-sm font-semibold text-foreground">
                        {stat.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {stat.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
