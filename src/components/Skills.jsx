import { Braces } from "lucide-react";
import { SiDjango, SiPython, SiJavascript, SiHtml5, SiReact, SiTailwindcss, SiFlask, SiMysql, SiSqlite, SiGit, SiGithub, SiPostman } from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import Reveal from "./Reveal";

const python = ["Python", SiPython, "#70b6f3"];
const categories = [
  ["Programming", [python, ["JavaScript", SiJavascript, "#f7df1e"]]],
  ["Frontend", [["HTML5", SiHtml5, "#ff795d"], ["CSS3", FaCss3Alt, "#7cafff"], ["React", SiReact, "#61dafb"], ["Tailwind CSS", SiTailwindcss, "#38bdf8"]]],
  ["Backend", [python, ["Flask", SiFlask], ["Django", SiDjango, "#63d5a5"], ["REST APIs", Braces, "#55d6d0"]]],
  ["Database", [["MySQL", SiMysql, "#72bee3"], ["SQLite", SiSqlite, "#69c9ec"]]],
  ["Tools", [["Git", SiGit, "#ff785f"], ["GitHub", SiGithub], ["VS Code", VscVscode, "#62b7ff"], ["Postman", SiPostman, "#ff865d"]]],
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Reveal><h2>Skills and Tools</h2></Reveal>
        <div className="skill-groups">
          {categories.map(([category, skills]) => (
            <div className="skill-group" key={category}>
              <Reveal><h3>{category}</h3></Reveal>
              <ul className="skills-grid">
                {skills.map(([label, Icon, color], index) => (
                  <Reveal as="li" key={label} delay={index * 0.055} distance={17}>
                    <div className="skill-tile">
                      <Icon size={24} color={color} aria-hidden="true" />
                      <span>{label}</span>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
