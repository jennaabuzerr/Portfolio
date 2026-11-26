import WindowPanel from '../components/WindowPanel';
import beigePin from '../assets/beige_pin.png'
import greenWashyTape from '../assets/green_washy_tape.png'
import './Experience.css'

const experience = [
    {
        title: "Web Developer & AI Prompt Lead",
        org: "Youth International (DePaul CSS 378)",
        dates: "Sep 2026 – Nov 2026",
        link: "https://youthinternational.lovable.app",
        linkLabel: "youthinternational.lovable.app",
        desc:
        [
            "Led AI-assisted development of a 6-page nonprofit website with a 3-person team, turning weekly partner feedback into structured Lovable prompts (React, Tailwind) across two Agile sprints.",
            "Integrated Zeffy donations, Web3Forms contact form, and Mailchimp signup under the nonprofit's own accounts; recommended Zeffy over Stripe so it keeps 100% of gifts.",
            "Built filterable gallery of 13 student artworks with accessible lightbox and content warnings; applied WCAG AA contrast, keyboard navigation, alt text, reduced-motion support.",
            "Wrote handoff guide with ready-to-use prompts so the partner can update the site without technical help."
        ]
    },
    {
        title: "President (previously VP)",
        org: "Muslim Tech Collaborative (MTC) — DePaul University",
        dates: "Aug 2026 – Present",
        desc:
        [
            "Lead 6-member executive board and plan 4–5 events per quarter: weekly planning, owners and deadlines, deliverable tracking across events, finance, and marketing.",
            "Co-organizing a 3-day, multi-track hackathon (Jan 15–17, 2027) with MTC chapters at UIUC and UIC: venue bookings, university funding applications, sponsor outreach (Replit confirmed).",
            "Co-hosted Relativity office tour and engineering panel with MTC UIC (~40 attendees); ran employer communication and logistics, then built a shared event-promotion standard from the debrief.",
            "Built board roles-and-tasks template and application process (scoring rubric, interviews) for the 2027–28 leadership transition."
        ]
    },
    {
        title: "STEM Camp Instructor",
        org: "Moraine Valley Community College",
        dates: "June 2024 - July 2026",
        desc:
        [
            "Taught Python/Java/Processing and LEGO robotics",
            "Designed challenge-based learning exercises",
            "Guided students through Code.org coursework",
            "Stop-motion moviemaking projects"
        ]
    },
    {
        title: "Academic Tutor",
        org: "Kumon",
        dates: "Sept 2022 – Jan 2023",
        desc:
        [
            "Tutored 20+ students daily in math/reading/writing",
            "Graded 40+ students' work daily and discussed progress with parents"
        ]
    }
]

function Experience(){
    return(
        <WindowPanel path="~/jenna/experience">
            <h1 className='section-title'> My Experiences</h1>
            <div className="experience-list">
                {experience.map((job, index) => {
                    // Both cards use the same washi-tape/pin images; only the
                    // pin's rotation varies a little for a natural, hand-placed look.
                    const isAlt = index % 2 === 1;
                    return (
                        <div
                            className={`experience-item ${index % 2 === 0 ? "tilt-left" : "tilt-right"}`}
                            key={index}
                        >
                            <img className="washi-tape-img" src={greenWashyTape} alt="" aria-hidden="true" />
                            <img
                                className={`pin-img ${isAlt ? "pin-alt" : ""}`}
                                src={beigePin}
                                alt=""
                                aria-hidden="true"
                            />
                            <h2>{job.title}</h2>
                            <h3>{job.org}</h3>
                            <h4>{job.dates}</h4>
                            {job.link && (
                                <a className="experience-link" href={job.link} target="_blank" rel="noreferrer">
                                    {job.linkLabel || job.link}
                                </a>
                            )}
                            <ul>
                                {job.desc.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
        </WindowPanel>
    )
}

export default Experience;