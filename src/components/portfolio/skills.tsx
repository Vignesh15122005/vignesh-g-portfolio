import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FaAws, FaJava } from "react-icons/fa6";
import { SiCss, SiGit, SiGithub, SiGithubactions, SiGooglegemini, SiHtml5, SiIntellijidea, SiJavascript, SiLangchain, SiMysql, SiPostman, SiPython, SiSpring, SiSpringboot } from "react-icons/si";
import { TbSql } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

type Skill = { name: string; icon: IconType; color: string };
export const skillGroups: { label: string; items: Skill[] }[] = [
  { label: "Languages", items: [{ name: "Java", icon: FaJava, color: "#E76F00" }, { name: "Python", icon: SiPython, color: "#3776AB" }, { name: "SQL", icon: TbSql, color: "#336791" }, { name: "JavaScript", icon: SiJavascript, color: "#C9A800" }, { name: "HTML", icon: SiHtml5, color: "#E34F26" }, { name: "CSS", icon: SiCss, color: "#663399" }] },
  { label: "Frameworks", items: [{ name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" }, { name: "Spring Data JPA", icon: SiSpring, color: "#6DB33F" }, { name: "LangChain", icon: SiLangchain, color: "#1C3C3C" }] },
  { label: "Tools", items: [{ name: "Git", icon: SiGit, color: "#F05032" }, { name: "GitHub", icon: SiGithub, color: "currentColor" }, { name: "GitHub Actions", icon: SiGithubactions, color: "#2088FF" }, { name: "MySQL", icon: SiMysql, color: "#4479A1" }, { name: "Postman", icon: SiPostman, color: "#FF6C37" }, { name: "IntelliJ IDEA", icon: SiIntellijidea, color: "#FE315D" }, { name: "VS Code", icon: VscVscode, color: "#007ACC" }] },
  { label: "Cloud and AI", items: [{ name: "AWS", icon: FaAws, color: "#FF9900" }, { name: "Gemini", icon: SiGooglegemini, color: "#8E75B2" }] },
];

export function SkillsGrid() {
  return <div className="skill-groups">{skillGroups.map(group => <div key={group.label} className="skill-group">
    <h3 className="mono muted skill-label">{group.label}</h3>
    <ul className="skill-tiles">{group.items.map(({ name, icon: Icon, color }) => <li key={name} className="skill-tile" style={{ "--brand": color } as CSSProperties}><Icon aria-hidden="true" className="skill-icon" /><span>{name}</span></li>)}</ul>
  </div>)}</div>;
}
