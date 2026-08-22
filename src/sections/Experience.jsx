import WindowPanel from '../components/WindowPanel';
import beigePin from '../assets/beige_pin.png'
import greenWashyTape from '../assets/green_washy_tape.png'
import './Experience.css'

const experience = [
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