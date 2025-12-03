import { useEffect, useRef, useState } from "react";
import { Briefcase, Calendar } from "lucide-react";

export const Experience = () => {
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

  const experiences = [
    {
      title: "UI/UX Designer",
      company: "Tri Stone Industries",
      period: "Jul 2025 – Sep 2025",
      location: "Remote",
      responsibilities: [
        "Designed responsive web & mobile UI with modern aesthetics",
        "Created wireframes, prototypes, and user flows for enhanced UX",
        "Ensured visual consistency across all design deliverables",
        "Collaborated with development teams for seamless implementation",
      ],
    },
    {
      title: "Web Development Intern",
      company: "Vebbox Software Solutions",
      period: "Aug 2024 – Sep 2024",
      location: "Remote",
      responsibilities: [
        "Built responsive UI components using HTML, CSS, and JavaScript",
        "Improved UX across multiple devices and screen sizes",
        "Tested front-end functionality and fixed UI bugs",
        "Contributed to design system documentation",
      ],
    },
  ];

  return (
    <section ref={sectionRef} id="experience" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          <p className="text-sm font-semibold tracking-wider uppercase text-primary mb-4">
            Professional Journey
          </p>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Building beautiful digital experiences across various companies
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary-cyan to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative ${
                  index % 2 === 0 ? "md:pr-1/2" : "md:pl-1/2"
                } ${isVisible ? "animate-fade-up" : "opacity-0"}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div
                  className={`flex flex-col ${
                    index % 2 === 0 ? "md:items-end" : "md:items-start"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center z-10 shadow-elegant border-4 border-background">
                    <div className="w-5 h-5 rounded-full bg-primary group-hover:scale-125 transition-transform" />
                  </div>

                  {/* Content Card */}
                  <div
                    className={`ml-16 md:ml-0 glass-card p-8 rounded-2xl hover-lift group ${
                      index % 2 === 0 ? "md:mr-12" : "md:ml-12"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {exp.title}
                        </h3>
                        <div className="flex items-center gap-2 text-primary font-semibold mb-2">
                          <Briefcase className="w-4 h-4" />
                          <span>{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                          <span className="text-xs">•</span>
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-3">
                      {exp.responsibilities.map((responsibility, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-sm leading-relaxed">{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Responsibilities Section */}
        <div className={`mt-24 max-w-4xl mx-auto ${isVisible ? "animate-fade-up" : "opacity-0"}`} style={{ animationDelay: "0.6s" }}>
          <div className="glass-card p-8 md:p-12 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6 gradient-text">Key Responsibilities</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "User research & competitor analysis",
                "Wireframes, prototypes, user flows",
                "High-fidelity UI designs in Figma/XD",
                "Team collaboration & feedback integration",
                "Design systems & UI components",
                "Cross-platform design consistency",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 group hover:translate-x-2 transition-transform"
                >
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 group-hover:scale-150 transition-transform" />
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
