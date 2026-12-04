import { ArrowUpRight, BriefcaseBusiness, House, Link2, UserRound } from "lucide-react";

const dockItems = [
  { label: "Top", href: "#hero", Icon: House },
  { label: "Ventures", href: "#projects", Icon: BriefcaseBusiness },
  { label: "Story", href: "#about", Icon: UserRound },
  { label: "Linktree", href: "https://linktr.ee/imanshmalviya", Icon: Link2, external: true },
];

const ConnectSection = () => (
  <>
    <footer id="contact" className="scrap-contact">
      <span className="scrap-eyebrow">05 / FOR NEW IDEAS &amp; GOOD COLLABORATIONS</span>
      <h2>Let&apos;s make<br /><em>something matter.</em></h2>
      <a href="mailto:anshmalviya010@gmail.com">anshmalviya010@gmail.com <ArrowUpRight aria-hidden="true" /></a>
      <small>© {new Date().getFullYear()} ANSH MALVIYA · INDIA</small>
    </footer>
    <nav className="scrap-dock" aria-label="Portfolio links">
      {dockItems.map(({ label, href, Icon, external }) => <a key={label} href={href} aria-label={label} title={label} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}><Icon aria-hidden="true" /></a>)}
    </nav>
  </>
);

export default ConnectSection;
