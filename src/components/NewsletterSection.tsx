import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const BEEHIIV_URL = "https://buildyoung.beehiiv.com";

interface Post {
  title: string;
  excerpt: string;
  date: string;
  url: string;
}

const FALLBACK: Post[] = [
  {
    title: "Everyone's using AI. Almost nobody is using it right.",
    excerpt: "It's not about which tool. It's about how you think.",
    date: "May 6, 2026",
    url: "https://buildyoung.beehiiv.com/p/everyone-s-using-ai-almost-nobody-is-using-it-right",
  },
];

const NewsletterSection = () => {
  const [posts, setPosts] = useState<Post[]>(FALLBACK);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        if (!supabase) return;
        const { data, error } = await supabase.functions.invoke("fetch-newsletter-posts");
        if (!error && mounted && data?.posts?.length) setPosts(data.posts);
      } catch (error) {
        console.error("Newsletter fetch failed:", error);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const [latest] = posts;

  return (
    <section id="newsletter" className="scrap-notes" aria-labelledby="notes-heading">
      <header className="scrap-notes-heading">
        <div>
          <span className="scrap-eyebrow">04 / LETTERS &amp; LIVE NOTES</span>
          <h2 id="notes-heading">Notes from<br /><em>the journey.</em></h2>
        </div>
        <span className="scrap-notes-count">{loading ? "SYNCING THE LATEST" : `${posts.length} NEWSLETTER ${posts.length === 1 ? "ISSUE" : "ISSUES"}`}</span>
      </header>

      <div className="scrap-notes-grid">
        <article className="scrap-newsletter-card">
          <div className="scrap-newsletter-topline"><span>BUILD YOUNG</span><span>FIELD NOTES / 01</span></div>
          <p className="scrap-newsletter-kicker">THE WEEKLY PLAYBOOK</p>
          <h3>Build<br /><em>Young.</em></h3>
          <p className="scrap-newsletter-description">Practical notes on building companies, systems, and yourself. Lessons from the work, sent every week.</p>
          <div className="scrap-newsletter-issue">
            <span>LATEST ISSUE{latest?.date ? ` · ${latest.date}` : ""}</span>
            <a href={latest?.url ?? BEEHIIV_URL} target="_blank" rel="noopener noreferrer">
              <strong>{latest?.title ?? "Read the latest from Build Young"}</strong>
              <small>{latest?.excerpt}</small>
              <span className="scrap-notes-link">READ THE LETTER <ArrowUpRight aria-hidden="true" /></span>
            </a>
          </div>
          <a className="scrap-newsletter-subscribe" href={BEEHIIV_URL} target="_blank" rel="noopener noreferrer">
            Subscribe to the newsletter <ArrowUpRight aria-hidden="true" />
          </a>
          <span className="scrap-newsletter-mark" aria-hidden="true">✳</span>
        </article>

        <article className="scrap-x-note">
          <div className="scrap-x-note-heading">
            <span>FROM X / @IMANSHMALVIYA</span>
            <a href="https://x.com/imanshmalviya/status/2044670787467297025" target="_blank" rel="noopener noreferrer" aria-label="Open Ansh's post on X"><ArrowUpRight aria-hidden="true" /></a>
          </div>
          <p className="scrap-x-note-lede">A thought from<br /><em>the daily log.</em></p>
          <blockquote>
            <p>AI is not a tool.</p>
            <p>It is a second brain for the obsessed.</p>
            <p>The old world traded hours for outcomes.<br />The new world trades logic for leverage.</p>
            <p>Stop trying to work harder.<br />Build the machine that works while you sleep.</p>
          </blockquote>
          <a className="scrap-x-note-link" href="https://x.com/imanshmalviya/status/2044670787467297025" target="_blank" rel="noopener noreferrer">READ THE POST ON X <ArrowUpRight aria-hidden="true" /></a>
        </article>
      </div>
    </section>
  );
};

export default NewsletterSection;
