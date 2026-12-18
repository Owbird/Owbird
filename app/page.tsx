import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowUpRight, BookOpen, CircleUserRound, Orbit, Workflow } from "lucide-react";

import { BlogSection } from "@/components/blog-section";
import { ChapterDiagrams, ChapterVisual, type Destination } from "@/components/chapter-diagrams";
import { IdentityLogo } from "@/components/identity-logo";
import { Projects } from "@/components/projects";
import { ResearchPapers } from "@/components/research-papers";
import { SiteLogo } from "@/components/site-logo";
import { name } from "@/lib/utils";
import styles from "./universe.module.css";
import { getResearchWorks, ORCID_ID } from "@/lib/orcid";

export const dynamic = "force-static";

const allSectors = ([
  { label: "Research", name: "The Observatory", id: "research", destination: "observatory", icon: Orbit },
  { label: "Software", name: "The Workshop", id: "work", destination: "workshop", icon: Workflow },
  { label: "Writing", name: "The Archive", id: "blog", destination: "archive", icon: BookOpen },
  { label: "About", name: "The Identity", id: "about", destination: "identity", icon: CircleUserRound },
] as const);

function Chapter({ id, destination, children }: { id: string; destination: Destination; children: ReactNode }) {
  return (
    <div id={id} className={styles.chapter} data-destination={destination}>
      <div className={styles.chapterContent}>{children}</div>
      <ChapterVisual destination={destination} />
    </div>
  );
}

export default async function Home() {
  const works = await getResearchWorks();
  const showResearch = works.length > 0;
  const sectors = allSectors.filter((sector) => showResearch || sector.id !== "research");
  return (
    <main className={styles.universe} id="top">
      <header className={styles.header}>
        <SiteLogo />
        <nav aria-label="Primary" className={styles.nav}>
          <a href="#explore">Explore</a>
          <a href="#about">About</a>
          <a href="mailto:fork.obed@gmail.com">Contact <ArrowUpRight size={13} aria-hidden /></a>
        </nav>
      </header>

      <section className={styles.hero} aria-labelledby="universe-heading">
        <div className={styles.starfield} aria-hidden="true" />
        <div className={styles.splash} aria-hidden="true" />
        <div className={styles.heroEmblem} aria-hidden="true">
          <div className={styles.emblemOrbits}>
            <div className={styles.emblemOrbit}><span /></div>
            <div className={styles.emblemOrbit}><span /></div>
            <div className={styles.emblemOrbit}><span /></div>
          </div>
          <IdentityLogo hero />
        </div>
        <div className={styles.heroContent}>
          <h1 id="universe-heading">
            <span className={styles.greetingLine}>Hi,</span>{" "}
            <span className={styles.greetingLine}>I'm Obed<span className={styles.greetingPeriod}>.</span></span>
          </h1>
          <p className={styles.subhead}>Software Engineer · Systems Researcher</p>
          <div className={styles.heroActions}>
            <a className={styles.primary} href="#explore">Enter my world <ArrowDownRight size={17} aria-hidden /></a>
            <a className={styles.secondary} href="#about">View profile <ArrowUpRight size={15} aria-hidden /></a>
          </div>
        </div>
        <div className={styles.status}>
          <a href="#explore"><ArrowDown size={15} aria-hidden /> Scroll to descend</a>
          <span><i /> System online</span>
        </div>
      </section>

      <section id="explore" className={styles.explore} aria-labelledby="explore-title">
        <div className={styles.sectionHeading}>
          <h2 id="explore-title">Explore the universe</h2>
          <span>{showResearch ? "Four" : "Three"} destinations</span>
        </div>
        <ul className={styles.sectors}>
          {sectors.map(({ label, name, id, icon: Icon }) => (
            <li key={id}>
              <Link href={`#${id}`}>
                <Icon size={24} strokeWidth={1.4} aria-hidden />
                <span><small>{label}</small>{name}</span>
                <ArrowUpRight size={16} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.content}>
        <div className={styles.chapterTrack}>
          {showResearch && (
            <Chapter id="research" destination="observatory">
              <ResearchPapers index="01" works={works} />
            </Chapter>
          )}
          <Chapter id="work" destination="workshop">
            <Projects index={showResearch ? "02" : "01"} />
          </Chapter>
          <Chapter id="blog" destination="archive">
            <BlogSection index={showResearch ? "03" : "02"} />
          </Chapter>
          <Chapter id="about" destination="identity">
            <section className={styles.profile}>
              <p className={styles.kicker}>{showResearch ? "04" : "03"} / About</p>
              <h2>The Identity</h2>
              <p><strong>{name}</strong> is a software engineer and systems researcher designing secure infrastructure, developer tooling, and distributed platforms.</p>
              <div className={styles.profiles}>
                <a href="https://github.com/owbird">GitHub <ArrowUpRight size={16} aria-hidden /></a>
                <a href="https://linkedin.com/in/obed-forkuo">LinkedIn <ArrowUpRight size={16} aria-hidden /></a>
                <a href={`https://orcid.org/${ORCID_ID}`} rel="me">ORCID <ArrowUpRight size={16} aria-hidden /></a>
                <a href="mailto:fork.obed@gmail.com">Contact <ArrowUpRight size={16} aria-hidden /></a>
              </div>
            </section>
          </Chapter>
        </div>
        <ChapterDiagrams chapters={sectors.map(({ id, destination }) => ({ id, destination }))} />
      </div>
      <footer className={styles.footer}><span>© {new Date().getFullYear()} {name}</span><a href="#top">Back to top</a></footer>
    </main>
  );
}
