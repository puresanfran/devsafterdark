import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { EPISODES } from "../data/episodes";

export const metadata: Metadata = {
  title: "Transcripts | Devs:After Dark",
  description: "Read along with Devs:After Dark. Transcripts of our late-night conversations with the people who build the internet.",
};

export default function TranscriptsPage() {
  return (
    <>
      <SiteHeader />

      {/* Short interior hero. Swap the image by changing --page-hero-img on this element (banner is 1707 x 282). */}
      <section className="page-hero" aria-label="Transcripts header" style={{ ["--page-hero-img" as string]: 'url("/assets/transcripts-hero.jpg")' }}>
        <div className="hero-bg-wrap" aria-hidden="true">
          <div className="hero-bg"></div>
        </div>
        <div className="hero-grain" aria-hidden="true"></div>
        <div className="page-title-card">
          <h1 className="page-title">Transcripts</h1>
        </div>
      </section>

      <main className="frame page-body" id="transcripts">
        <p className="page-intro">
          Read along with the show. Transcripts are added one episode at a time.
        </p>

        <div className="tx-grid">
          {[...EPISODES].reverse().map(ep => {
            const label = String(ep.num).padStart(3, "0");
            return (
              <a key={ep.num} className="tx-card" href="#" aria-label={`Transcript for episode ${label}: ${ep.title}`}>
                <img src={`https://i.ytimg.com/vi/${ep.youtubeId}/mqdefault.jpg`} alt="" className="tx-bg" loading="lazy" decoding="async" />
                <div className="tx-shade" aria-hidden="true"></div>
                <div className="tx-num mono">EP-{label}</div>
                <div className="tx-title">{ep.title}</div>
                {ep.guest && <div className="tx-guest">with {ep.guest}</div>}
                <div className="tx-foot mono">
                  <span>{ep.duration}</span>
                  <span className="tx-read">Read →</span>
                </div>
              </a>
            );
          })}
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
