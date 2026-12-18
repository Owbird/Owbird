import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowUpRight, BookOpen, CircleUserRound, Network, Orbit, Workflow } from "lucide-react";

import { BlogSection } from "@/components/blog-section";
import { OrbitalHero } from "@/components/orbital-hero";
import { Projects } from "@/components/projects";
import { ResearchPapers } from "@/components/research-papers";
import { name } from "@/lib/utils";
import styles from "./universe.module.css";

const showResearch = process.env.NODE_ENV !== "production";

const sectors = [
  { label: "Research", name: "The Observatory", href: "#research", icon: Orbit },
  { label: "Software", name: "The Workshop", href: "#work", icon: Workflow },
  { label: "Infrastructure", name: "The Network", href: "#infrastructure", icon: Network },
  { label: "Writing", name: "The Archive", href: "#blog", icon: BookOpen },
  { label: "About", name: "The Identity", href: "#about", icon: CircleUserRound },
].filter((sector) => showResearch || sector.href !== "#research");

type Destination = "observatory" | "workshop" | "network" | "archive" | "identity";

function Chapter({ id, destination, children }: { id: string; destination: Destination; children: ReactNode }) {
  return (
    <div id={id} className={styles.chapter} data-destination={destination}>
      <div className={styles.chapterContent}>{children}</div>
      <div className={styles.chapterVisual} aria-hidden="true">
        <div className={styles.chapterStars} />
        <div className={styles.chapterObject}>
          <div className={styles.structure}><span /><span /><span /></div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className={styles.universe} id="top">
      <header className={styles.header}>
        <Link href="/" className={styles.wordmark} aria-label="Owbird home">
          <span className={styles.mark} aria-hidden="true" />
          owbird
        </Link>
        <nav aria-label="Primary" className={styles.nav}>
          <a href="#explore">Explore</a>
          <a href="#about">About</a>
          <a href="mailto:me@owbird.dev">Contact <ArrowUpRight size={13} aria-hidden /></a>
        </nav>
      </header>

      <section className={styles.hero} aria-labelledby="universe-heading">
        <div className={styles.starfield} aria-hidden="true" />
        <OrbitalHero />
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}><span /> Independent digital universe / 001</p>
          <h1 id="universe-heading">Ideas become<br />systems<span>.</span></h1>
          <p className={styles.subhead}>Systems become discoveries.</p>
          <p className={styles.byline}>{name} <span>·</span> Software Engineer <span>·</span> Independent Researcher</p>
          <div className={styles.heroActions}>
            <a className={styles.primary} href="#explore">Enter universe <ArrowDownRight size={17} aria-hidden /></a>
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
          <span>{showResearch ? "Five" : "Four"} destinations</span>
        </div>
        <ul className={styles.sectors}>
          {sectors.map(({ label, name, href, icon: Icon }) => (
            <li key={href}>
              <Link href={href}>
                <Icon size={24} strokeWidth={1.4} aria-hidden />
                <span><small>{label}</small>{name}</span>
                <ArrowUpRight size={16} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.content}>
        {showResearch && (
          <Chapter id="research" destination="observatory">
            <ResearchPapers index="01" />
          </Chapter>
        )}
        <Chapter id="work" destination="workshop">
          <Projects index={showResearch ? "02" : "01"} />
        </Chapter>
        <Chapter id="infrastructure" destination="network">
          <section className={styles.profile}>
            <p className={styles.kicker}>{showResearch ? "03" : "02"} / Infrastructure</p>
            <h2>The Network</h2>
            <p>Data collection pipelines, database systems and automation behind my research and software.</p>
            <a href="#work">Explore engineering projects <ArrowUpRight size={16} aria-hidden /></a>
          </section>
        </Chapter>
        <Chapter id="blog" destination="archive">
          <BlogSection index={showResearch ? "04" : "03"} />
        </Chapter>
        <Chapter id="about" destination="identity">
          <section className={styles.profile}>
            <p className={styles.kicker}>{showResearch ? "05" : "04"} / About</p>
            <h2>The Identity</h2>
            <p><strong>{name}</strong> is a software engineer and independent researcher designing secure infrastructure, developer tooling, and distributed platforms.</p>
            <div className={styles.profiles}>
              <a href="https://github.com/owbird">GitHub <ArrowUpRight size={16} aria-hidden /></a>
              <a href="https://linkedin.com/in/obed-forkuo">LinkedIn <ArrowUpRight size={16} aria-hidden /></a>
              <a href="mailto:me@owbird.dev">Contact <ArrowUpRight size={16} aria-hidden /></a>
            </div>
          </section>
        </Chapter>
      </div>
      <footer className={styles.footer}><span>© {new Date().getFullYear()} {name}</span><a href="#top">Back to top</a></footer>
    </main>
  );
}
