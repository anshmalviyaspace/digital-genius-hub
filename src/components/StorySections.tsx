const capabilities = ["Venture strategy", "Brand building", "AI products", "Growth systems", "Athletic discipline"];
const workingStyle = ["Curiosity", "Systems thinking", "Consistency", "Fast learning"];
const principles = [
  { title: "Find the real problem", note: "Start with what people need and what should change." },
  { title: "Build the whole system", note: "Bring brand, product, and experience into alignment." },
  { title: "Keep moving", note: "Ship, listen, and improve what matters." },
];

const StorySections = () => (
  <>
    <section id="about" className="scrap-story" aria-labelledby="scrap-about-heading">
      <article className="scrap-about-sheet">
        <span className="scrap-eyebrow">02 / A LITTLE ABOUT ME</span>
        <span className="scrap-about-doodle" aria-hidden="true">✳</span>
        <h2 id="scrap-about-heading">Curious by<br /><em>nature.</em></h2>
        <p>I&apos;m Ansh, an entrepreneur and athlete building ventures, tools, and digital systems at the intersection of technology, brand, and ambition.</p>
        <p>I move between the big picture and the small details: finding the opportunity, shaping the experience, and doing the work to make it real.</p>
        <span className="scrap-about-signature">Ansh Malviya</span>
        <span className="scrap-about-caption">Builder by choice / always in motion</span>
      </article>

      <article className="scrap-skill-sheet">
        <div className="scrap-sheet-rule"><span>FIELD NOTES</span><span>AM / 02</span></div>
        <div className="scrap-skills-columns">
          <div><h3>ABILITIES</h3><ul>{capabilities.map((item) => <li key={item}><span>✳</span>{item}</li>)}</ul></div>
          <div><h3>WORKING STYLE</h3><ul>{workingStyle.map((item) => <li key={item}><span>✳</span>{item}</li>)}</ul></div>
        </div>
        <h2>SKILLS</h2>
        <span className="scrap-software-label">AREAS OF FOCUS</span>
        <div className="scrap-skill-stamps"><span>STRATEGY</span><span>BRAND</span><span>AI / TOOLS</span><span>PRODUCT</span><span>GROWTH</span></div>
        <div className="scrap-language-note"><span>ALWAYS BUILDING</span><strong>VENTURES · SYSTEMS · MOMENTUM</strong></div>
        <span className="scrap-skill-orbit" aria-hidden="true">✦</span>
      </article>
      <span className="scrap-paper-tear" aria-hidden="true" />
    </section>

    <section id="how-i-build" className="scrap-approach" aria-labelledby="scrap-approach-heading">
      <div className="scrap-approach-title"><span className="scrap-eyebrow">03 / THE APPROACH</span><h2 id="scrap-approach-heading">How I<br /><em>build.</em></h2><span className="scrap-pencil-arrow" aria-hidden="true">↘</span></div>
      <div className="scrap-approach-list">
        {principles.map((principle, index) => <article key={principle.title}><span className="scrap-approach-number">0{index + 1}</span><div><h3>{principle.title}</h3><p>{principle.note}</p></div><span className="scrap-approach-star" aria-hidden="true">✳</span></article>)}
      </div>
    </section>
  </>
);

export default StorySections;
