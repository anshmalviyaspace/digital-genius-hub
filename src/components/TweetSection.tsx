import { ArrowUpRight } from "lucide-react";
import { TweetCard } from "./ui/tweet-card";

const TweetSection = () => (
  <section id="tweets" className="folio-tweets folio-section">
    <div className="folio-tweets-heading">
      <div><span className="folio-index">04 / NOTES FROM THE JOURNEY</span><h2>Ideas in motion.<br /><em>In real time.</em></h2></div>
      <a href="https://x.com/imanshmalviya/" target="_blank" rel="noopener noreferrer">More on X <ArrowUpRight aria-hidden="true" /></a>
    </div>
    <div className="folio-tweet-paper"><span className="folio-tweet-pin" aria-hidden="true" /><TweetCard id="2044670787467297025" className="folio-tweet-embed" /></div>
  </section>
);

export default TweetSection;
