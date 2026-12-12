import Image from "next/image";
import Navbar from "@/components/Navbar";
import SkyCanvas from "@/components/SkyCanvas";
import Effects from "@/components/Effects";
import HeroScene from "@/components/HeroScene";
import AboutOrbit from "@/components/three/AboutOrbit";
import ProcessWave from "@/components/three/ProcessWave";
import WarpTunnel from "@/components/three/WarpTunnel";
import ServiceStrip from "@/components/ServiceStrip";
import ContactForm from "@/components/ContactForm";
import ProductSpotlight from "@/components/ProductSpotlight";
import {
  Arrow, Chat, Check, Clock, Eye, GitHub, Instagram, Layers, LinkedIn, Mail,
  Mobile, Monitor, MonitorBar, Phone, Pin, Search, Server, Spark, Up, Users, Wrench,
} from "@/components/icons";
import BrandLogo from "@/components/BrandLogo";
import { site } from "@/lib/site";
import { products } from "@/lib/products";

const story = [
  { img: "/images/story-idea.webp", alt: "A glowing filament light bulb", tag: "01", h: "Understand", p: "We learn your business and the problem you need solved." },
  { img: "/images/story-build.webp", alt: "A laptop keyboard lit in blue and teal light", tag: "02", h: "Design", p: "You review the design before we build." },
  { img: "/images/story-launch.webp", alt: "A busy city at night with glowing highways", tag: "03", h: "Build", p: "A tested product, built around your requirements." },
  { img: "/images/story-grow.webp", alt: "Light trails on a highway leading to a city skyline", tag: "04", h: "Launch & Grow", p: "We go live with you and keep improving." },
];

const steps = [
  ["Discovery", "Your goals, users, workflow, and requirements."],
  ["Strategy", "Scope, priorities, and milestones."],
  ["Design", "Review the experience before we build."],
  ["Development", "We build, test, share progress, and refine."],
  ["Launch & Support", "We deploy, help you get started, and support you after."],
];

const industries = [
  { img: "/images/industry-clinic.webp", name: "Healthcare", note: "Patient management software for everyday clinic workflows.", alt: "A bright, modern dental clinic" },
  { img: "/images/industry-retail.webp", name: "Customer-facing businesses", note: "Professional websites that help customers find you and get in touch.", alt: "Clothing displayed in a boutique store" },
  { img: "/images/industry-construction.webp", name: "Growing teams", note: "Replace disconnected processes with software that gives you clear visibility.", alt: "Workers in hard hats on a construction site" },
];

function Service({
  wide, vis, visStyle, icon, pitch, title, desc, stack, cta, id,
}: {
  wide?: boolean; vis: React.ReactNode; visStyle?: React.CSSProperties; icon: React.ReactNode;
  pitch: string; title: string; desc: string; stack: string[]; cta: string; id: string;
}) {
  return (
    <a className={`glass svc rv${wide ? " wide" : ""}`} href="#contact" data-track={`service_${id}`}>
      <div className="vis" style={visStyle} aria-hidden="true">{vis}</div>
      <div className="svc-top"><span className="ico">{icon}</span><h3>{title}</h3></div>
      <p className="desc">{desc}</p>
      <p className="pain">{pitch}</p>
      <div className="stack">{stack.map((s) => <span key={s}>{s}</span>)}</div>
      <span className="talk">{cta} <Arrow /></span>
    </a>
  );
}

const pillRow: React.CSSProperties = { justifyContent: "space-between", padding: "6px 8px", fontSize: 9 };

// Cached at build time; the footer year updates on the next deploy.
export default function Home() {
  // Static export: the year is fixed at build time, so rebuild yearly to refresh the footer.
  const year = new Date().getFullYear();
  return (
    <>
      <SkyCanvas />
      <Effects />
      <Navbar />

      <main>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <span className="kick"><span className="dot" />Web &amp; Software Studio · Chennai</span>
              <h1 className="h1" id="hero-title">
                Better <span className="accent">digital experiences</span>. Less{" "}
                <span className="accent">complexity</span>.
              </h1>
              <p className="lead">
                Websites, web apps, and business software, designed, built, and supported by one team.
              </p>
              <p className="lead" style={{ marginTop: 14, color: "var(--fg)", fontWeight: 600 }}>
                Our clinic management software is ready to deploy. See it live.
              </p>
              <div className="cta-row">
                <a className="btn btn-p mag" href="#contact" data-track="hero_book_demo">Book a Clinic Software Demo <Arrow /></a>
                <a className="btn btn-g" href="#contact" data-track="hero_discuss_project">Discuss Your Project</a>
              </div>
              <ul className="trust">
                <li><Check size={14} />See it before you decide</li>
                <li><Check size={14} />One team, design to deployment</li>
                <li><Check size={14} />Support after launch</li>
              </ul>
            </div>

            <div className="hero-panel">
              <HeroScene />
              <a className="panel-title" href="#process">
                <b>Astrale workflow</b>
                <span>See how we work <Arrow size={13} /></span>
              </a>
              <div className="panel-chip pc-top" aria-hidden="true">
                <span className="live-dot" />Live staging link
                <small>Updated every week</small>
              </div>

              <div className="phone" aria-hidden="true">
                <div className="phone-screen">
                  <div className="notch" />
                  <div className="ph-head"><span>☰</span><b>Project dashboard</b><span>⌕</span></div>
                  <div className="ph-tabs"><span className="on">Today</span><span>Week</span><span>Month</span></div>
                  <div className="ph-card">
                    <div className="ph-card-head"><b>Activity</b><small>This sprint</small></div>
                    <div className="ph-bars">
                      {[38, 54, 46, 88, 62, 70, 50].map((h, i) => (
                        <i key={i} className={i === 3 ? "hi" : undefined} style={{ height: `${h}%` }}>
                          {i === 3 && <em>v2.1 live</em>}
                        </i>
                      ))}
                    </div>
                    <div className="ph-days">{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i}>{d}</span>)}</div>
                  </div>
                  <div className="ph-note"><span className="ico"><Clock size={13} /></span>2 tasks due today<span className="chev">›</span></div>
                </div>
              </div>

              <div className="float-card task" aria-hidden="true">
                <div className="task-tabs"><span className="on">In progress</span><span>Review</span><span>Done</span></div>
                <b>Clinic booking website</b>
                <small>Online appointments, WhatsApp reminders and an admin panel.</small>
                <div className="task-foot"><span className="pill-warm">Sprint 3</span><span className="bar"><i style={{ width: "81%" }} /></span><span>81%</span></div>
              </div>
              <div className="panel-chip pc-bottom" aria-hidden="true">
                <span className="stack-ico"><Monitor size={13} /><Mobile size={13} /><Server size={13} /></span>
                Web · Mobile · Cloud
              </div>
            </div>
          </div>
        </section>

        <ServiceStrip />

        <section className="sec" id="journey" style={{ paddingBottom: 20 }} aria-labelledby="journey-title">
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <p className="eyebrow mono">From idea to impact</p>
                <h2 className="h2" id="journey-title">From business challenge to <span className="grad">working solution.</span></h2>
              </div>
              <p className="sub">Good software solves real problems and makes work easier.</p>
            </div>
            <div className="story">
              {story.map((s) => (
                <a key={s.tag} className="shot rv" href="#contact">
                  <Image src={s.img} alt={s.alt} width={600} height={780} sizes="(max-width:520px) 100vw, (max-width:980px) 50vw, 25vw" />
                  <div className="cap">
                    <span className="tagn">{s.tag}</span>
                    <h3>{s.h}</h3>
                    <p>{s.p}</p>
                  </div>
                  <span className="line" aria-hidden="true"><i /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="sec" id="services" aria-labelledby="services-title">
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <p className="eyebrow mono">Our services</p>
                <h2 className="h2" id="services-title">What would you like to make <span className="grad">easier</span>?</h2>
              </div>
              <p className="sub">Practical solutions, from a first website to custom software.</p>
            </div>
            <div className="services">
              <Service
                wide
                icon={<Users size={20} />}
                pitch="Less admin. More time for patients."
                title="Clinic Management Software"
                desc="Records, appointments, billing, and follow-ups in one place."
                stack={["Available now"]}
                cta="Book a Clinic Software Demo"
                id="clinic"
                vis={
                  <div className="mini row" style={{ gap: 14, alignItems: "stretch" }}>
                    <div className="pill" style={{ flex: 1.2, minWidth: 0, padding: 12, display: "flex", flexDirection: "column", gap: 7 }}>
                      <b style={{ fontFamily: "var(--display)", fontSize: 13 }}>Today’s appointments</b>
                      {[
                        ["Priya S. · 10:00", "Checked in"],
                        ["Arjun K. · 10:30", "Waiting"],
                        ["Meena R. · 11:00", "Booked"],
                      ].map(([n, st], k) => (
                        <div key={n} className="row" style={k === 0
                          ? { ...pillRow, borderRadius: 8, background: "linear-gradient(135deg,#378EF7,#6CC8FF)", color: "#0B1220", fontWeight: 700 }
                          : { ...pillRow, borderRadius: 8, border: "1px solid var(--line)" }}>
                          <span>{n}</span><span style={k === 0 ? undefined : { color: "var(--muted)" }}>{st}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ width: "38%", display: "flex", flexDirection: "column", gap: 8 }}>
                      <div className="pill"><span style={{ color: "var(--muted)" }}>Patients today</span><div style={{ fontFamily: "var(--display)", fontSize: 26, fontWeight: 600, color: "var(--good)" }}>24</div></div>
                      {["Invoice paid · UPI", "Follow-up reminder sent"].map((t) => (
                        <div key={t} className="pill row"><span style={{ color: "var(--good)" }}>✓</span>{t}</div>
                      ))}
                    </div>
                  </div>
                }
              />
              <Service
                icon={<MonitorBar size={20} />}
                pitch="Turn your online presence into a business asset."
                title="Websites & Web Applications"
                desc="Fast, responsive, and built around your customers and goals."
                stack={["React", "Next.js", "Node.js"]}
                cta="Discuss Your Website"
                id="websites"
                vis={
                  <div className="mini row" style={{ gap: 14, alignItems: "stretch" }}>
                    <div className="serp" style={{ flex: 1, minWidth: 0 }}>
                      <div className="row" style={{ color: "var(--muted)" }}><Search />interior designer chennai</div>
                      <div className="win"><b style={{ color: "var(--cyan)" }}>Your brand · Interiors</b><br /><span style={{ color: "var(--muted)" }}>yourbrand.in · Top result</span></div>
                      <div><b>Another studio</b><br /><span style={{ color: "var(--dim)" }}>otherstudio.com</span></div>
                      <div><b>Design hub</b><br /><span style={{ color: "var(--dim)" }}>designhub.in</span></div>
                    </div>
                    <div style={{ width: "38%", display: "flex", flexDirection: "column", gap: 8 }}>
                      <div className="pill"><span style={{ color: "var(--muted)" }}>Page speed</span><div style={{ fontFamily: "var(--display)", fontSize: 26, fontWeight: 600, color: "var(--good)" }}>98</div></div>
                      <div className="pill" style={{ flex: 1, position: "relative" }}>
                        <svg viewBox="0 0 100 50" preserveAspectRatio="none" style={{ position: "absolute", inset: 10, width: "calc(100% - 20px)", height: "calc(100% - 20px)" }}>
                          <path className="draw" d="M0 45 C 20 40, 30 22, 50 28 S 80 8, 100 4" stroke="#6CC8FF" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" />
                        </svg>
                      </div>
                    </div>
                  </div>
                }
              />
              <Service
                icon={<Layers size={20} />}
                pitch="Off-the-shelf tools don’t fit? We build around your workflow."
                title="Custom Business Software"
                desc="Software that helps your team manage information and daily operations."
                stack={["Next.js", "Node.js", "PostgreSQL"]}
                cta="Explore a Custom Solution"
                id="custom_software"
                vis={
                  <div className="mini" style={{ display: "flex", flexDirection: "column", gap: 8, justifyContent: "center" }}>
                    {([
                      [<Layers key="l" size={15} stroke="#8794AB" />, "Orders & approvals", "12 open"],
                      [<Users key="u" size={15} stroke="#8794AB" />, "Team tasks", "8 due today"],
                      [<Server key="s" size={15} stroke="#8794AB" />, "Inventory sync", "Up to date"],
                    ] as const).map(([ic, n, m]) => (
                      <div key={n} className="srv">{ic}{n}<span style={{ color: "var(--dim)" }}>{m}</span><span className="lt"><i /><i /><i /><i /></span></div>
                    ))}
                  </div>
                }
              />
              <Service
                wide
                icon={<Spark size={20} />}
                pitch="Let technology handle the repetitive work."
                title="Automation & Integrations"
                desc="Connect your tools and automate the tasks that eat your team’s time."
                stack={["Python", "AI model APIs"]}
                cta="Discuss Automation"
                id="automation"
                vis={
                  <div className="mini row" style={{ gap: 16, alignItems: "stretch" }}>
                    <div className="pill" style={{ flex: 1.2, minWidth: 0, padding: 12 }}>
                      <div className="bub me m1">What are your clinic timings?</div>
                      <div className="bub ai m2 typing"><b /><b /><b /></div>
                      <div className="bub ai m3" style={{ marginTop: 6 }}>Mon to Sat, 9 AM to 7 PM. Shall I book a slot for you?</div>
                    </div>
                    <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 7, justifyContent: "center" }}>
                      {["Invoice emails", "New lead → WhatsApp", "Daily sales report"].map((t) => (
                        <div key={t} className="srv">{t}<span style={{ marginLeft: "auto", color: "var(--cyan)" }} className="mono">Auto</span></div>
                      ))}
                    </div>
                  </div>
                }
              />
            </div>
          </div>
        </section>

        {products.map((p, i) => (
          <ProductSpotlight key={p.id} product={p} reverse={i % 2 === 1} />
        ))}

        <section className="sec" id="about" aria-labelledby="about-title">
          <div className="wrap about">
            <div className="about-media rv">
              <figure className="about-photo">
                <Image src="/images/about-team.webp" alt="Designers and developers working together around a table" width={1200} height={900} sizes="(max-width:900px) 100vw, 45vw" />
                <figcaption><span className="live-dot" />Design and development under one roof</figcaption>
              </figure>
              <div className="about-visual about-orb" aria-hidden="true">
                <AboutOrbit />
              </div>
            </div>
            <div className="rv">
              <p className="eyebrow mono">About Astrale</p>
              <h2 className="h2" id="about-title" style={{ fontSize: "clamp(32px,3.8vw,50px)" }}>
                Work directly with the people who <span className="grad">build your product.</span>
              </h2>
              <p style={{ marginTop: 20, color: "var(--muted)", fontSize: 17, maxWidth: 560 }}>
                Astrale is a web and IT studio in Chennai. Design and development under one roof means clearer
                communication and fewer handoffs.
              </p>
              <div className="vals">
                <div className="glass val tilt"><span className="ico"><Eye /></span><h3>See it before it’s built.</h3><p>Review the design before development begins.</p></div>
                <div className="glass val tilt"><span className="ico"><Users /></span><h3>One team, start to finish.</h3><p>No handoffs. Talk directly to the people building your product.</p></div>
                <div className="glass val tilt"><span className="ico"><Chat /></span><h3>Always in the loop.</h3><p>Regular progress updates and review points.</p></div>
                <div className="glass val tilt"><span className="ico"><Wrench /></span><h3>Support after launch.</h3><p>Deployment and ongoing improvements as your business grows.</p></div>
              </div>
            </div>
          </div>
          <div className="wrap industries">
            <div className="ind-head rv">
              <div>
                <p className="eyebrow mono">Software with a purpose</p>
                <h3>Built around real business needs.</h3>
              </div>
              <p style={{ maxWidth: 520 }}>
                We understand your process first, then recommend the solution.{" "}
                <a href="#contact" style={{ color: "var(--fg)", textDecoration: "underline", textUnderlineOffset: 4, whiteSpace: "nowrap" }}>Tell us what you need →</a>
              </p>
            </div>
            <ul className="ind-grid three">
              {industries.map((it) => (
                <li key={it.name} className="ind rv">
                  <Image src={it.img} alt={it.alt} width={640} height={480} sizes="(max-width:560px) 50vw, (max-width:1100px) 33vw, 16vw" />
                  <div className="ind-cap"><b>{it.name}</b><small>{it.note}</small></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="horizon darkband" aria-label="Where we work">
          <div className="img" aria-hidden="true" />
          <div className="shade" aria-hidden="true" />
          <div className="wrap">
            <p className="mono" style={{ color: "var(--cyan)" }}>Built in Chennai · Working with businesses everywhere</p>
            <h2>Personal collaboration. <span className="grad">Practical software.</span></h2>
            <p style={{ maxWidth: 680, margin: "22px auto 0", color: "var(--muted)", fontSize: 17 }}>
              Based in Chennai. Working wherever you are.
            </p>
            <div className="facts">
              <span><Chat size={15} />Direct communication</span>
              <span><Check size={15} />Clear milestones</span>
              <span><Eye size={15} />Design reviews before development</span>
              <span><Wrench size={15} />Support after deployment</span>
            </div>
            <div className="row" style={{ justifyContent: "center", marginTop: 28 }}>
              <a className="btn btn-p mag" href="#contact" data-track="horizon_start_conversation">Start a Conversation <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="sec process-sec" id="process" aria-labelledby="process-title">
          <ProcessWave />
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <p className="eyebrow mono">Our process</p>
                <h2 className="h2" id="process-title">A clear path from first call <span className="grad">to launch.</span></h2>
              </div>
              <p className="sub">No black boxes. Just a process you can follow.</p>
            </div>
            <div className="steps" id="steps">
              <div className="rail" aria-hidden="true"><i id="railfill" /></div>
              {steps.map(([h, p], i) => (
                <div key={h} className="step">
                  <div className="num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</div>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
            <div className="row rv" style={{ justifyContent: "center", marginTop: 44 }}>
              <a className="btn btn-p mag" href="#contact" data-track="process_plan_project">Let’s Plan Your Project <Arrow /></a>
            </div>
          </div>
        </section>

        <div className="wrap">
          <section className="cta darkband" aria-labelledby="cta-title">
            <WarpTunnel />
            <div className="cta-in">
              <p className="mono" style={{ color: "var(--cyan)" }}>Have a project in mind?</p>
              <h2 id="cta-title">Let’s turn your idea into <span className="grad">a solution that works.</span></h2>
              <div className="row">
                <a className="btn btn-p mag" href="#contact" data-track="cta_band_discuss_project">Discuss Your Project <Arrow /></a>
                <a className="btn btn-g" href="#contact" data-track="cta_band_book_demo">Book a Demo</a>
              </div>
            </div>
          </section>
        </div>

        <section id="contact" aria-labelledby="contact-title">
          <div className="wrap contact">
            <div className="rv">
              <p className="eyebrow mono">Let’s talk</p>
              <h2 className="h2" id="contact-title" style={{ fontSize: "clamp(34px,4vw,54px)" }}>
                Let’s find the right solution <span className="grad">for your business.</span>
              </h2>
              <p style={{ marginTop: 18, color: "var(--muted)", fontSize: 17, maxWidth: 440 }}>
                Need clinic software, a new website, or custom software? Tell us your goal and we’ll suggest the next step.
              </p>
              <address className="info" style={{ fontStyle: "normal" }}>
                <div><span className="ico"><Pin /></span><span><small>Office</small><b>{site.city}</b></span></div>
                <a href={`mailto:${site.email}`}><div><span className="ico"><Mail /></span><span><small>Email</small><b>{site.email}</b></span></div></a>
                <a href={`tel:${site.phone}`}><div><span className="ico"><Phone /></span><span><small>Phone</small><b>{site.phoneDisplay}</b></span></div></a>
                <div><span className="ico"><Clock /></span><span><small>Working hours</small><b>{site.hours}</b></span></div>
              </address>
              <figure className="contact-photo">
                <Image src="/images/chennai.webp" alt="A temple gopuram in Chennai under an evening sky" width={1000} height={750} sizes="(max-width:900px) 100vw, 40vw" />
                <figcaption><b>Based in Chennai</b><span>Meet us in person, or over a call wherever you are.</span></figcaption>
              </figure>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="fgrid">
            <div className="fbrand">
              <a className="logo" href="#top" aria-label="Astrale home"><BrandLogo height={64} /></a>
              <p>Practical digital experiences and business software, built around real needs.</p>
              <div className="socials">
                <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Astrale on Instagram"><Instagram /></a>
                <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Astrale on LinkedIn"><LinkedIn /></a>
                <a href={site.socials.github} target="_blank" rel="noopener noreferrer" aria-label="Astrale on GitHub"><GitHub /></a>
              </div>
            </div>
            <nav className="fcol" aria-label="Services">
              <h4>Services</h4>
              {["Websites & Web Applications", "Custom Business Software", "Automation & Integrations"].map((s) => (
                <a key={s} href="#services">{s}</a>
              ))}
              <a href="#clinic">Clinic Management Software</a>
            </nav>
            <nav className="fcol" aria-label="Company">
              <h4>Company</h4>
              <a href="/about">About Astrale</a><a href="#process">Our Process</a><a href="/contact">Contact</a>
              <a href="/privacy">Privacy Policy</a><a href="/terms">Terms &amp; Conditions</a>
            </nav>
            <div className="fcol fcontact">
              <h4>Get in touch</h4>
              <div><Pin /><span>{site.city}</span></div>
              <div><Mail /><a href={`mailto:${site.email}`} style={{ padding: 0 }}><b>{site.email}</b></a></div>
              <div><Phone /><a href={`tel:${site.phone}`} style={{ padding: 0 }}><b>{site.phoneDisplay}</b></a></div>
              <a href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 10, color: "var(--fg)", fontWeight: 600 }}>
                Have a project in mind? Let’s talk <Arrow size={14} />
              </a>
            </div>
          </div>
          <div className="fbot">
            <span>© {year} Astrale. All rights reserved.</span>
            <a href="#top">Back to top <Up /></a>
          </div>
        </div>
        <div className="fmark" aria-hidden="true">ASTRALE</div>
      </footer>
    </>
  );
}
