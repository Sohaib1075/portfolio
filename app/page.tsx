import Navigation from "./components/navigation";

const experience = [
  "Monitor security activity across an average of 7–8 enterprise clients each day in a 24/7 MSSP.",
  "Triage live alerts, analyze logs, threat hunt, investigate incidents, and document findings in tickets.",
  "Coordinate client communication and endpoint security agent deployment.",
  "Review phishing using SPF, DKIM, DMARC, and sandbox inspection; perform malware triage.",
  "Investigate Active Directory and Kerberos activity including Event ID 4768, Pass-the-Ticket, Kerberoasting, and Golden Ticket indicators.",
  "Analyze LSASS access, Windows Sysmon events, Linux telemetry, and Oracle E-Business Suite processes.",
];

const skillGroups = [
  {
    number: "01",
    title: "SIEM & XDR",
    description: "Detection, correlation, and security monitoring",
    tools: [
      "Wazuh",
      "Microsoft Sentinel",
      "Splunk",
      "Elastic",
      "Stellar Cyber Open XDR",
      "Microsoft Defender XDR",
      "Trend Vision One",
    ],
  },
  {
    number: "02",
    title: "EDR & Security Tools",
    description: "Endpoint, exposure, access, and network controls",
    tools: [
      "Sophos Central · CryptoGuard",
      "Kaspersky Security Center",
      "Linux v16 & MMC",
      "Rapid7 / Nexpose",
      "Delinea Secret Server",
      "Palo Alto Firewalls",
    ],
  },
  {
    number: "03",
    title: "Forensics & Analysis",
    description: "Packet, host, and threat-framework investigation",
    tools: [
      "Wireshark",
      "tshark",
      "CyberChef",
      "Volatility",
      "jq",
      "ausearch",
      "MITRE ATT&CK",
      "Sigma",
      "YARA",
    ],
  },
  {
    number: "04",
    title: "Scripting & Automation",
    description: "Small tools that reduce repetitive SOC work",
    tools: [
      "Python",
      "PySide6",
      "SQLite",
      "Flask",
      "Bash / CLI",
      "Threat-intel lookups",
    ],
  },
];

const projects = [
  {
    number: "01",
    label: "FINAL YEAR PROJECT · ACADEMIC RESEARCH",
    title: "Securing Autonomous AI Agents Against Semantic Exploits",
    description:
      "Researching a three-layer runtime firewall wrapper for autonomous agents. The design combines cryptographic structural token isolation, vector-based threat matching, and statistical perplexity analysis to help defend against prompt injection and semantic exploits.",
    stack: ["Python", "LangChain", "Ollama", "ChromaDB / FAISS"],
    featured: true,
  },
  {
    number: "02",
    label: "DESKTOP AUTOMATION",
    title: "SOC Threat-Intelligence Batch Lookup",
    description:
      "A standalone Windows utility that batch-queries IPv4, IPv6, and domain indicators through VirusTotal API v3 and AbuseIPDB keys. Includes round-robin key use, SQLite caching, and ASN/company ownership display.",
    stack: ["Python", "PySide6", "SQLite", "Threat intelligence"],
    featured: false,
  },
  {
    number: "03",
    label: "EDUCATIONAL CONTENT",
    title: "BugWhy — Security Explainers",
    description:
      "Short-form cybersecurity explainers for YouTube Shorts and Reels, breaking down Active Directory attacks and the Windows events analysts use to investigate them.",
    stack: [
      "Pass the Hash",
      "Pass the Ticket",
      "Kerberoasting",
      "Golden Ticket",
      "Event ID 4768",
    ],
    featured: false,
  },
];

const certifications = [
  ["Microsoft SC-900", "Security, Compliance, and Identity Fundamentals"],
  ["Kaspersky Next EDR Foundations", "Kaspersky"],
  ["Kaspersky KATA & EDR Administration", "Kaspersky"],
  ["Stellar Cyber Admin Associate", "Stellar Cyber"],
];

const training = [
  ["TryHackMe SOC Level 1", "65 hours · 129-day streak · Top 4 status"],
  ["Pre Security & Advent of Cyber", "TryHackMe learning paths"],
  ["Log Analysis with SIEM", "Coursework"],
  ["CompTIA Security+ & Network+", "Coursework"],
];

const achievements = [
  ["5th place", "Stellar Cyber CTF competition"],
  ["Sep 2026", "Ignite Cyber Security Workshop · Bahria University"],
  ["InfoSec 2026", "Attendee"],
  ["Merit award", "Prime Minister’s Laptop Scheme · SMIU, 2025"],
];

const cubeFaces = [
  {
    side: "front",
    colors: [
      "amber", "mint", "mint",
      "mint", "mint", "mint",
      "mint", "mint", "mint",
    ],
    solvingIndex: 0,
  },
  {
    side: "back",
    colors: [
      "amber", "amber", "amber",
      "amber", "mint", "amber",
      "amber", "amber", "amber",
    ],
    solvingIndex: 4,
  },
  {
    side: "right",
    colors: [
      "coral", "blue", "coral",
      "coral", "coral", "coral",
      "coral", "coral", "coral",
    ],
    solvingIndex: 1,
  },
  {
    side: "left",
    colors: [
      "blue", "blue", "blue",
      "blue", "blue", "violet",
      "blue", "blue", "blue",
    ],
    solvingIndex: 5,
  },
  {
    side: "top",
    colors: [
      "cream", "cream", "cream",
      "cream", "cream", "cream",
      "coral", "cream", "cream",
    ],
    solvingIndex: 6,
  },
  {
    side: "bottom",
    colors: [
      "violet", "violet", "violet",
      "violet", "violet", "violet",
      "violet", "cream", "violet",
    ],
    solvingIndex: 7,
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="arrow-icon"
    >
      <path
        d="M4.5 10h10m-4-4 4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  note,
}: {
  index: string;
  eyebrow: string;
  title: string;
  note: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span className="eyebrow-index">{index}</span> / {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      <p className="section-note">{note}</p>
    </div>
  );
}

function ContactLink({
  href,
  label,
  detail,
  external = false,
}: {
  href: string;
  label: string;
  detail: string;
  external?: boolean;
}) {
  return (
    <a
      className="contact-link"
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span className="contact-link-label">{label}</span>
      <span className="contact-link-detail">
        {detail}
        <ArrowIcon />
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <section className="hero shell" id="home">
          <div className="hero-copy">
            <p className="availability">
              <span className="availability-dot" />
              Security operations · Karachi, Pakistan
            </p>
            <h1>
              Muhammad
              <br />
              <span>Sohaib</span>
            </h1>
            <p className="hero-role">
              Level 1 SOC Analyst <i /> Threat Detection &amp; Incident Triage
            </p>
            <p className="hero-intro">
              Software Engineering undergraduate working full-time in a 24/7
              MSSP Security Operations Center. Focused on real-time alert
              monitoring, log analysis, and evidence-led incident
              investigation.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">
                View experience <ArrowIcon />
              </a>
              <a className="button button-secondary" href="#projects">
                Explore projects <ArrowIcon />
              </a>
            </div>
            <div className="hero-socials" aria-label="Social profiles">
              <a
                href="https://github.com/Sohaib1075"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://www.linkedin.com/in/your-profile"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a href="mailto:your.email@example.com">
                Email <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <aside className="hero-visual" aria-label="SOC analyst profile card">
            <div className="visual-topline">
              <span>FIELD NOTES / 001</span>
              <span className="visual-live">
                <span /> KARACHI, PK
              </span>
            </div>
            <div className="radar">
              <div className="radar-ring ring-one" />
              <div className="radar-ring ring-two" />
              <div className="radar-ring ring-three" />
              <div className="radar-cross horizontal" />
              <div className="radar-cross vertical" />
              <div className="radar-sweep" />
              <span className="radar-point point-one" />
              <span className="radar-point point-two" />
              <span className="radar-point point-three" />
              <span className="cube-readout cube-readout-top">
                CUBE ENGINE <strong>03</strong>
              </span>
              <div
                className="cube-stage"
                role="img"
                aria-label="Animated 3D Rubik's cube in a cyber operations display"
              >
                <div className="rubiks-cube" aria-hidden="true">
                  {cubeFaces.map((face) => (
                    <div
                      className={`cube-face cube-face-${face.side}`}
                      key={face.side}
                    >
                      {face.colors.map((color, index) => (
                        <span
                          className={`cube-tile cube-tile-${color}${index === face.solvingIndex ? ` cube-solution-${face.side}` : ""}`}
                          key={`${face.side}-${index}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <span className="cube-readout cube-readout-bottom">
                SOLVER <strong>ACTIVE</strong>
              </span>
              <span className="radar-coordinate coordinate-one">24.86° N</span>
              <span className="radar-coordinate coordinate-two">67.01° E</span>
            </div>
            <div className="visual-caption">
              <div>
                <span className="caption-label">OPERATING PRINCIPLE</span>
                <strong>Verify. Correlate. Respond.</strong>
              </div>
              <span className="caption-mark">MS<span>.</span></span>
            </div>
            <div className="visual-bottomline">
              <span>DEFENSIVE BY DESIGN</span>
              <span>24 / 7 SOC</span>
            </div>
          </aside>
        </section>

        <section className="section shell" id="about">
          <SectionHeading
            index="01"
            eyebrow="About"
            title="Evidence before assumptions."
            note="A verification-first defensive mindset, grounded in telemetry, context, and careful investigation."
          />
          <div className="about-grid">
            <article className="panel about-story">
              <p>
                I cross-check raw Windows and Linux telemetry, process trees,
                and firewall states to separate benign noise from genuine
                threats. My day-to-day work spans alert triage, log analysis,
                phishing review, and incident investigation in a live managed
                SOC environment.
              </p>
              <p>
                I am pursuing a <strong>B.S. in Software Engineering</strong>{" "}
                at <strong>Sindh Madressatul Islam University (SMIU)</strong>,
                Batch 2023 Fall, with expected graduation in June 2027. I
                maintain a <strong>3.5/4.0 GPA</strong> and rank{" "}
                <strong>1st in my class / Top 5 in my batch</strong>.
              </p>
              <p>
                My career focus is <strong>Security Operations &amp; Threat
                Detection</strong>, progressing toward Tier 2 SOC and Incident
                Response roles globally. I plan to pursue a Master&apos;s
                degree in Cybersecurity for the 2027/2028 intake. AI security
                remains an academic research interest.
              </p>
              <div className="story-footer">
                <span className="story-line" />
                <span>Curiosity backed by evidence</span>
              </div>
            </article>
            <div className="about-facts">
              <article className="panel fact-card">
                <span className="fact-index">EDUCATION</span>
                <strong>B.S. Software Engineering</strong>
                <span>SMIU · Class of 2027</span>
              </article>
              <article className="panel fact-card">
                <span className="fact-index">ACADEMIC STANDING</span>
                <strong>3.5 / 4.0 GPA</strong>
                <span>1st in class · Top 5 in batch</span>
              </article>
              <article className="panel fact-card">
                <span className="fact-index">CAREER DIRECTION</span>
                <strong>Tier 2 SOC / IR</strong>
                <span>Security Operations &amp; Response</span>
              </article>
              <article className="panel fact-card">
                <span className="fact-index">NEXT MILESTONE</span>
                <strong>M.Sc. Cybersecurity</strong>
                <span>Target intake · 2027 / 2028</span>
              </article>
            </div>
          </div>
        </section>

        <section className="section shell" id="experience">
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title="Working the signal."
            note="Hands-on monitoring and investigation in a high-tempo managed security environment."
          />
          <article className="panel experience-card">
            <div className="experience-heading">
              <div>
                <p className="experience-label">CURRENT ROLE</p>
                <h3>SuperSecure</h3>
                <p className="experience-company">Managed Security Service Provider</p>
              </div>
              <span className="experience-location">KARACHI, PAKISTAN</span>
            </div>
            <div className="experience-body">
              <div className="experience-role">
                <strong>SOC Analyst L1</strong>
                <span>Trainee / Former Remote Intern</span>
                <span className="shift-tag">ROTATIONAL 24 / 7 SHIFTS</span>
              </div>
              <ul className="experience-list">
                {experience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="experience-foot">
              <span>CLIENT COVERAGE</span>
              <strong>7–8 enterprise clients daily</strong>
            </div>
          </article>
        </section>

        <section className="section shell" id="skills">
          <SectionHeading
            index="03"
            eyebrow="Technical stack"
            title="Tools for the investigation."
            note="Platforms and workflows used across monitoring, endpoint security, forensics, and automation."
          />
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="panel skill-card" key={group.number}>
                <div className="skill-top">
                  <span className="skill-number">{group.number}</span>
                  <span className="skill-indicator" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="tag-list">
                  {group.tools.map((tool) => (
                    <span className="tag" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section shell" id="projects">
          <SectionHeading
            index="04"
            eyebrow="Selected work"
            title="Projects with a purpose."
            note="Practical SOC tooling alongside a clearly scoped academic research project."
          />
          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`panel project-card${project.featured ? " project-featured" : ""}`}
                key={project.number}
              >
                <div className="project-meta">
                  <span>{project.label}</span>
                  <span className="project-number">{project.number}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {project.featured && (
                  <div className="research-boundary">
                    <span className="boundary-marker">NOTE</span>
                    Academic AI security research; professional focus remains
                    SOC &amp; Threat Detection.
                  </div>
                )}
                <div className="tag-list">
                  {project.stack.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section shell" id="credentials">
          <SectionHeading
            index="05"
            eyebrow="Credentials"
            title="Learning in practice."
            note="Industry training, continued hands-on learning, and academic recognition."
          />
          <div className="credential-grid">
            <article className="panel credential-card">
              <div className="credential-heading">
                <h3>Certifications</h3>
                <span>01 — 04</span>
              </div>
              <ul>
                {certifications.map(([name, issuer]) => (
                  <li key={name}>
                    <span>{name}</span>
                    <span className="credential-detail">{issuer}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article className="panel credential-card">
              <div className="credential-heading">
                <h3>Training &amp; study</h3>
                <span>ONGOING</span>
              </div>
              <ul>
                {training.map(([name, detail]) => (
                  <li key={name}>
                    <span>{name}</span>
                    <span className="credential-detail">{detail}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
          <div className="achievement-grid">
            {achievements.map(([title, detail], index) => (
              <article className="panel achievement-card" key={title}>
                <span className="achievement-number">
                  0{index + 1} / ACHIEVEMENT
                </span>
                <strong>{title}</strong>
                <span>{detail}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section shell" id="contact">
          <div className="contact-copy">
            <p className="eyebrow">
              <span className="eyebrow-index">06</span> / Contact
            </p>
            <h2>
              Let&apos;s make
              <br />
              <span>security stronger.</span>
            </h2>
            <p>
              Recruiters, SOC teams, and cybersecurity collaborators are
              welcome to reach out. Let&apos;s connect over detection, incident
              response, and practical security work.
            </p>
            <div className="contact-location">
              <span className="location-dot" />
              Karachi, Pakistan
            </div>
          </div>
          <div className="contact-panel">
            <ContactLink
              href="mailto:your.email@example.com"
              label="EMAIL"
              detail="your.email@example.com"
            />
            <ContactLink
              href="https://www.linkedin.com/in/your-profile"
              label="LINKEDIN"
              detail="Add your profile"
              external
            />
            <ContactLink
              href="https://github.com/Sohaib1075"
              label="GITHUB"
              detail="Sohaib1075"
              external
            />
          </div>
        </section>
      </main>
      <footer className="footer shell">
        <a className="footer-brand" href="#home">
          <span className="brand-mark">MS</span>
          <span>Muhammad Sohaib</span>
        </a>
        <span>Security Operations · Threat Detection</span>
        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
        <span className="footer-copy">
          © {new Date().getFullYear()} Muhammad Sohaib
        </span>
      </footer>
    </>
  );
}
