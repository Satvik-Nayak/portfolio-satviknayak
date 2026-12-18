import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ContactSection } from "@/components/sections/contact";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { publicAsset } from "@/lib/hosting";
import styles from "./portfolio.module.css";

const clientWork = [
  {
    name: "Divine Stay Gokarna",
    category: "Hospitality · Direct booking",
    description: "I put the room rates, guest policies and booking enquiry in one place. Guests can look around with the 360° tour, then share their dates with the host on WhatsApp.",
    href: "https://satvik-nayak.github.io/divine-stay/",
    image: "/images/projects/divine-stay-room.webp",
    alt: "Guest room featured on the Divine Stay website",
  },
  {
    name: "Jayadeva Construction",
    category: "Construction · Business website",
    description: "I brought the company’s engineering services, interiors gallery and quote enquiry together. Visitors can see the work before they start a conversation.",
    href: "https://satvik-nayak.github.io/jayadev-construction-website/",
    image: "/images/projects/jayadeva-villa.jpg",
    alt: "Villa featured on the Jayadeva Construction website",
  },
] as const;

const projectSummaries: Record<string, string> = {
  "flexifit-ai-fitness-trainer": "I explored how voice guidance and personalised plans could make a workout easier to follow.",
  "attendance-management-system": "A PHP and MySQL app for marking attendance and generating reports from the same records.",
  "college-management-system": "A full-stack project for keeping student records and academic workflows in one place.",
  "sn-tech-solutions-website": "The website I built for my own business, with a clear path from service details to an enquiry.",
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className={styles.portfolio}>
        <section id="home" className={styles.hero} aria-labelledby="home-title">
          <div className={styles.heroCopy}>
            <p className={styles.label}>Software developer · Ankola, Karnataka</p>
            <h1 id="home-title">Satvik<br /><em>Nayak</em></h1>
            <p className={styles.intro}>
              I build websites for local businesses and software for the work behind them.
              I also run SN Tech Solutions in coastal Karnataka.
            </p>
            <div className={styles.actions}>
              <a className={styles.button} href="#projects">See my work <ArrowDown size={17} aria-hidden="true" /></a>
              <Link id="resume" className={styles.textLink} href="/resume">View résumé <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <figure className={styles.portrait}>
            <div className={styles.portraitFrame}>
              <Image src={publicAsset(siteConfig.profileImagePath)} alt="Portrait of Satvik Nayak"
                width={819} height={1024} sizes="(max-width: 720px) 85vw, 390px" priority />
            </div>
            <figcaption>Available for software roles and client work</figcaption>
          </figure>
        </section>

        <section id="projects" className={styles.section} aria-labelledby="work-title">
          <div className={styles.sectionHeader}>
            <h2 id="work-title">Selected work</h2>
            <a className={styles.textLink} href={siteConfig.links.github} id="github">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className={styles.featured}>
            {clientWork.map((project) => (
              <article key={project.name} className={styles.feature}>
                <a className={styles.projectImage} href={project.href} aria-label={`Visit ${project.name}`}>
                  <Image src={publicAsset(project.image)} alt={project.alt} fill
                    sizes="(max-width: 720px) 94vw, (max-width: 1100px) 47vw, 530px" />
                  <span className={styles.projectArrow}><ArrowUpRight aria-hidden="true" size={24} /></span>
                </a>
                <p className={styles.label}>{project.category}</p>
                <h3><a href={project.href}>{project.name}</a></h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
          <h3 className={styles.listHeading}>More projects</h3>
          <ul className={styles.projectList}>
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/projects/${project.slug}`}>
                  <span>{project.title}</span>
                  <span>{projectSummaries[project.slug] ?? project.description}</span>
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className={`${styles.section} ${styles.about}`} aria-labelledby="about-title">
          <h2 id="about-title">About me</h2>
          <div className={styles.aboutCopy}>
            <p>
              I’m a computer science and engineering graduate from Anjuman Institute of
              Technology and Management in Bhatkal. I started SN Tech Solutions in 2023
              and work with clients on websites, networking and security systems.
            </p>
            <p>
              With a business website, I start by asking what a visitor needs to do.
              For a homestay, that might be checking a price or sending dates to the host
              without having to call first.
            </p>
            <dl className={styles.background}>
              <div id="experience"><dt>Experience</dt><dd>Founder of SN Tech Solutions · Software intern at Edutainer</dd></div>
              <div id="education"><dt>Education</dt><dd>B.E. Computer Science and Engineering · {siteConfig.education[0].duration}</dd></div>
              <div id="skills"><dt>Tools I use</dt><dd>React, JavaScript, PHP, MySQL and Python</dd></div>
            </dl>
            <div className={styles.actions}>
              <Link href="/resume" className={styles.textLink}>Read my résumé <ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link id="articles" href="/blog" className={styles.textLink}>Read my notes <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section id="company" className={`${styles.section} ${styles.company}`} aria-labelledby="company-title">
          <div>
            <h2 id="company-title">SN Tech Solutions</h2>
            <p>Web development, networking, CCTV and IT support for businesses.</p>
          </div>
          <div id="services" className={styles.actions}>
            <Link href="/services" className={styles.textLink}>Services and quotes <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <a className={styles.textLink} href={siteConfig.links.companyWebsite}>Company website <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <div className={styles.contact}><ContactSection /></div>
      </main>
      <Footer />
    </>
  );
}
