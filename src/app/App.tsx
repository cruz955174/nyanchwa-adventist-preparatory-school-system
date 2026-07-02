import { useState, useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Download,
  ExternalLink,
  Menu,
  X,
  Mail,
  MapPin,
  ChevronRight,
  Terminal,
  Code2,
  Layers,
  Cpu,
  Send,
  ArrowUpRight,
  Calendar,
  Briefcase,
  MessageSquare,
  ThumbsUp,
  GitPullRequest,
  BookOpen,
  Users,
  Hash,
  TrendingUp,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Project {
  title: string;
  description: string;
  stack: string[];
  accent: "cyan" | "purple";
  icon: React.ReactNode;
}

interface Experience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
  accent: "cyan" | "purple";
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = ["About", "Skills", "Projects", "Discussions", "Experience", "Contact"];

const SKILLS: { category: string; icon: React.ReactNode; items: string[]; accent: "cyan" | "purple" }[] = [
  {
    category: "Web3 & Blockchain",
    icon: <Layers size={18} />,
    accent: "cyan",
    items: ["Solidity", "Smart Contracts", "Decentralized Architectures"],
  },
  {
    category: "Frontend & Backend",
    icon: <Code2 size={18} />,
    accent: "purple",
    items: ["React", "Java", "Python", "SQL", "C / C++"],
  },
  {
    category: "Tools & Databases",
    icon: <Terminal size={18} />,
    accent: "cyan",
    items: ["MySQL", "XAMPP", "Git / GitHub", "ngrok"],
  },
  {
    category: "Core Engineering",
    icon: <Cpu size={18} />,
    accent: "purple",
    items: [
      "Database Management",
      "Network Subnetting",
      "Digital Logic Design",
      "Operating Systems",
      "Human-Computer Interaction",
    ],
  },
];

const PROJECTS: Project[] = [
  {
    title: "Decentralized Revenue Management Architecture",
    description:
      "A forward-thinking approach to localized financial infrastructure, translating traditional revenue concepts into secure, auditable Solidity smart contracts, with local network tunneling configured via ngrok for deployment testing.",
    stack: ["Solidity", "React", "MySQL", "ngrok"],
    accent: "cyan",
    icon: <Layers size={22} />,
  },
  {
    title: "Shopeasy — E-commerce Platform",
    description:
      "A collaborative full-stack web application built with a rigorous focus on Human-Computer Interaction (HCI) principles, featuring responsive UI components, optimized user flows, and extensive usability evaluations.",
    stack: ["React", "GitHub", "Vercel"],
    accent: "purple",
    icon: <Code2 size={22} />,
  },
  {
    title: "Automated Logic-Controlled Irrigation System",
    description:
      "An engineering project combining digital logic design, Boolean algebra, and Python scripting to automate a moisture-controlled water pump for optimized agricultural efficiency.",
    stack: ["Python", "Digital Logic", "Systems Automation"],
    accent: "cyan",
    icon: <Cpu size={22} />,
  },
];

type DiscussionKind = "thread" | "pr" | "answer" | "post" | "milestone";

interface Discussion {
  kind: DiscussionKind;
  platform: string;
  title: string;
  body: string;
  tags: string[];
  date: string;
  reactions?: number;
  replies?: number;
  accent: "cyan" | "purple";
}

const DISCUSSIONS: Discussion[] = [
  {
    kind: "milestone",
    platform: "Personal Log",
    title: "Completed first end-to-end Solidity contract deployment",
    body:
      "After weeks of grinding through the EVM docs and debugging gas estimation errors, I successfully deployed a revenue-tracking contract to a local Hardhat node — tunneled live via ngrok. The mental model shift from OOP to contract-oriented thinking finally clicked.",
    tags: ["Solidity", "EVM", "Hardhat", "Web3"],
    date: "Jun 2025",
    accent: "cyan",
  },
  {
    kind: "thread",
    platform: "GitHub Discussions",
    title: "Discussion: Best practices for re-entrancy guards in multi-token contracts",
    body:
      "Started a thread exploring whether OpenZeppelin's ReentrancyGuard is sufficient when dealing with ERC-20 callbacks in custom revenue-split logic. Got helpful input from two contributors pointing me toward the checks-effects-interactions pattern as a layered defense.",
    tags: ["Solidity", "Security", "OpenZeppelin"],
    date: "May 2025",
    reactions: 14,
    replies: 7,
    accent: "purple",
  },
  {
    kind: "answer",
    platform: "Stack Overflow",
    title: "Answered: MySQL GROUP BY with window functions for aggregated revenue reports",
    body:
      "Contributed a detailed answer on using ROW_NUMBER() and PARTITION BY to generate per-county revenue breakdowns without collapsing rows — relevant to the county government system I was building. The answer was upvoted and marked accepted.",
    tags: ["MySQL", "SQL", "Window Functions"],
    date: "Apr 2025",
    reactions: 22,
    accent: "cyan",
  },
  {
    kind: "pr",
    platform: "GitHub",
    title: "PR merged: Add HCI accessibility audit to Shopeasy checkout flow",
    body:
      "Opened and merged a pull request introducing WCAG 2.1 AA-compliant focus management and ARIA labels across the checkout funnel. Reviewed by two teammates; resolved three rounds of feedback on keyboard navigation edge cases.",
    tags: ["React", "Accessibility", "HCI", "Shopeasy"],
    date: "Mar 2025",
    replies: 9,
    accent: "purple",
  },
  {
    kind: "post",
    platform: "Dev Community",
    title: "Post: How I used Boolean algebra to simplify a 4-variable irrigation control circuit",
    body:
      "Wrote a breakdown of the Karnaugh map reduction I applied to the moisture-sensor logic in my irrigation project — cutting the gate count from 11 to 6. Got good engagement from embedded systems folks and sparked a follow-up discussion on FPGA implementations.",
    tags: ["Digital Logic", "Python", "Systems", "K-Map"],
    date: "Feb 2025",
    reactions: 38,
    replies: 12,
    accent: "cyan",
  },
  {
    kind: "thread",
    platform: "KU Engineering Discord",
    title: "Thread: Comparing subnetting approaches — VLSM vs FLSM for campus lab topology",
    body:
      "Led a study-group discussion on Variable Length Subnet Masking for our Networks coursework. Shared a worked topology example for 6 subnets across a /22 block. The thread grew to 20+ replies and became a pinned resource for the cohort.",
    tags: ["Networking", "Subnetting", "VLSM", "IP Addressing"],
    date: "Jan 2025",
    replies: 23,
    accent: "purple",
  },
];

const EXPERIENCE: Experience[] = [
  {
    role: "Attaché",
    company: "Kisii County Government",
    period: "May 2026 – Present",
    accent: "cyan",
    bullets: [
      "Developing and optimizing core application features for county systems.",
      "Assisting in database management and schema maintenance.",
      "Supporting local tech infrastructure and internal tooling.",
    ],
  },
  {
    role: "Cyber & Data Assistant",
    company: "Wasafi Cyber",
    period: "Mar 2024 – Aug 2024",
    accent: "purple",
    bullets: [
      "Managed secure data entry and maintained file management protocols.",
      "Handled client system troubleshooting and hardware diagnostics.",
      "Enforced data hygiene practices across shared workstations.",
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function useTypingCycle(words: string[], speed = 80, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }

    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return displayed;
}

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function GlowDot({ color }: { color: "cyan" | "purple" }) {
  return (
    <span
      className="inline-block w-2 h-2 rounded-full animate-pulse"
      style={{
        background: color === "cyan" ? "#00f5ff" : "#a855f7",
        boxShadow: `0 0 8px ${color === "cyan" ? "#00f5ff" : "#a855f7"}`,
      }}
    />
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span
        className="font-mono text-xs tracking-[0.25em] uppercase"
        style={{ color: "#00f5ff" }}
      >
        {children}
      </span>
      <span className="h-px flex-1 max-w-[60px]" style={{ background: "rgba(0,245,255,0.25)" }} />
    </div>
  );
}

function NavBar({
  active,
  mobileOpen,
  setMobileOpen,
}: {
  active: string;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}) {
  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-16"
        style={{
          background: "rgba(11,11,19,0.85)",
          borderBottom: "1px solid rgba(0,245,255,0.08)",
          backdropFilter: "blur(16px)",
        }}
      >
        <span
          className="font-mono font-bold text-base tracking-tight"
          style={{ color: "#00f5ff" }}
        >
          &lt;felix.dev /&gt;
        </span>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="font-mono text-sm transition-colors duration-200"
              style={{
                color: active === link.toLowerCase() ? "#00f5ff" : "#7878a0",
              }}
            >
              {link}
            </button>
          ))}
        </nav>

        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); scrollTo("Contact"); }}
          className="hidden md:inline-flex items-center gap-2 px-4 py-1.5 font-mono text-xs font-semibold rounded transition-all duration-200"
          style={{
            border: "1px solid #00f5ff",
            color: "#00f5ff",
            background: "rgba(0,245,255,0.06)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0,245,255,0.15)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0,245,255,0.06)";
          }}
        >
          Hire Me <ChevronRight size={12} />
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded"
          style={{ color: "#00f5ff" }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* Mobile drawer */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-300"
        style={{
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "all" : "none",
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "rgba(11,11,19,0.96)", backdropFilter: "blur(20px)" }}
          onClick={() => setMobileOpen(false)}
        />
        <nav
          className="absolute top-16 left-0 right-0 flex flex-col gap-0 border-t"
          style={{ borderColor: "rgba(0,245,255,0.1)" }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="w-full text-left px-8 py-4 font-mono text-sm border-b transition-colors duration-150"
              style={{
                color: "#e8e8f0",
                borderColor: "rgba(0,245,255,0.06)",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#00f5ff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#e8e8f0"; }}
            >
              <span style={{ color: "#00f5ff" }}>./</span>{link}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}

function HeroSection() {
  const typed = useTypingCycle(["Full-Stack Developer", "Smart Contract Developer"], 70, 2000);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-16 overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orbs */}
      <div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,245,255,0.07) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%)" }}
      />

      <div className="relative max-w-5xl">
        <div className="flex items-center gap-3 mb-6">
          <GlowDot color="cyan" />
          <span className="font-mono text-xs tracking-[0.2em] uppercase" style={{ color: "#7878a0" }}>
            Available for opportunities
          </span>
        </div>

        <h1
          className="font-mono font-extrabold leading-none mb-4"
          style={{
            fontSize: "clamp(2.5rem, 8vw, 5.5rem)",
            color: "#e8e8f0",
            letterSpacing: "-0.02em",
          }}
        >
          Felix Oyugi
          <br />
          <span style={{ color: "#00f5ff" }}>Okeiga</span>
        </h1>

        <div
          className="font-mono font-semibold mb-8 flex items-center gap-0"
          style={{ fontSize: "clamp(1.1rem, 3vw, 1.75rem)", color: "#a855f7" }}
        >
          {typed}
          <span
            className="inline-block w-0.5 h-[1.1em] ml-0.5 align-middle animate-pulse"
            style={{ background: "#a855f7" }}
          />
        </div>

        <p
          className="font-sans text-base md:text-lg leading-relaxed max-w-2xl mb-10"
          style={{ color: "#7878a0" }}
        >
          A versatile Software Engineering student specializing in full-stack web applications and
          decentralized smart contracts. Bridging robust backend architectures with the future of
          Web3 — building secure, scalable, and user-centric systems from{" "}
          <span style={{ color: "#e8e8f0" }}>Nairobi, Kenya</span>.
        </p>

        <div className="flex flex-wrap gap-4 items-center">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-5 py-2.5 rounded font-mono text-sm font-semibold transition-all duration-200"
            style={{
              background: "rgba(0,245,255,0.1)",
              border: "1px solid rgba(0,245,255,0.3)",
              color: "#00f5ff",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "rgba(0,245,255,0.2)";
              el.style.boxShadow = "0 0 20px rgba(0,245,255,0.2)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "rgba(0,245,255,0.1)";
              el.style.boxShadow = "none";
            }}
          >
            <Github size={16} /> GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-5 py-2.5 rounded font-mono text-sm font-semibold transition-all duration-200"
            style={{
              background: "rgba(168,85,247,0.1)",
              border: "1px solid rgba(168,85,247,0.3)",
              color: "#a855f7",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "rgba(168,85,247,0.2)";
              el.style.boxShadow = "0 0 20px rgba(168,85,247,0.2)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "rgba(168,85,247,0.1)";
              el.style.boxShadow = "none";
            }}
          >
            <Linkedin size={16} /> LinkedIn
          </a>
          <button
            className="flex items-center gap-2.5 px-5 py-2.5 rounded font-mono text-sm font-semibold transition-all duration-200"
            style={{
              background: "#e8e8f0",
              color: "#0b0b13",
              border: "1px solid transparent",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = "#ffffff";
              el.style.boxShadow = "0 0 20px rgba(232,232,240,0.2)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.background = "#e8e8f0";
              el.style.boxShadow = "none";
            }}
          >
            <Download size={16} /> Resume
          </button>
        </div>

        <div className="flex items-center gap-2 mt-10" style={{ color: "#7878a0" }}>
          <MapPin size={13} />
          <span className="font-mono text-xs">Nairobi, Kenya · KU Class of 2027</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 animate-bounce">
        <span className="font-mono text-xs" style={{ color: "#7878a0" }}>scroll</span>
        <div
          className="w-px h-8"
          style={{ background: "linear-gradient(to bottom, rgba(0,245,255,0.5), transparent)" }}
        />
      </div>
    </section>
  );
}

function AboutSection() {
  const { ref, visible } = useInView();

  return (
    <section
      id="about"
      ref={ref}
      className="py-28 px-6 md:px-16 lg:px-24"
      style={{
        transition: "opacity 0.7s ease, transform 0.7s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
      }}
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <SectionLabel>// about me</SectionLabel>
          <h2
            className="font-mono font-bold mb-6"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", color: "#e8e8f0", lineHeight: 1.15 }}
          >
            Building at the
            <br />
            <span style={{ color: "#00f5ff" }}>intersection</span> of
            <br />
            Web2 & Web3
          </h2>
          <p className="font-sans text-base leading-relaxed mb-4" style={{ color: "#7878a0" }}>
            I am a 2nd-year Software Engineering student at{" "}
            <span style={{ color: "#e8e8f0" }}>Kirinyaga University</span> (graduating 2027),
            currently attached to <span style={{ color: "#e8e8f0" }}>Kisii County Government</span>{" "}
            as a developer intern.
          </p>
          <p className="font-sans text-base leading-relaxed" style={{ color: "#7878a0" }}>
            My work bridges traditional, robust backend architectures built in Java and Python with
            the frontier of decentralized smart contract systems in Solidity. I am driven by a deep
            interest in <span style={{ color: "#a855f7" }}>systems security</span>, scalable
            architectures, and applications that put the user first.
          </p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Projects Built", value: "3+", accent: "#00f5ff" },
            { label: "Tech Stacks", value: "10+", accent: "#a855f7" },
            { label: "Graduation", value: "2027", accent: "#00f5ff" },
            { label: "Internships", value: "2", accent: "#a855f7" },
          ].map(({ label, value, accent }) => (
            <div
              key={label}
              className="rounded-lg p-6 flex flex-col gap-1"
              style={{
                background: "#12121e",
                border: `1px solid ${accent}22`,
              }}
            >
              <span
                className="font-mono font-extrabold"
                style={{ fontSize: "2rem", color: accent, lineHeight: 1 }}
              >
                {value}
              </span>
              <span className="font-sans text-xs" style={{ color: "#7878a0" }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const { ref, visible } = useInView();

  return (
    <section
      id="skills"
      ref={ref}
      className="py-28 px-6 md:px-16 lg:px-24"
      style={{
        background: "#0f0f1a",
        transition: "opacity 0.7s ease, transform 0.7s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionLabel>// skills</SectionLabel>
        <h2
          className="font-mono font-bold mb-14"
          style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#e8e8f0" }}
        >
          Technical Arsenal
        </h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {SKILLS.map(({ category, icon, items, accent }) => {
            const color = accent === "cyan" ? "#00f5ff" : "#a855f7";
            return (
              <div
                key={category}
                className="rounded-xl p-6 group transition-all duration-300"
                style={{
                  background: "#12121e",
                  border: `1px solid ${color}18`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.border = `1px solid ${color}40`;
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 30px ${color}10`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.border = `1px solid ${color}18`;
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                }}
              >
                <div className="flex items-center gap-2.5 mb-5">
                  <span style={{ color }}>{icon}</span>
                  <span className="font-mono text-sm font-semibold" style={{ color: "#e8e8f0" }}>
                    {category}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs px-3 py-1.5 rounded-full"
                      style={{
                        background: `${color}12`,
                        color,
                        border: `1px solid ${color}25`,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const { ref, visible } = useInView();

  return (
    <section
      id="projects"
      ref={ref}
      className="py-28 px-6 md:px-16 lg:px-24"
      style={{
        transition: "opacity 0.7s ease, transform 0.7s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionLabel>// projects</SectionLabel>
        <h2
          className="font-mono font-bold mb-14"
          style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#e8e8f0" }}
        >
          Featured Work
        </h2>

        <div className="flex flex-col gap-6">
          {PROJECTS.map((project, i) => {
            const color = project.accent === "cyan" ? "#00f5ff" : "#a855f7";
            return (
              <div
                key={project.title}
                className="group rounded-xl p-8 transition-all duration-300 cursor-pointer"
                style={{
                  background: "#12121e",
                  border: `1px solid ${color}18`,
                  transitionProperty: "border-color, box-shadow, transform",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = `${color}45`;
                  el.style.boxShadow = `0 8px 40px ${color}12`;
                  el.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = `${color}18`;
                  el.style.boxShadow = "none";
                  el.style.transform = "translateY(0)";
                }}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}15`, color }}
                    >
                      {project.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-mono text-xs" style={{ color: "#7878a0" }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-mono text-xs" style={{ color }}>
                          / project
                        </span>
                      </div>
                      <h3
                        className="font-mono font-semibold text-base leading-tight"
                        style={{ color: "#e8e8f0" }}
                      >
                        {project.title}
                      </h3>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="flex-shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: "#7878a0" }}
                  />
                </div>

                <p
                  className="font-sans text-sm leading-relaxed mb-6"
                  style={{ color: "#7878a0", maxWidth: "680px" }}
                >
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 rounded"
                      style={{
                        background: `${color}0e`,
                        color,
                        border: `1px solid ${color}20`,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const KIND_META: Record<
  DiscussionKind,
  { label: string; icon: React.ReactNode; cyanColor: string; purpleColor: string }
> = {
  milestone: { label: "Milestone", icon: <TrendingUp size={12} />, cyanColor: "#00f5ff", purpleColor: "#a855f7" },
  thread:    { label: "Thread",    icon: <Users size={12} />,      cyanColor: "#00f5ff", purpleColor: "#a855f7" },
  answer:    { label: "Answer",    icon: <BookOpen size={12} />,   cyanColor: "#00f5ff", purpleColor: "#a855f7" },
  pr:        { label: "PR",        icon: <GitPullRequest size={12} />, cyanColor: "#00f5ff", purpleColor: "#a855f7" },
  post:      { label: "Post",      icon: <Hash size={12} />,       cyanColor: "#00f5ff", purpleColor: "#a855f7" },
};

function DiscussionCard({ item, index }: { item: Discussion; index: number }) {
  const color = item.accent === "cyan" ? "#00f5ff" : "#a855f7";
  const meta = KIND_META[item.kind];
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="rounded-xl p-6 flex flex-col gap-4 transition-all duration-300 cursor-pointer"
      style={{
        background: "#12121e",
        border: `1px solid ${color}18`,
        transitionProperty: "border-color, box-shadow",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = `${color}40`;
        el.style.boxShadow = `0 6px 32px ${color}0e`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = `${color}18`;
        el.style.boxShadow = "none";
      }}
      onClick={() => setExpanded((v) => !v)}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          {/* Index badge */}
          <span
            className="font-mono text-xs flex-shrink-0 mt-0.5"
            style={{ color: `${color}88` }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0">
            {/* Kind + platform badge */}
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className="inline-flex items-center gap-1.5 font-mono text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: `${color}14`,
                  color,
                  border: `1px solid ${color}28`,
                }}
              >
                {meta.icon}
                {meta.label}
              </span>
              <span className="font-mono text-xs" style={{ color: "#7878a0" }}>
                {item.platform}
              </span>
              <span className="font-mono text-xs" style={{ color: "#7878a0" }}>
                · {item.date}
              </span>
            </div>

            <h3
              className="font-mono text-sm font-semibold leading-snug"
              style={{ color: "#e8e8f0" }}
            >
              {item.title}
            </h3>
          </div>
        </div>

        {/* Expand chevron */}
        <ChevronRight
          size={15}
          className="flex-shrink-0 mt-1 transition-transform duration-200"
          style={{
            color: "#7878a0",
            transform: expanded ? "rotate(90deg)" : "rotate(0deg)",
          }}
        />
      </div>

      {/* Expandable body */}
      <div
        style={{
          maxHeight: expanded ? "300px" : "0px",
          overflow: "hidden",
          transition: "max-height 0.35s ease",
        }}
      >
        <p
          className="font-sans text-sm leading-relaxed pt-1"
          style={{ color: "#7878a0", borderTop: `1px solid ${color}12`, paddingTop: "0.75rem" }}
        >
          {item.body}
        </p>
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs px-2 py-0.5 rounded"
              style={{
                background: `${color}0c`,
                color: `${color}cc`,
                border: `1px solid ${color}1a`,
              }}
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {item.reactions != null && (
            <span className="flex items-center gap-1.5 font-mono text-xs" style={{ color: "#7878a0" }}>
              <ThumbsUp size={11} />
              {item.reactions}
            </span>
          )}
          {item.replies != null && (
            <span className="flex items-center gap-1.5 font-mono text-xs" style={{ color: "#7878a0" }}>
              <MessageSquare size={11} />
              {item.replies}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function DiscussionsSection() {
  const { ref, visible } = useInView();
  const [filter, setFilter] = useState<DiscussionKind | "all">("all");

  const kinds: Array<{ key: DiscussionKind | "all"; label: string }> = [
    { key: "all",       label: "All" },
    { key: "milestone", label: "Milestones" },
    { key: "thread",    label: "Threads" },
    { key: "answer",    label: "Answers" },
    { key: "pr",        label: "Pull Requests" },
    { key: "post",      label: "Posts" },
  ];

  const filtered = filter === "all" ? DISCUSSIONS : DISCUSSIONS.filter((d) => d.kind === filter);

  return (
    <section
      id="discussions"
      ref={ref}
      className="py-28 px-6 md:px-16 lg:px-24"
      style={{
        background: "#0f0f1a",
        transition: "opacity 0.7s ease, transform 0.7s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionLabel>// discussions</SectionLabel>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <h2
            className="font-mono font-bold"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#e8e8f0", lineHeight: 1.2 }}
          >
            Progress &amp;
            <br />
            <span style={{ color: "#00f5ff" }}>Community</span> Log
          </h2>
          <p
            className="font-sans text-sm leading-relaxed max-w-sm"
            style={{ color: "#7878a0" }}
          >
            A living record of threads I have started, answers I have contributed, PRs I have shipped, and
            milestones I have hit — across GitHub, Stack Overflow, Discord, and beyond.
          </p>
        </div>

        {/* Filter pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {kinds.map(({ key, label }) => {
            const active = filter === key;
            return (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className="font-mono text-xs px-3.5 py-1.5 rounded-full transition-all duration-150"
                style={{
                  background: active ? "rgba(0,245,255,0.15)" : "rgba(0,245,255,0.05)",
                  border: active ? "1px solid rgba(0,245,255,0.45)" : "1px solid rgba(0,245,255,0.12)",
                  color: active ? "#00f5ff" : "#7878a0",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Stats bar */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10 p-5 rounded-xl"
          style={{ background: "#12121e", border: "1px solid rgba(0,245,255,0.08)" }}
        >
          {[
            { label: "Discussions",   value: DISCUSSIONS.length,                                      accent: "#00f5ff" },
            { label: "Total Reactions", value: DISCUSSIONS.reduce((s, d) => s + (d.reactions ?? 0), 0), accent: "#a855f7" },
            { label: "Total Replies", value: DISCUSSIONS.reduce((s, d) => s + (d.replies ?? 0), 0),  accent: "#00f5ff" },
            { label: "Platforms",     value: [...new Set(DISCUSSIONS.map((d) => d.platform))].length,  accent: "#a855f7" },
          ].map(({ label, value, accent }) => (
            <div key={label} className="flex flex-col gap-0.5">
              <span className="font-mono font-bold text-xl" style={{ color: accent }}>
                {value}
              </span>
              <span className="font-mono text-xs" style={{ color: "#7878a0" }}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-4">
          {filtered.map((item, i) => (
            <DiscussionCard key={item.title} item={item} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div
            className="text-center py-16 font-mono text-sm"
            style={{ color: "#7878a0" }}
          >
            No entries in this category yet.
          </div>
        )}
      </div>
    </section>
  );
}

function ExperienceSection() {
  const { ref, visible } = useInView();

  return (
    <section
      id="experience"
      ref={ref}
      className="py-28 px-6 md:px-16 lg:px-24"
      style={{
        background: "#0f0f1a",
        transition: "opacity 0.7s ease, transform 0.7s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionLabel>// experience</SectionLabel>
        <h2
          className="font-mono font-bold mb-14"
          style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#e8e8f0" }}
        >
          Work History
        </h2>

        <div className="relative flex flex-col gap-0">
          {/* Timeline line */}
          <div
            className="absolute left-5 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "linear-gradient(to bottom, #00f5ff33, #a855f733, transparent)" }}
          />

          {EXPERIENCE.map(({ role, company, period, bullets, accent }) => {
            const color = accent === "cyan" ? "#00f5ff" : "#a855f7";
            return (
              <div key={company} className="md:pl-16 pb-14 relative">
                {/* Timeline dot */}
                <div
                  className="absolute left-3.5 top-1.5 w-3 h-3 rounded-full hidden md:block"
                  style={{
                    background: color,
                    boxShadow: `0 0 10px ${color}`,
                    transform: "translateX(-50%)",
                    left: "20px",
                  }}
                />

                <div
                  className="rounded-xl p-6 transition-all duration-300"
                  style={{
                    background: "#12121e",
                    border: `1px solid ${color}18`,
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderColor = `${color}40`;
                    el.style.boxShadow = `0 0 30px ${color}0d`;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderColor = `${color}18`;
                    el.style.boxShadow = "none";
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase size={14} style={{ color }} />
                        <span className="font-mono font-semibold text-base" style={{ color: "#e8e8f0" }}>
                          {role}
                        </span>
                      </div>
                      <span className="font-mono text-sm font-semibold" style={{ color }}>
                        {company}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5" style={{ color: "#7878a0" }}>
                      <Calendar size={12} />
                      <span className="font-mono text-xs">{period}</span>
                    </div>
                  </div>

                  <ul className="flex flex-col gap-2">
                    {bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <ChevronRight size={13} className="mt-0.5 flex-shrink-0" style={{ color }} />
                        <span className="font-sans text-sm leading-relaxed" style={{ color: "#7878a0" }}>
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { ref, visible } = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: "", email: "", message: "" });
  };

  const inputStyle = {
    background: "#16162a",
    border: "1px solid rgba(0,245,255,0.12)",
    color: "#e8e8f0",
    borderRadius: "0.5rem",
    fontFamily: "inherit",
    fontSize: "0.875rem",
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    width: "100%",
    padding: "0.75rem 1rem",
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "rgba(0,245,255,0.5)";
    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,245,255,0.07)";
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "rgba(0,245,255,0.12)";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-28 px-6 md:px-16 lg:px-24"
      style={{
        transition: "opacity 0.7s ease, transform 0.7s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
      }}
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Left */}
        <div>
          <SectionLabel>// contact</SectionLabel>
          <h2
            className="font-mono font-bold mb-5"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#e8e8f0", lineHeight: 1.2 }}
          >
            Let&apos;s Build
            <br />
            <span style={{ color: "#00f5ff" }}>Something</span> Together
          </h2>
          <p className="font-sans text-sm leading-relaxed mb-8" style={{ color: "#7878a0" }}>
            Whether you have a project idea, an internship opportunity, or just want to connect —
            I am always open to a conversation. Drop a message and I will get back to you.
          </p>

          <div className="flex flex-col gap-4">
            <a
              href="mailto:felix@example.com"
              className="flex items-center gap-3 font-mono text-sm transition-colors duration-200"
              style={{ color: "#7878a0" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#00f5ff"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#7878a0"; }}
            >
              <Mail size={15} style={{ color: "#00f5ff" }} />
              felix@example.com
            </a>
            <div className="flex items-center gap-3 font-mono text-sm" style={{ color: "#7878a0" }}>
              <MapPin size={15} style={{ color: "#a855f7" }} />
              Nairobi, Kenya
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{
                background: "rgba(0,245,255,0.08)",
                border: "1px solid rgba(0,245,255,0.2)",
                color: "#00f5ff",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0,245,255,0.18)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0,245,255,0.08)"; }}
            >
              <Github size={16} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{
                background: "rgba(168,85,247,0.08)",
                border: "1px solid rgba(168,85,247,0.2)",
                color: "#a855f7",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(168,85,247,0.18)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(168,85,247,0.08)"; }}
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>

        {/* Right: Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs mb-2" style={{ color: "#7878a0" }}>
                Name
              </label>
              <input
                type="text"
                required
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={inputStyle}
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
            </div>
            <div>
              <label className="block font-mono text-xs mb-2" style={{ color: "#7878a0" }}>
                Email
              </label>
              <input
                type="email"
                required
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={inputStyle}
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs mb-2" style={{ color: "#7878a0" }}>
              Message
            </label>
            <textarea
              required
              rows={5}
              placeholder="Tell me about your project or opportunity..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              style={{ ...inputStyle, resize: "vertical" }}
              onFocus={handleFocus as unknown as React.FocusEventHandler<HTMLTextAreaElement>}
              onBlur={handleBlur as unknown as React.FocusEventHandler<HTMLTextAreaElement>}
            />
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2.5 py-3 rounded font-mono text-sm font-semibold transition-all duration-200"
            style={{
              background: sent
                ? "rgba(6,214,160,0.15)"
                : "linear-gradient(135deg, rgba(0,245,255,0.2), rgba(168,85,247,0.2))",
              border: sent ? "1px solid #06d6a0" : "1px solid rgba(0,245,255,0.35)",
              color: sent ? "#06d6a0" : "#00f5ff",
            }}
            onMouseEnter={(e) => {
              if (!sent) {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 30px rgba(0,245,255,0.2)";
              }
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
          >
            {sent ? (
              <>Message sent! I will be in touch.</>
            ) : (
              <>
                <Send size={14} /> Send Message
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      className="py-8 px-6 md:px-16 lg:px-24 flex flex-col sm:flex-row items-center justify-between gap-3"
      style={{
        borderTop: "1px solid rgba(0,245,255,0.08)",
        background: "#0b0b13",
      }}
    >
      <span className="font-mono text-xs" style={{ color: "#7878a0" }}>
        © 2025 Felix Oyugi Okeiga. All rights reserved.
      </span>
      <span className="font-mono text-xs" style={{ color: "#7878a0" }}>
        Built with <span style={{ color: "#00f5ff" }}>React</span> ·{" "}
        <span style={{ color: "#a855f7" }}>Tailwind CSS</span> · Web3 Vibes
      </span>
    </footer>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = ["hero", "about", "skills", "projects", "discussions", "experience", "contact"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  return (
    <div
      className="min-h-screen font-sans"
      style={{
        background: "#0b0b13",
        color: "#e8e8f0",
        fontFamily: "'Inter', sans-serif",
        overflowX: "hidden",
      }}
    >
      <style>{`
        * { scrollbar-width: none; -ms-overflow-style: none; }
        *::-webkit-scrollbar { display: none; }
        ::selection { background: rgba(0,245,255,0.2); color: #00f5ff; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      <NavBar
        active={activeSection}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <DiscussionsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
