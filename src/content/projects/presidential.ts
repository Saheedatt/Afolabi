import type { Project } from "../types";

export const presidential: Project = {
  slug: "presidential",
  title: "Presidential",
  summary:
    "Social, content and paid acquisition for a new multiplayer strategy game, as its only marketer.",
  intro:
    "Presidential is a free multiplayer strategy game on iOS, Android and web where every player runs a real country for one week, then hands it to the next president. I was its only marketer from launch.",
  categories: ["Growth Marketing", "Social Media"],
  year: "2026",
  client: "Presidential Labs",
  role: "Growth & Social Media Marketer",
  timeline: "Oct 2026 to Nov 2026",
  channels: "TikTok, Instagram, Facebook, X, Reddit, YouTube",
  cover: {
    src: "/media/presidential-banner.webp",
    alt: "Presidential banner reading Run a real country for one real week, with two phone screens of the game",
    ratio: "landscape",
  },
  coverTone: "blue",
  headlineMetric: {
    value: "13,000+",
    label: "players from launch to November 2026, as the only marketer",
    note: "Sign-ups and guest players, from the game dashboard",
    status: "verified",
  },
  hero: {
    kind: "image",
    image: {
      src: "/media/presidential-banner.webp",
      alt: "Presidential banner reading Run a real country for one real week, with two phone screens of the game",
      caption:
        "A multiplayer strategy game where players govern real countries, make decisions and leave a country for the next president.",
      ratio: "landscape",
    },
  },
  featured: true,
  sections: [
    {
      id: "zero",
      title: "Starting from zero",
      blocks: [
        {
          type: "text",
          body: [
            "Presidential was a new game with no established social audience or marketing presence to build on. I was responsible for developing that presence while figuring out how to introduce the game to people who might never have played it before.",
            "The game sits somewhere between strategy, politics and multiplayer gaming. The content had to make the mechanics interesting, show what made the game different and get people curious enough to try it.",
            "It was my first time working in the gaming ecosystem, so instead of guessing what works for gaming audiences, I studied similar games and their ads, spent time in their communities, and asked the founders about the product, the players they wanted and what we were aiming for.",
          ],
        },
      ],
    },
    {
      id: "positioning",
      title: "Figuring out how to position the game",
      blocks: [
        {
          type: "text",
          body: [
            "One of the first things I wanted to understand was what made Presidential interesting beyond its mechanics.",
            "I researched similar strategy games, looked at how they presented themselves, explored player conversations and paid attention to what players enjoyed or disliked about other games in the category.",
            "We had several things worth communicating: players governed real countries, decisions had consequences, other people were playing in the same world, and an AI cabinet kept things running while you were away.",
            "The angle changed depending on who we were trying to reach. For strategy players, I wanted to highlight the mechanics and the multiplayer aspect. For people interested in politics, the decisions and their consequences seemed like a hook worth trying out. For a more casual audience, I could make the content revolve around a relatable question, an interesting scenario or something that happened in the game.",
          ],
        },
        {
          type: "callout",
          title: "The positioning: A real country. Real people. Real consequences.",
          body: "A line from the marketing plan I presented to the founders. It sums up what sets the game apart: you run a real country, in a world where other players' decisions affect yours.",
        },
      ],
    },
    {
      id: "channels",
      title: "Building the content and channel strategy",
      blocks: [
        {
          type: "text",
          body: [
            "We posted the same videos across all the accounts. On some days a video went up on some apps and not others, but the content was shared.",
            "Reddit worked differently. It was where people talked about the game and its mechanics, and where strategy players already spent time.",
            "By the time I left, the accounts were past the brand-new stage and were reaching people who were interested in the game on each app. That was when I was about to start making different content for each platform.",
            "Some posts introduced the game, some showed how it worked, and some were made for people who had never heard of it.",
            "I also set up recurring formats, including a weekly decision post, community conversations and posts on different parts of the gameplay. That kept us posting regularly without every post reading like an ad.",
            "I wrote captions and on-screen text around the words people search for, which is how TikTok started showing our videos in search.",
          ],
        },
        {
          type: "metrics",
          items: [
            { value: "45", label: "members in r/playpresidential, with 63 posts and 114 comments in six weeks", status: "verified" },
          ],
        },
      ],
    },
    {
      id: "creative",
      title: "Making the creative",
      blocks: [
        {
          type: "text",
          body: [
            "I also made the creative myself, mostly short-form videos and static ads.",
            "I built the videos in code with Remotion in Claude Code, including original music timed to the cuts. Over time I used more of the real game, such as gameplay, decision cards and game events, and fewer generic or simulated visuals.",
          ],
        },
        {
          type: "videos",
          videos: [
            { src: "/media/presidential-favor.mp4", poster: "/media/presidential-favor-poster.jpg", caption: "Follow the Favor, a feature explainer", vertical: true },
            { src: "/media/presidential-border.mp4", poster: "/media/presidential-border-poster.jpg", caption: "Border standoff, a feature explainer", vertical: true },
            { src: "/media/presidential-tide.mp4", poster: "/media/presidential-tide-poster.jpg", caption: "The Tide, a world event", vertical: true },
            { src: "/media/presidential-newsroom.mp4", poster: "/media/presidential-newsroom-poster.jpg", caption: "Newsroom: this week across worlds", vertical: true },
            { src: "/media/presidential-trailer.mp4", poster: "/media/presidential-trailer-poster.jpg", caption: "The game trailer", vertical: true },
          ],
        },
        {
          type: "text",
          body: [
            "I tried different ways of presenting the game: following one country through a term, introducing the decisions players face, and building videos around situations that could hold attention on their own.",
            "Not every direction made it through. Some concepts needed more context, some visuals didn't match the real game, and some designs were too busy for the message. I rebuilt those videos around real gameplay and simplified the designs.",
            "The aim was a video that makes the game make sense without explaining everything at once.",
          ],
        },
        {
          type: "image",
          image: {
            src: "/media/presidential-deficit.webp",
            alt: "Carousel slide reading The deficit is not the debt, with an illustration of a bathtub",
            caption: "Deficit vs debt, an explainer carousel",
            ratio: "portrait",
          },
        },
      ],
    },
    {
      id: "paid",
      title: "Exploring paid acquisition",
      blocks: [
        {
          type: "text",
          body: [
            "I set up and ran paid campaigns on Meta, Reddit and X, made the creatives for them and watched how they performed.",
            "Most of the testing, on audiences and creatives, ran on Meta. Reddit and X got smaller tests to see whether they were worth more budget.",
          ],
        },
        {
          type: "metrics",
          items: [
            { value: "2 to 3x", label: "daily sign-ups on days paid campaigns ran", status: "verified" },
            { value: "~$5", label: "per sign-up reported by Meta", note: "Meta's own count, which we couldn't check against the game's data", status: "verified" },
          ],
        },
        {
          type: "text",
          body: [
            "Tracking was the biggest problem.",
            "We couldn't follow people from an ad to the website, let alone into the app. All we had were the numbers the ad platforms reported, and compared with the number of players we had, it was clear a lot was missing. It also meant we couldn't tell where to spend more money.",
            "The game's admin dashboard showed how many people signed up and played. It couldn't tell us who brought in the most guests or players, where most of our players came from, or which posts worked best.",
          ],
        },
        {
          type: "funnel",
          paths: [
            { label: "Early path", steps: ["Ad", "Website", "Rule a country as a guest", "Sign up within 48 hours to keep progress"], lostAt: 1 },
            { label: "Later path", steps: ["Ad", "App Store or Google Play on a phone, or the website on a laptop", "Sign up", "Rule a country"], lostAt: 1 },
          ],
          caption:
            "Early on, people played as a guest on the website and had 48 hours to sign up to keep their progress. Later, we set up our ads to send people to the App Store or Google Play on their phone, or to the website on a laptop. In both cases we lost track of people once they left the ad, so a sign-up couldn't be tied to the campaign that brought it in.",
        },
        {
          type: "text",
          body: [
            "I didn't want to make spending decisions on numbers we couldn't trust, so I recommended fixing tracking before spending more and wrote a measurement plan: tagged links, shared metric definitions and a weekly performance report.",
            "We added UTM tags to our social links, and I set up Google Analytics and tested the Meta and Reddit pixels. When I left, the Google Analytics code hadn't been added to the game's codebase yet, and the rest of the tracking setup was still to be done.",
          ],
        },
      ],
    },
    {
      id: "performance",
      title: "Looking at performance",
      blocks: [
        {
          type: "text",
          body: [
            "I tracked how the channels, content and campaigns performed, looking past views and impressions where I could, to see how people found the game and what they did next.",
            "On TikTok, people started finding the videos through search, so I kept building content around topics and questions people were already looking up. Instagram also began reaching more people outside the existing follower base.",
          ],
        },
        {
          type: "metrics",
          items: [
            { value: "11.5K", label: "TikTok views from zero in two months", status: "verified" },
            { value: "39%", label: "of TikTok views came from search", status: "verified" },
            { value: "198%", label: "growth in Instagram reach in 28 days", status: "verified" },
            { value: "85%", label: "average watch-through on a YouTube playthrough", note: "On a small number of views", status: "verified" },
          ],
        },
        {
          type: "text",
          body: [
            "YouTube opened later than the other accounts, and views stayed low: one video reached 259 views and most of the others got around 20. I was testing different pacing and hooks to find out why when the project ended.",
            "Across the channels I kept note of which videos brought in new viewers and which ones needed more context.",
            "I also followed people past social media, from finding the game to signing up and playing. A sign-up matters less if the person never plays, so I looked at what happened after sign-up as part of acquisition too.",
            "The same tracking gap applied here. I couldn't always connect a post or a campaign to a player, and I factored that into how I judged performance and what I recommended.",
          ],
        },
      ],
    },
    {
      id: "outcome",
      title: "What came out of the work",
      blocks: [
        {
          type: "metrics",
          items: [
            { value: "13,000+", label: "players from launch to November 2026, as the only marketer", note: "Sign-ups and guest players, from the game dashboard", status: "verified" },
            { value: "81%", label: "of players made at least one move in the game", note: "All players, guests included, from the game dashboard", status: "verified" },
          ],
        },
        {
          type: "text",
          body: [
            "In two months the game went from no marketing presence to an active presence on six platforms, a subreddit where players posted their own questions, recurring content formats, tested paid channels and a measurement plan the team could keep using.",
            "Organic content reached people outside the existing audience: TikTok through search, Instagram through non-followers, and Reddit through conversations players started themselves.",
            "Not everything worked. Some creative missed, and not everything could be measured. The lesson I'd take into any early-stage product: fix tracking before increasing spend.",
          ],
        },
      ],
    },
    {
      id: "next",
      title: "What I'd test next",
      blocks: [
        {
          type: "text",
          body: ["With more time, these are the tests I'd have run next."],
        },
        {
          type: "list",
          items: [
            {
              title: "Newsletter outreach",
              body: "Pitch Presidential to gaming and strategy newsletters, each with its own tagged link. I'd expect fewer sign-ups than from paid ads, but more of them to start playing, because readers chose to click. I'd watch sign-ups per newsletter and how many of those players began a term.",
            },
            {
              title: "Better ad tracking",
              body: "Send each ad through a link that keeps the campaign source when people move to the app store, then check one campaign's reported sign-ups against the game dashboard. I'd expect the gap between platform numbers and the dashboard to narrow enough to compare channels. I'd watch cost per sign-up by channel, counted in the game's own data.",
            },
            {
              title: "Creator partnerships",
              body: "Pay creators whose audiences already play strategy and simulation games to post a playthrough, each with their own link. I'd expect more of their viewers to start playing than people who came from ads, since they've already watched the game being played. I'd watch sign-ups per creator and how many of those players began a term.",
            },
            {
              title: "UGC-style content",
              body: "Run ads in the style players make themselves, such as playthroughs and reactions, against the feature explainers, with the same budget and audience. I'd expect them to hold attention longer in the feed. I'd watch three-second view rate and cost per sign-up for each style.",
            },
          ],
        },
      ],
    },
    {
      id: "game",
      title: "The game",
      blocks: [
        {
          type: "links",
          links: [
            { label: "Play on the web", href: "https://presidential.app" },
            { label: "TikTok", href: "https://www.tiktok.com/@presidential.labs" },
            { label: "Instagram", href: "https://www.instagram.com/presidential__hq/" },
            { label: "X", href: "https://x.com/presidential_hq" },
            { label: "Reddit", href: "https://www.reddit.com/r/playpresidential/" },
            { label: "YouTube", href: "https://www.youtube.com/@presidential_hq" },
          ],
        },
      ],
    },
  ],
};
