import Link from "next/link";
import { formatDate, getAllPosts, getEvents } from "@/lib/content";

// The home page. The longer "about me" story lives on /about/ (content/pages/about.html).
// Photos come from older blog posts in public/images/blog/.

const IMG = "/images/blog";

const themes = [
  {
    color: "pink",
    kicker: "Animals",
    title: "I innovate animal advocacy",
    text:
      "I've spent my life speaking up for animals, and I keep looking for new ways to do it. I dream up fresh ideas, test them with friends, and help other advocates find their own path. The best organizing feels like a good potluck: everyone brings something, and people want to come back.",
    photo: `${IMG}/healing/fas-1030x773.jpg`,
    alt: "Unny and a friend smiling and holding a handwritten #FastAgainstSlaughter sign",
    link: { href: "/about/", label: "Read my story" },
  },
  {
    color: "teal",
    kicker: "Healing",
    title: "Care is part of the work",
    text:
      "Changing the world is long work, and activists need care too. I bring meditation, reflection and kindness into our movements, so we can keep going and treat each other well along the way.",
    photo: `${IMG}/reflections-on-the-thanksgiving-meditation-retreat-for-animal-advocates/img_8897-1030x773.jpg`,
    alt: "A sunny deck at a meditation retreat, with autumn trees, wooded hills and a sign that says kindness is contagious",
    link: { href: "/blog/healing/", label: "My life mission" },
  },
  {
    color: "gold",
    kicker: "Roots",
    title: "Minnesota kid, Kerala family",
    text:
      "I grew up in Minnesota and spent childhood visits with family in India. Those roots shape how I see justice, community and home, and I love building with South Asian and BIPOC organizers.",
    photo: `${IMG}/my-50th-birthday/a1e1f44b-6aa9-4a7d-96de-183aa8419f93.jpg`,
    alt: "Unny at age six, grinning at the bottom right, with his siblings, cousins and grandparents in India",
    link: { href: "/blog/india-trip-2017/", label: "Back to India" },
  },
  {
    color: "lime",
    kicker: "Movement",
    title: "Swim, bike, run, repeat",
    text:
      "Triathlons, running and long bike rides keep me grounded and happy. In 2023 I donated a kidney to a stranger, and I'm still racing and still high-fiving everyone at the finish line.",
    photo: `${IMG}/triathlon-high-fives/whatsapp-image-2019-08-31-at-10.19.36-am.jpeg`,
    alt: "Unny and his brother Krishnan in red shirts, wearing finisher medals after a triathlon",
    // Tall photo: keep the faces (upper part) in the frame.
    focus: "center 22%",
    link: { href: "/kidney/", label: "My kidney donation" },
  },
];

const words = ["animals", "healing", "potlucks", "justice", "triathlons", "singing", "roots", "community"];

function Doodles() {
  // Hand-drawn style decorations around the photo collage. Purely decorative.
  return (
    <svg className="doodles" viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5">
        {/* sun */}
        <circle cx="352" cy="46" r="18" stroke="var(--gold)" />
        <path d="M352 12v-8M352 88v-8M386 46h8M310 46h8M376 22l6-6M322 76l6-6M376 70l6 6M322 16l6 6" stroke="var(--gold)" />
        {/* heart */}
        <path d="M34 300c-14-14-4-34 12-26 16-8 26 12 12 26l-12 12z" stroke="var(--pink)" />
        {/* squiggle */}
        <path d="M250 372c12-14 24 14 36 0s24 14 36 0 24 14 36 0" stroke="var(--teal)" />
        {/* sparkles */}
        <path d="M40 60v24M28 72h24" stroke="var(--lime)" />
        <path d="M380 250v16M372 258h16" stroke="var(--pink)" />
      </g>
    </svg>
  );
}

export default function Home() {
  const posts = getAllPosts().slice(0, 1);
  const today = new Date().toISOString().slice(0, 10);
  const nextEvent = getEvents()
    .filter((e) => (e.end ?? e.start).slice(0, 10) >= today)
    .at(-1);

  return (
    <div className="home">
      <section className="h-hero">
        <div className="h-hero-text">
          <p className="h-eyebrow">Hi, I&rsquo;m Unny <Link href="/pronunciation/">(how to say it)</Link></p>
          <h1>
            Joyful activism for a <em>kinder</em> world.
          </h1>
          <p className="h-lede">
            I&rsquo;m an animal advocate, organizer and fundraiser. I bring people together to help animals, heal, and
            build a fairer world, with plenty of good food, laughter and singing along the way.
          </p>
          <p className="h-buttons">
            <Link className="pill pill-pink" href="/contact/">Say hello</Link>
            <Link className="pill pill-teal" href="/mailing-list/">Join my mailing list</Link>
            <Link className="pill pill-ink" href="/events/">Come to an event</Link>
          </p>
        </div>
        <div className="h-collage">
          <Doodles />
          {/* eslint-disable @next/next/no-img-element */}
          <figure className="polaroid p1">
            <img src="/images/home/red-jacket.jpg" alt="Unny in a red jacket and glasses, grinning at the camera" />
          </figure>
          <figure className="polaroid p2">
            <img src="/images/home/bike-helmet.jpg" alt="Unny in a bright green bike helmet, smiling in a sunny park" />
            <figcaption>on my bike</figcaption>
          </figure>
          <figure className="polaroid p3">
            <img
              src="/images/home/potluck-pavilion.jpg"
              alt="Unny taking a selfie with eight smiling friends around a picnic table by a river"
            />
            <figcaption>with friends</figcaption>
          </figure>
          {/* eslint-enable @next/next/no-img-element */}
        </div>
      </section>

      <ul className="h-ribbon" aria-label="Things I love">
        {words.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>

      <section aria-labelledby="about-title">
        <h2 id="about-title" className="h-title">What I&rsquo;m about</h2>
        <ul className="h-themes">
          {themes.map((t) => (
            <li key={t.title} className={`h-theme h-${t.color}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.photo} alt={t.alt} loading="lazy" style={t.focus ? { objectPosition: t.focus } : undefined} />
              <div>
                <p className="h-kicker">{t.kicker}</p>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <Link href={t.link.href}>{t.link.label} &rarr;</Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="h-job" aria-labelledby="job-title">
        <div>
          <p className="h-kicker">Now hiring me</p>
          <h2 id="job-title">I&rsquo;m looking for my next job</h2>
          <p>
            I&rsquo;ve raised money for social justice causes for years, and I love helping people give in ways that
            feel meaningful. I&rsquo;m looking for fundraising work with a team that&rsquo;s making the world kinder.
          </p>
        </div>
        <p className="h-buttons">
          <Link className="pill pill-white" href="/next/">What I&rsquo;m looking for</Link>
          <Link className="pill pill-outline" href="/resume/">My resume</Link>
        </p>
      </section>

      <section className="h-join" aria-labelledby="join-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="h-join-photo"
          src={`${IMG}/wellness-day-for-animal-advocates-recap/28685375_10156280955370152_6547381397382758400_o-1030x773.jpg`}
          alt="A big bowl of colorful vegan salad at a community gathering"
          loading="lazy"
        />
        <div>
          <h2 id="join-title" className="h-title">Pull up a chair</h2>
          <p className="h-join-intro">Movements are made of people. Here&rsquo;s how to join me.</p>
          <ul>
            <li>
              <strong>Come in person.</strong>{" "}
              {nextEvent ? (
                <>Next up: <Link href="/events/">{nextEvent.title}</Link>.</>
              ) : (
                <>Potlucks, races, celebrations and gatherings. <Link href="/events/">See my events</Link>.</>
              )}
            </li>
            <li>
              <strong>Organize with me.</strong> Have an idea for helping animals, or want to build something together?{" "}
              <Link href="/contact/">Get in touch</Link>.
            </li>
            <li>
              <strong>Stay in the loop.</strong> One note a month or less, by{" "}
              <Link href="/mailing-list/">email or WhatsApp</Link>.
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="blog-title">
        <h2 id="blog-title" className="h-title">Latest from my blog</h2>
        <ul className="h-posts">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}/`}>
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt="" loading="lazy" />
                ) : (
                  <span className="h-post-noimg" aria-hidden="true">U</span>
                )}
                <span className="h-post-date">{formatDate(p.date)}</span>
                <span className="h-post-title">{p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p><Link href="/blog/">All posts &rarr;</Link></p>
      </section>
    </div>
  );
}
