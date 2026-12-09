import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Target, Layers, Users } from "lucide-react";

import TitleHeader from "../components/TitleHeader";
import { workingPrinciples } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const ICONS = {
  target: Target,
  layers: Layers,
  users: Users,
};

const HowIWork = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".principle-card", {
        opacity: 0,
        y: 36,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom-=100",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="w-full section-padding scroll-mt-20"
    >
      <div className="w-full max-w-6xl mx-auto md:px-10">
        <TitleHeader
          title="How I Work"
          sub="Engineering Approach"
        />

        <div className="grid-3-cols mt-14 md:mt-16">
          {workingPrinciples.map(({ icon, title, desc }) => {
            const Icon = ICONS[icon] || Target;
            return (
              <article
                key={title}
                className="principle-card card-border rounded-2xl p-7 md:p-8 flex flex-col gap-5 hover:border-beacon/30 transition-colors duration-300"
              >
                <div className="size-12 rounded-xl bg-beacon/10 border border-beacon/20 flex items-center justify-center text-beacon">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-white text-xl font-semibold leading-snug">
                    {title}
                  </h3>
                  <p className="text-white-50/85 text-sm md:text-base leading-relaxed">
                    {desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowIWork;
