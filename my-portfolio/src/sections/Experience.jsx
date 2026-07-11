import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useRef, useEffect, useMemo } from "react";

const experiences = [
  {
    role: "Web Developer",
    company: "Brain Mentors",
    duration: "2022",
    description: "Built high-performance apps, integrated AI features, improved engagement by 10%.",
  },
  {
    role: "Web Developer Intern",
    company: "Mobisoft Technologies",
    duration: "2022 - 2023",
    description: "Gained hands-on web development experience.",
  },
  {
    role: "Graduate Engineer",
    company: "HCL Technologies",
    duration: "2024 - 2025",
    description: "Built frontend of GenAI-powered PV Intake App with Next.js & TS for US client.",
  },
];

function ExperienceItem({ exp, idx, start, end, scrollYProgress, layout }) {
  const progress = useTransform(scrollYProgress, [start, end], [0, 1]);
  const opacity = useTransform(progress, [0, 1], [0, 1]);
  const scale = useTransform(progress, [0, 1], [0.8, 1]);
  
  const y = useTransform(progress, [0, 1], [idx % 2 === 0 ? -60 : 60, idx % 2 === 0 ? -60 : 60]);
  const x = useTransform(progress, [0, 1], [-40, 0]);

  if (layout === "desktop") {
    return (
      <div className="relative flex flex-1 justify-center items-center min-w-0">
        {/* Glowing circle on the line */}
        <motion.div
          className="z-10 w-7 h-7 rounded-full bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.3)] ring-2 ring-white/40 relative -top-12"
          style={{ height: 32, opacity }}
        />
        
        {/* FIX: Connecting line from circle to box - changes direction based on box position */}
        <motion.div
          className={`absolute ${idx %2 === 0 ? "-top-24" : "bottom-0"} w-0.5 bg-white/60`}
          style={{ height: 60, opacity }}
        />
        
        {/* Cards positioned with line connecting to box edge */}
        <motion.article
          className={`absolute ${idx %2 === 0 ? "bottom-16" : "-top-7.25"} bg-black/90 backdrop-blur-sm border border-gray-700 rounded-xl p-7 w-[320px] max-w-[90vw] shadow-lg`}
          style={{ opacity, y }}
        >
          <h3 className="text-xl font-semibold wrap-break-word">
            {exp.role}
          </h3>
          <p className="text-md text-gray-400 mb-3 wrap-break-word">
            {exp.company} | {exp.duration}
          </p>
          <p className="text-md text-gray-300 wrap-break-word">
            {exp.description}
          </p>
        </motion.article>
      </div>
    );
  }
  
  return (
    <div className="relative flex items-start mb-10">
      <motion.div
        className="absolute -left-3.5 top-3 z-10 w-7 h-7 rounded-full bg-white shadow-[0_0_0_8px_rgba(255,255,255,0.1)]"
        style={{ scale, opacity }}
      />
      <motion.article
        className="bg-black/90 backdrop-blur-sm border border-gray-700 rounded-xl p-5 w-[90vw] max-w-sm ml-6 shadow-lg"
        style={{ opacity, x }}
      >
        <h3 className="text-lg font-semibold wrap-break-word">
          {exp.role}
        </h3>
        <p className="text-sm text-gray-400 mb-2 wrap-break-word">
          {exp.company} | {exp.duration}
        </p>
        <p className="text-sm text-gray-300 wrap-break-word">
          {exp.description}
        </p>
      </motion.article>
    </div>
  );
}

export default function Experience() {
  const sectionRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const thresholds = useMemo(() => {
    return experiences.map((_, i) => {
      if (i === 0) return 0.3;
      if (i === 1) return 0.6;
      return 0.9;
    });
  }, []);

  const lineSize = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  return (
    <section 
      id="experience" 
      ref={sectionRef} 
      className="relative bg-black text-white"
    >
      <div className="relative h-[200vh]">
        <div className="sticky top-0 h-screen flex flex-col">
          <h2 className="text-4xl sm:text-5xl font-semibold mt-5 text-center">
            Experience
          </h2>
          
          <div className="flex-1 flex items-center justify-center px-6 pb-10">
            {!isMobile && (
              <div className="relative w-full max-w-7xl">
                <div className="relative h-1.5 bg-white/30 rounded mb-12">
                  <motion.div
                    className="absolute left-0 top-0 h-1.5 bg-white rounded origin-left"
                    style={{ width: lineSize }}
                  />
                </div>

                <div className="relative flex justify-between mt-8">
                  {experiences.map((exp, idx) => (
                    <ExperienceItem
                      key={idx}
                      exp={exp}
                      idx={idx}
                      start={idx === 0 ? 0 : thresholds[idx - 1]}
                      end={thresholds[idx]}
                      scrollYProgress={scrollYProgress}
                      layout="desktop"
                    />
                  ))}
                </div>
              </div>
            )}

            {isMobile && (
              <div className="relative w-full max-w-md">
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-white/30 rounded">
                  <motion.div
                    className="absolute top-0 left-0 w-1.5 bg-white rounded origin-top"
                    style={{ height: lineSize }}
                  />
                </div>
                
                <div className="relative flex flex-col gap-6 ml-10 mt-6 pb-28">
                  {experiences.map((exp, idx) => (
                    <ExperienceItem
                      key={idx}
                      exp={exp}
                      idx={idx}
                      start={idx === 0 ? 0 : thresholds[idx - 1]}
                      end={thresholds[idx]}
                      scrollYProgress={scrollYProgress}
                      layout="mobile"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}