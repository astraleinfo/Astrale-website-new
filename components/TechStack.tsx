import {
  siDocker, siFigma, siFirebase, siFlutter, siKubernetes, siMongodb, siNextdotjs,
  siNodedotjs, siPostgresql, siPython, siReact, siVuedotjs, type SimpleIcon,
} from "simple-icons";

type Tool = { name: string; icon?: SimpleIcon };

// AWS isn't in Simple Icons (trademark), so it falls back to a plain cloud glyph.
const groups: { title: string; use: string; tools: Tool[] }[] = [
  { title: "Frontend", use: "Fast, SEO-friendly interfaces that work on every screen.", tools: [
    { name: "React", icon: siReact }, { name: "Next.js", icon: siNextdotjs }, { name: "Vue.js", icon: siVuedotjs },
  ] },
  { title: "Backend & AI", use: "Secure APIs, business logic and AI automation.", tools: [
    { name: "Node.js", icon: siNodedotjs }, { name: "Python", icon: siPython },
  ] },
  { title: "Data", use: "Reliable storage, real-time sync and backups.", tools: [
    { name: "PostgreSQL", icon: siPostgresql }, { name: "MongoDB", icon: siMongodb }, { name: "Firebase", icon: siFirebase },
  ] },
  { title: "Cloud & DevOps", use: "Hosting, automated releases and room to scale.", tools: [
    { name: "AWS" }, { name: "Docker", icon: siDocker }, { name: "Kubernetes", icon: siKubernetes },
  ] },
  { title: "Mobile", use: "iOS and Android apps from a single codebase.", tools: [
    { name: "Flutter", icon: siFlutter }, { name: "React Native", icon: siReact },
  ] },
  { title: "Design", use: "Wireframes, prototypes and design systems.", tools: [
    { name: "Figma", icon: siFigma },
  ] },
];

const Logo = ({ icon }: { icon?: SimpleIcon }) => (
  <span className="stk-logo" aria-hidden="true">
    {icon ? (
      <svg viewBox="0 0 24 24" width="22" height="22" fill={`#${icon.hex}`}><path d={icon.path} /></svg>
    ) : (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H7a5 5 0 1 1 .9-9.92A6 6 0 0 1 19.5 11a4 4 0 0 1-2 8Z" />
      </svg>
    )}
  </span>
);

/** Technologies grouped by what they do for the client, with real logos. */
export default function TechStack() {
  return (
    <ul className="stk">
      {groups.map((g, i) => (
        <li key={g.title} className="glass stk-card rv">
          <div className="stk-head">
            <span className="stk-num mono">{String(i + 1).padStart(2, "0")}</span>
            <h3>{g.title}</h3>
          </div>
          <p>{g.use}</p>
          <ul className="stk-tools">
            {g.tools.map((t) => (
              <li key={t.name}><Logo icon={t.icon} />{t.name}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
