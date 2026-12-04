import { ArrowUpRight } from "lucide-react";
import kravicPreview from "@/assets/kravic-preview.png";
import webcomPreview from "@/assets/webcom-banner.png";
import justbuildPreview from "@/assets/justbuild-banner.png";

const ventures = [
  { name: "Kravic", role: "Clothing brand · Founder", href: "https://kravic.in/", image: kravicPreview, tone: "mint", label: "01" },
  { name: "Webcom Media", role: "Digital & AI studio · Founder", href: "https://webcommedia.in/", image: webcomPreview, tone: "rose", label: "02" },
  { name: "JustBuild", role: "Education · Founder", href: "https://justbuild.org.in/", image: justbuildPreview, tone: "yellow", label: "03" },
];

const digitalWork = [
  { name: "DigitBrain", note: "AI knowledge tools", href: "https://digitbrain.lovable.app/" },
  { name: "Campaigns", note: "AI marketing", href: "https://adscampaign.lovable.app/" },
  { name: "ROASCal", note: "Campaign analytics", href: "https://roascal.lovable.app/" },
  { name: "Adsanalyser", note: "AI performance", href: "https://adsanalyser.lovable.app/" },
];

const ProjectsSection = () => (
  <section id="projects" className="scrap-projects" aria-labelledby="scrap-projects-heading">
    <div className="scrap-section-title">
      <span className="scrap-eyebrow">01 / THINGS I&apos;VE HELPED BUILD</span>
      <h2 id="scrap-projects-heading">Selected<br /><em>worlds</em></h2>
      <span className="scrap-title-spark" aria-hidden="true">✳</span>
    </div>

    <div className="scrap-venture-grid">
      {ventures.map((venture) => (
        <a key={venture.name} className={`scrap-venture scrap-venture-${venture.tone}`} href={venture.href} target="_blank" rel="noopener noreferrer">
          <span className="scrap-venture-label">{venture.label} / VENTURE</span>
          <div className="scrap-venture-window"><span className="scrap-window-bar"><i /><i /><i /></span><img src={venture.image} alt={`${venture.name} project banner`} loading="lazy" /></div>
          <span className="scrap-venture-info"><strong>{venture.name}</strong><small>{venture.role}</small></span>
          <ArrowUpRight className="scrap-venture-arrow" aria-hidden="true" />
        </a>
      ))}
    </div>

    <div className="scrap-project-folders">
      <div className="scrap-folders-heading"><span className="scrap-eyebrow">SMALLER EXPERIMENTS</span><span>Digital / in progress</span></div>
      <div className="scrap-folder-grid">
        {digitalWork.map((item, index) => (
          <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" className={`scrap-folder scrap-folder-${index + 1}`}>
            <span className="scrap-folder-tab" aria-hidden="true" />
            <span className="scrap-folder-icon" aria-hidden="true">✳</span>
            <strong>{item.name}</strong><small>{item.note}</small><ArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
    <span className="scrap-project-stamp" aria-hidden="true">MADE<br />TO MOVE</span>
  </section>
);

export default ProjectsSection;
