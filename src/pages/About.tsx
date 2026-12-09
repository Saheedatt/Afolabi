import { useCallback, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router";
import { useMeta } from "../lib/useMeta";
import { useReveal } from "../lib/reveal";
import { CvLink } from "../components/CvLink";
import { HobbyPanel, type PanelKind } from "../components/HobbyPanel";

const EXPERTISE = [
  { name: "Paid social acquisition", colour: "--h1" },
  { name: "Short-form video", colour: "--h2" },
  { name: "Channel strategy", colour: "--h3" },
  { name: "Community building", colour: "--h4" },
  { name: "Measurement and tracking setup", colour: "--h5" },
  { name: "Audience research", colour: "--h6" },
];

const APPROACH = [
  {
    title: "Ask questions first",
    body: "Before planning anything, I want to understand the business, the audience and what's been tried. On cyclewithTayo, a conversation about his last rally turned up the angle the whole campaign ran on.",
  },
  {
    title: "Research, explore and test",
    body: "Presidential was my first gaming project. Instead of guessing, I studied similar games and their ads, spent time in their communities, and tested Meta, Reddit and X before recommending where the budget should go.",
  },
  {
    title: "Keep refining",
    body: "A FazzyD video once got about 100 likes and no sales. Since then I judge work by what people do after they see it. On Presidential, that meant rebuilding videos around real gameplay when the first versions didn't land.",
  },
];

const TOOLS = [
  { name: "Meta Ads Manager & Business Suite", use: "Campaign management, paid social and page management" },
  { name: "Reddit Ads, X Ads & TikTok Ads, Apple Ads, Snapchat Ads", use: "Paid channel exploration and campaign testing" },
  { name: "Google Analytics & PostHog", use: "Traffic analysis, funnels and user behaviour" },
  { name: "Buffer", use: "Content scheduling and management" },
  { name: "Google Workspace & Microsoft Office", use: "Planning, documentation, communication and reporting" },
  { name: "AI-assisted workflows", use: "Claude Code and Remotion for video production; Claude for research and analysis." },
];

export function About() {
  useMeta("About", "How Saheedat Afolabi went from photographing her brother's clothes to marketing a game launch.");
  const ref = useReveal<HTMLDivElement>();
  const [panel, setPanel] = useState<PanelKind | null>(null);
  const close = useCallback(() => setPanel(null), []);
  const opener = useRef<HTMLElement | null>(null);

  /** A highlighted hobby phrase that opens its panel. */
  const hobby = (kind: PanelKind, colour: string, children: ReactNode) => (
    <button
      type="button"
      className="bit"
      aria-haspopup="dialog"
      style={{ "--c": `var(${colour})` } as CSSProperties}
      onClick={(e) => {
        opener.current = e.currentTarget;
        setPanel(kind);
      }}
    >
      {children}
    </button>
  );

  return (
    <div ref={ref} className="page-wrap about">
      <p className="phead-kicker mono">About</p>
      <h1 className="about-title">
        Something isn't working, and I want to know <mark>why.</mark>
      </h1>

      <section className="about-story" aria-label="My story">
        <figure className="about-portrait reveal">
          <span className="tape" aria-hidden="true" />
          <img src="/media/saheedat.webp" alt="Saheedat Afolabi in a white shirt and black waistcoat" />
          <figcaption className="mono">Saheedat Afolabi</figcaption>
        </figure>
        <div className="about-copy">
          <p className="reveal about-hi">Hi, I'm Sah!</p>
          <p className="reveal">
            I wasn't trying to become a marketer.
            <br />I just wanted to sell clothes.
          </p>
          <p className="reveal">
            It all began in 2022 with FazzyD, my brother's clothing brand. We had little to work with, but we knew we needed an
            online presence for customers to find us. So I started taking photos of the clothes in the catalogue.
          </p>
          <p className="reveal">And one evening, we made our first online sale.</p>
          <p className="reveal">I can still remember blinking at the payment notification on my brother's phone.</p>
          <p className="reveal">
            That got us wondering, "What else can we do?"
            <br />
            As it turned out, quite a bit.
          </p>
          <p className="reveal">
            My sister and I scoured Google and YouTube, learning how to make products easier to find, create content, make a
            page look trustworthy and get people to notice a product.
          </p>
          <p className="reveal">
            We tried things.
            <br />
            We made mistakes. Lots and lots of them.
            <br />
            Then we changed tactics and tried again.
          </p>
          <p className="reveal">One day, it hit me: I wanted to do more than just keep a social media page active.</p>
          <p className="reveal">
            I wanted to figure out why one thing worked and another didn't, and what we could do about that. I've carried that
            curiosity into my projects ever since.
          </p>
          <p className="reveal">
            These days, I work across social media, content and growth marketing. I enjoy the research, brainstorming, and
            figuring-things-out parts of a project.
          </p>
          <p className="reveal">Give me a problem and I'll come up with multiple ways to approach it.</p>
          <p className="reveal">
            Outside marketing, I'm completing my{" "}
            <Link to="/physio" className="bit" style={{ "--c": "var(--h6)" } as CSSProperties}>
              physiotherapy degree
            </Link>{" "}
            at the University of Lagos.
          </p>
          <p className="reveal">
            When I'm not working, you can find me with my nose buried in {hobby("books", "--h3", "a good book")}, listening to
            my favourite {hobby("sets", "--h2", "DJ sets on YouTube")},{" "}
            {hobby("live", "--h5", "watching old live performances by artists like King Sunny Adé")}, or solving a jigsaw
            puzzle.
          </p>
          <p className="reveal about-close">
            Every business starts somewhere. What matters is what you do next. Finding your audience, getting them interested
            and giving them a reason to choose you is a great start.
          </p>
          <p className="reveal about-close">And I'm here to help you with that.</p>
          <Link to="/bits" className="more-note reveal">
            <span className="tape" aria-hidden="true" />
            There's more of me in Bits &amp; pieces &rarr;
          </Link>
        </div>
      </section>

      <section className="sec" style={{ "--c": "var(--h1)" } as CSSProperties} aria-labelledby="approach-title">
        <h2 id="approach-title" className="sec-title">
          <span>My approach</span>
        </h2>
        <ol className="approach">
          {APPROACH.map((a, i) => (
            <li key={a.title} className="reveal">
              <span className="tape" aria-hidden="true" />
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec" style={{ "--c": "var(--h3)" } as CSSProperties} aria-labelledby="skills-title">
        <h2 id="skills-title" className="sec-title">
          <span>Areas of expertise</span>
        </h2>
        <ul className="skills is-flat">
          {EXPERTISE.map((e) => (
            <li key={e.name} className="reveal" style={{ "--c": `var(${e.colour})` } as CSSProperties}>
              <span>{e.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec" style={{ "--c": "var(--h4)" } as CSSProperties} aria-labelledby="tools-title">
        <h2 id="tools-title" className="sec-title">
          <span>Tools &amp; workflows</span>
        </h2>
        <table className="tools reveal">
          <caption className="visually-hidden">Tools I use and what for</caption>
          <thead>
            <tr>
              <th scope="col" className="mono">
                Tool
              </th>
              <th scope="col" className="mono">
                What I use it for
              </th>
            </tr>
          </thead>
          <tbody>
            {TOOLS.map((t) => (
              <tr key={t.name}>
                <th scope="row">{t.name}</th>
                <td>{t.use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="about-cta" aria-label="CV and contact">
        <div className="reveal">
          <span className="tape" aria-hidden="true" />
          <p className="mono">CV</p>
          <p className="about-cta-line">My full work history.</p>
          <Link className="solid" to="/timeline">
            See the timeline
          </Link>{" "}
          <CvLink label="Download CV" />
        </div>
        <div className="reveal">
          <span className="tape" aria-hidden="true" />
          <p className="mono">Contact</p>
          <p className="about-cta-line">Have a role or project in mind?</p>
          <Link className="solid" to="/contact">
            Get in touch
          </Link>
        </div>
      </section>

      <HobbyPanel kind={panel} onClose={close} returnTo={opener} />
    </div>
  );
}
