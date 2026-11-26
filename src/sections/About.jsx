import WindowPanel from '../components/WindowPanel';
import greenCatFace from '../assets/green_cat_face.png'
import ptkCertificate from '../assets/PTKCertificate.pdf'
import ummaLogo from '../assets/ummalogo.jpg'
import upeLogo from '../assets/upelogo.jpg'
import cssLogo from '../assets/csslogo.jpg'
import swanaLogo from '../assets/swanalogo.jpg'
import mtcLogo from '../assets/MTCDPULogo.png'
import './About.css'

const education = [
  {
    school: "DePaul University",
    degree: "B.S. Computer Science",
    awardedLabel: "candidate for",
    dates: "Expected: June 2027",
    gpa: "3.78/4.0",
    awards: [
      "DemonHacks Hackathon Winner",
      "President of DePaul's Muslim Tech Collaborative",
      "Social Media Manager of Upsilon Pi Epsilon",
      "Computer Science Society",
      "United Muslims Moving Ahead",
      "Southwest Asian North African Association",
      "DPU Dean's List 4x"
    ]
  },
  {
    school: "Moraine Valley Community College",
    degree: "Associate in Science",
    awardedLabel: "has been awarded",
    dates: "Aug 2023 – May 2025",
    gpa: "4.0/4.0",
    awards: [
      "Women in Technology",
      "Vice President of STEM Club",
      "Phi Theta Kappa Honor Society",
      "International Mentor Program (IMPACCT) Mentor",
      "4x President's List at MVCC"
    ]
  }
]

// Rotation/color pattern for the post-it pile — deterministic (based on index),
// not random, so the layout doesn't reshuffle on every re-render.
const noteRotations = [-6, 4, -3, 7, -8, 2, 5, -4, 6, -2, 3, -7];
const noteColors = ["note-yellow", "note-pink", "note-blue", "note-green"];

// Awards that link out to something real (a project, a certificate, an
// org's site) — keyed by their exact award text so the post-it pile stays
// a flat list of strings. Each entry carries its own hint line since "what
// we won with" doesn't make sense for a certificate or a club link.
const awardLinks = {
    "DemonHacks Hackathon Winner": {
        href: "https://devpost.com/software/windwalk",
        hint: "click to see what we won with →",
    },
    "Phi Theta Kappa Honor Society": {
        href: ptkCertificate,
        hint: "click to see the certificate →",
    },
    "President of DePaul's Muslim Tech Collaborative": {
        href: "https://mtc.so/",
        hint: "click to visit MTC →",
    },
    "Women in Technology": {
        href: "https://www.morainevalley.edu/student-resources/women-in-technology-mentoring/",
        hint: "click to learn more →",
    },
};

// Club/org logos shown as a small corner badge on their post-it — these
// are visual-only (no click-through), except MTC which also has a link
// above.
const awardBadges = {
    "President of DePaul's Muslim Tech Collaborative": mtcLogo,
    "Social Media Manager of Upsilon Pi Epsilon": upeLogo,
    "Computer Science Society": cssLogo,
    "United Muslims Moving Ahead": ummaLogo,
    "Southwest Asian North African Association": swanaLogo,
};

function About(){
    return(
        <WindowPanel path="~/jenna/about">
            <div className="about-header">
                <h1 className='section-title'>Who I am...</h1>
                <img className="cat-decor" src={greenCatFace} alt="" aria-hidden="true" />
            </div>
            <p className="about-intro">
                I'm a CS student at DePaul (June 2027) who builds things people use and leads the teams behind them: a nonprofit website, a first-place hackathon app, and a multi-university hackathon I'm co-organizing.
            </p>

            <div className="education-groups">
                {education.map((entry, index) => (
                    <div className="education-group" key={entry.school}>
                        <div className={`diploma-card diploma-${index % 2 === 0 ? "left" : "right"}`}>
                            <div className="wax-seal">🎓</div>
                            <p className="diploma-kicker">This certifies that</p>
                            <h2 className="diploma-name">Jenna Abuzerr</h2>
                            <p className="diploma-kicker">{entry.awardedLabel}</p>
                            <h3 className="diploma-degree">{entry.degree}</h3>
                            <p className="diploma-school">{entry.school}</p>
                            <div className="diploma-footer">
                                <span>{entry.dates}</span>
                                <span>GPA: {entry.gpa}</span>
                            </div>
                        </div>

                        <h3 className="group-heading">What I did here...</h3>
                        <div className="postit-pile">
                            {entry.awards.map((award, i) => {
                                const className = `postit ${noteColors[i % noteColors.length]}`;
                                const style = { "--rot": `${noteRotations[i % noteRotations.length]}deg` };
                                const link = awardLinks[award];
                                const badge = awardBadges[award];

                                const content = (
                                    <>
                                        {award}
                                        {badge && <img className="postit-badge" src={badge} alt="" aria-hidden="true" />}
                                        {link && <span className="postit-hint">{link.hint}</span>}
                                    </>
                                );

                                if (link) {
                                    return (
                                        <a
                                            className={className}
                                            key={award}
                                            style={style}
                                            href={link.href}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            {content}
                                        </a>
                                    );
                                }

                                return (
                                    <div className={className} key={award} style={style}>
                                        {content}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </WindowPanel>
    )
}

export default About;
