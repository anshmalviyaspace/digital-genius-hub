import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import fullBodyCutout from "@/assets/ansh-fullbody-cutout.png";
import buildYoungLogo from "@/assets/buildyoung_logo.png";
import logoImg from "@/assets/logo.png";
import { shouldDisableAnimations } from "@/lib/utils";

const HeroSection = () => {
  const reduceMotion = shouldDisableAnimations();

  return (
    <motion.section
      id="hero"
      className="scrap-hero"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className="scrap-topbar">
        <a href="#hero" className="scrap-brand" aria-label="Ansh Malviya home">
          <img src={logoImg} alt="" />
          <span><strong>ANSH MALVIYA</strong><small>FOUNDER · BUILDER · ATHLETE</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a><a href="#projects">Work</a><a href="#newsletter">Notes</a><a href="#contact">Connect</a>
        </nav>
        <span className="scrap-top-star" aria-hidden="true">✦</span>
      </header>

      <div className="scrap-hero-board">
        <p className="scrap-about-label">a little about</p>
        <div className="scrap-name-tiles" aria-label="Ansh Malviya">
          <span>A</span><span>N</span><span>S</span><span>H</span>
        </div>
        <p className="scrap-role-line">
          <span className="scrap-sticker-star" aria-hidden="true">✳</span>
          <span className="scrap-role-tag">Entrepreneur</span>
          <span className="scrap-role-divider" aria-hidden="true">·</span>
          <span className="scrap-role-tag">Athlete</span>
          <span className="scrap-role-divider" aria-hidden="true">·</span>
          <span className="scrap-role-tag">Building in public</span>
        </p>

        <img className="scrap-fullbody" src={fullBodyCutout} alt="Ansh Malviya, standing in a black jacket and taupe trousers" />

        <span className="scrap-age-note">IN MOTION</span>
        <div className="scrap-hero-stickers" aria-hidden="true">
          <span className="scrap-personality-sticker scrap-build-sticker">
            <small>FIELD NOTES</small>
            <strong>BUILD<br /><em>BODY</em><br />MIND</strong>
            <span>business · body · mind</span>
            <b>✳</b>
          </span>
          <span className="scrap-personality-sticker scrap-run-sticker">
            <svg viewBox="0 0 60 24" fill="none"><path d="M2 18C13 18 12 5 24 5s10 13 21 13 9-8 13-8" /><path d="m52 5 7 5-7 5" /></svg>
            <strong>100K</strong>
            <small>NEXT DISTANCE</small>
            <span>TRAINING LOG / 01</span>
          </span>
        </div>
        <svg className="scrap-arrow scrap-arrow-down" viewBox="0 0 140 110" aria-hidden="true"><path d="M8 12 C48 18 95 44 118 83" /><path d="M88 76 L120 88 L122 54" /></svg>
        <span className="scrap-note scrap-note-one">Building things<br />that keep growing.</span>
        <span className="scrap-note scrap-note-two">Ideas → systems → momentum</span>
        <img className="scrap-ball" src={buildYoungLogo} alt="AM Build Young — Gen Z Founder Dispatch" />
        <span className="scrap-star-sticker" aria-hidden="true">✶</span>
        <a className="scrap-hero-contact" href="mailto:anshmalviya010@gmail.com"><Mail aria-hidden="true" /> Let&apos;s connect <ArrowUpRight aria-hidden="true" /></a>
        <a className="scrap-scroll-cue" href="#projects"><span>SCROLL TO EXPLORE</span><ArrowDown aria-hidden="true" /></a>
        <span className="scrap-hero-index">PORTFOLIO / INDIA</span>
      </div>
      <div className="scrap-tape scrap-tape-hero" aria-hidden="true" />
    </motion.section>
  );
};

export default HeroSection;
