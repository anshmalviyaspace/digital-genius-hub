import { useEffect, useState, useCallback, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "@/components/Preloader";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ConnectSection from "@/components/ConnectSection";
import StorySections from "@/components/StorySections";
import NewsletterSection from "@/components/NewsletterSection";
import { prefersReducedMotion } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  const [loaded, setLoaded] = useState(false);
  const portfolioRef = useRef<HTMLElement>(null);
  const handlePreloaderComplete = useCallback(() => setLoaded(true), []);

  useEffect(() => {
    if (!loaded) return;

    const root = portfolioRef.current;
    if (!root) return;

    const reduceMotion = prefersReducedMotion();
    const lenis = reduceMotion ? null : new Lenis({ duration: 1.2, lerp: 0.1, smoothWheel: true });
    const updateLenis = (time: number) => lenis?.raf(time * 1000);
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);
    }

    const context = gsap.context(() => {
      if (reduceMotion) return;

      const mobile = window.matchMedia("(max-width: 620px)").matches;
      const heroDistance = mobile ? -34 : -86;

      // Let the cutout and paper ephemera drift at separate speeds as the first sheet passes.
      gsap.to(".scrap-fullbody", {
        y: heroDistance,
        ease: "none",
        scrollTrigger: { trigger: ".scrap-hero", start: "top top", end: "bottom top", scrub: 1 },
      });
      gsap.to(".scrap-name-tiles", {
        y: mobile ? -22 : -48,
        ease: "none",
        scrollTrigger: { trigger: ".scrap-hero", start: "top top", end: "bottom top", scrub: 1 },
      });
      gsap.to(".scrap-ball, .scrap-star-sticker, .scrap-age-note", {
        y: (index) => (index === 1 ? 52 : -38),
        ease: "none",
        scrollTrigger: { trigger: ".scrap-hero", start: "top top", end: "bottom top", scrub: 1.2 },
      });

      // Name tiles land like cut paper, one letter after another.
      gsap.fromTo(".scrap-about-label", { autoAlpha: 0, y: 22 }, {
        autoAlpha: 1, y: 0, duration: 0.75, delay: 0.08, ease: "power3.out",
      });
      gsap.fromTo(".scrap-name-tiles span",
        { autoAlpha: 0, y: -52, rotateX: -55, transformOrigin: "50% 100%" },
        { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.9, stagger: 0.11, delay: 0.16, ease: "back.out(1.55)" },
      );

      // Venture cards and folders enter with a slight, staggered paper lift.
      gsap.utils.toArray<HTMLElement>(".scrap-venture").forEach((card, index) => {
        gsap.fromTo(card, { autoAlpha: 0, y: 72, scale: 0.94 }, {
          autoAlpha: 1, y: 0, scale: 1, duration: 1.05, delay: index * 0.08,
          ease: "power3.out", scrollTrigger: { trigger: card, start: "top 88%", once: true },
        });
      });
      gsap.fromTo(".scrap-folder", { autoAlpha: 0, y: 34 }, {
        autoAlpha: 1, y: 0, duration: 0.78, stagger: 0.09, ease: "power2.out",
        scrollTrigger: { trigger: ".scrap-folder-grid", start: "top 88%", once: true },
      });
      gsap.fromTo(".scrap-section-title h2", { autoAlpha: 0, y: 36, clipPath: "inset(0 0 100% 0)" }, {
        autoAlpha: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.95, ease: "power3.out",
        scrollTrigger: { trigger: ".scrap-section-title", start: "top 86%", once: true },
      });

      // The two overlapping portfolio sheets reveal from opposite directions.
      gsap.fromTo(".scrap-about-sheet", { autoAlpha: 0, x: -70, y: 45 }, {
        autoAlpha: 1, x: 0, y: 0, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: ".scrap-story", start: "top 78%", once: true },
      });
      gsap.fromTo(".scrap-skill-sheet", { autoAlpha: 0, x: 72, y: 55 }, {
        autoAlpha: 1, x: 0, y: 0, duration: 1.15, delay: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ".scrap-story", start: "top 78%", once: true },
      });

      gsap.fromTo(".scrap-approach-title", { autoAlpha: 0, x: -48 }, {
        autoAlpha: 1, x: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".scrap-approach", start: "top 82%", once: true },
      });
      gsap.fromTo(".scrap-approach-list article", { autoAlpha: 0, x: 44 }, {
        autoAlpha: 1, x: 0, duration: 0.75, stagger: 0.13, ease: "power2.out",
        scrollTrigger: { trigger: ".scrap-approach-list", start: "top 86%", once: true },
      });

      gsap.fromTo(".scrap-notes-heading", { autoAlpha: 0, y: 42 }, {
        autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ".scrap-notes", start: "top 82%", once: true },
      });
      gsap.fromTo(".scrap-newsletter-card", { autoAlpha: 0, x: -62, y: 34 }, {
        autoAlpha: 1, x: 0, y: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".scrap-notes-grid", start: "top 86%", once: true },
      });
      gsap.fromTo(".scrap-x-note", { autoAlpha: 0, x: 62, y: 34 }, {
        autoAlpha: 1, x: 0, y: 0, duration: 1, delay: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: ".scrap-notes-grid", start: "top 86%", once: true },
      });
      gsap.fromTo(".scrap-contact > *", { autoAlpha: 0, y: 26 }, {
        autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.11, ease: "power2.out",
        scrollTrigger: { trigger: ".scrap-contact", start: "top 84%", once: true },
      });

      // Small printed marks float at different speeds to deepen the long canvas.
      gsap.utils.toArray<HTMLElement>(".scrap-title-spark, .scrap-project-stamp, .scrap-about-doodle, .scrap-skill-orbit, .scrap-pencil-arrow, .scrap-newsletter-mark").forEach((mark, index) => {
        gsap.to(mark, {
          y: index % 2 === 0 ? -26 : 22,
          ease: "none",
          scrollTrigger: { trigger: mark, start: "top bottom", end: "bottom top", scrub: 1.2 },
        });
      });

      ScrollTrigger.refresh();
    }, root);

    return () => {
      context.revert();
      if (lenis) {
        gsap.ticker.remove(updateLenis);
        lenis.destroy();
      }
    };
  }, [loaded]);

  return (
    <>
      <Preloader onComplete={handlePreloaderComplete} />
      {loaded && (
        <main ref={portfolioRef} className="scrapbook-site">
          <HeroSection />
          <ProjectsSection />
          <StorySections />
          <NewsletterSection />
          <ConnectSection />
        </main>
      )}
    </>
  );
};

export default Index;
