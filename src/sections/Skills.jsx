import { useState } from 'react';
import WindowPanel from "../components/WindowPanel";
import Typewriter from "../components/Typewriter";
import { skillSnippets } from "./skillsSnippets";
import greenPixelHearts from '../assets/green_pixel_hearts.png'
import './Skills.css';

const skills = [
    {
        name: "Java",
        badge: "https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white"
    },
    {
        name: "Python",
        badge: "https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white"
    },
    {
        name: "C",
        badge: "https://img.shields.io/badge/C-A8B9CC?style=for-the-badge&logo=c&logoColor=white"
    },
    {
        name: "C++",
        badge: "https://img.shields.io/badge/C++-00599C?style=for-the-badge&logo=cplusplus&logoColor=white"
    },
    {
        name: "HTML",
        badge: "https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white"
    },
    {
        name: "CSS",
        badge: "https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white"
    },
    {
        name: "SQLite",
        badge: "https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white"
    },
    {
        name: "React",
        badge: "https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black"
    },
    {
        name: "R",
        badge: "https://img.shields.io/badge/R-276DC3?style=for-the-badge&logo=r&logoColor=white"
    },
    {
        name: "JavaScript",
        badge: "https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"
    },
    {
        name: "Node.js",
        badge: "https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white"
    },
    {
        name: "FastAPI",
        badge: "https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white"
    },
    {
        name: "Scala",
        badge: "https://img.shields.io/badge/Scala-DC322F?style=for-the-badge&logo=scala&logoColor=white"
    },
    {
        name: "Tailwind CSS",
        badge: "https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white"
    },
    {
        name: "Git",
        badge: "https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white"
    }
]

// Rendered twice back-to-back so the CSS marquee animation can loop
// seamlessly from -0% to -50% without a visible seam.
const marqueeSkills = [...skills, ...skills];

function Skills(){
    const [selected, setSelected] = useState(null);
    const snippet = selected ? skillSnippets[selected] : null;

    return(
        <WindowPanel path="~/jenna/skills">
            <div className="skills-header">
                <h1 className="section-title">Skills</h1>
                <img className="skills-decor decor-hearts" src={greenPixelHearts} alt="" aria-hidden="true" />
            </div>

            <div className="marquee">
                <div className="marquee-track">
                    {marqueeSkills.map((entry, index) => (
                        <button
                            className={`language-badge ${selected === entry.name ? "language-badge-active" : ""}`}
                            key={`${entry.name}-${index}`}
                            onClick={() => setSelected(entry.name)}
                            aria-label={`See a ${entry.name} greeting`}
                        >
                            <img src={entry.badge} alt={entry.name} draggable="false" />
                        </button>
                    ))}
                </div>
            </div>

            {snippet && (
                <div className="code-editor">
                    <div className="code-editor-titlebar">
                        <div className="dots">
                            <div className="dot dot-red"></div>
                            <div className="dot dot-yellow"></div>
                            <div className="dot dot-green"></div>
                        </div>
                        <span className="code-editor-filename">{snippet.filename}</span>
                        <button className="code-editor-close" onClick={() => setSelected(null)} aria-label="Close">×</button>
                    </div>
                    <div className="code-editor-body">
                        <Typewriter lines={snippet.lines} restartKey={selected} speed={18} lineDelay={180} />
                    </div>
                </div>
            )}
        </WindowPanel>
    )
}

export default Skills;
