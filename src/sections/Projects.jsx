import WindowPanel from '../components/WindowPanel';
import greenStar from '../assets/green_star.png'
import './Projects.css'

function Projects(){
    return(
        <WindowPanel path="~/jenna/projects">
            <h1 className='section-title'>Projects</h1>

            {/* WindWalk — strongest/most technically ambitious, shown first */}
            <div className="project-card">
                <h2>WindWalk</h2>
                <p className="project-outcome">1st place, DemonHacks Hackathon — wind-aware pedestrian routing for Chicago's Loop.</p>
                <p>Co-led a 6-person team to build an app that routes pedestrians around Chicago's harsh winter wind instead of just by distance: it models how building geometry channels wind on each street, weaves in the underground Pedway network, and uses live wind data to compute a "Comfort" route alongside the shortest one. I integrated live OpenWeatherMap wind data into the FastAPI routing backend and built the search-suggestions dropdown on the React Native (Expo) frontend.</p>
                <div className="project-tags">
                    <span className="project-tag">React Native (Expo)</span>
                    <span className="project-tag">Python</span>
                    <span className="project-tag">FastAPI</span>
                    <span className="project-tag">NetworkX</span>
                    <span className="project-tag">OpenWeatherMap API</span>
                </div>
                <div className="project-links">
                    <a href="https://github.com/Smear6uard/WindWalk" target="_blank" rel="noreferrer">GitHub</a>
                    <a href="https://devpost.com/software/windwalk" target="_blank" rel="noreferrer">Devpost</a>
                </div>
            </div>

            {/* Brain Vomit */}
            <div className="case-study">
                <span className="sticker sticker-brain" aria-hidden="true">🧠</span>
                <span className="sticker sticker-sparkle" aria-hidden="true">✨</span>
                <span className="sticker sticker-check" aria-hidden="true">✅</span>
                <h2>Brain Vomit</h2>
                <p>Full-stack solo app: React/Vite + Node/Express + SQLite + Claude API.</p>

                <h3>Problem</h3>
                <p>Separate trackers for separate parts of life (school, chores, events) kept failing for me. Finals, laundry, and a bridal shower don't belong on the same calendar in most apps' minds, but they were all competing for the same headspace. The result: abandoning structured trackers and dumping everything into a blank note just to get it out of my head. Brain Vomit is built to be that blank page but one that doesn't leave you to sort it alone.</p>

                <h3>Decisions</h3>
                <ul>
                    <li>Committing past the free tier — when the free AI provider's billing failed mid-build, paid for the Claude API rather than shelve the feature, and saw a real jump in speed and categorization quality.</li>
                    <li>Structured flexibility — tasks aren't just AI-sorted and done; full edit, delete, and drag-and-drop reorder across categories, because the AI's first guess at "what belongs where" isn't always right.</li>
                    <li>The interaction is the point — dump → send → watch the AI sort it onto a growing brain graphic. Not just organizing but it is a relief of getting it out.
                    </li>
                </ul>

                <h3>Outcome</h3>
                <p>Shipped as v1. Deployed — Railway (backend) + Vercel (frontend), live on GitHub. Longer list of v2 ideas exists but I chose to scope down and ship a complete version rather than keep tinkering indefinitely.</p>

                <a href="https://brain-vomit.vercel.app/" target="_blank">Brain Vomit Live URL</a>
                <br />
                <a href="https://github.com/jennaabuzerr/Brain-Vomit" target="_blank">Brain Vomit GitHub</a>
            </div>

            {/* CTA Desk Display card */}
            <div className="project-card">
                <span className="sticker sticker-train" aria-hidden="true">🚈</span>
                <img className="sticker sticker-star" src={greenStar} alt="" aria-hidden="true" />
                <h2>CTA Desk Display</h2>
                <p>Raspberry Pi hardware project, built with a partner</p>

                <h3>Description</h3>
                <p>A desk display that shows live CTA train arrivals between DePaul's Lincoln Park Campus and Loop Campus(Red and Brown lines), current weather, and time. Switching between screens via a physical toggle switch. Wrote all the Python: five modular scripts handling the OLED display, two live REST API integrations (CTA Train Tracker, weather), and camera-based face detection with OpenCV that triggers an LED when someone's nearby. My partner handled the physical wiring and hardware assembly.
                </p>
                <p>The original design used a motor to physically rotate the display toward a detected face and it worked, but kept knocking the display over.
                We swapped it for an LED indicator instead, keeping the intent (react to a person's presence) while working within the physical constraints.</p>

                <h3>GitHub Link</h3>
                <a href='https://github.com/jennaabuzerr/Raspberry-Pi-Final-Project' target='_blank'>CTA Desk Display</a>
            </div>
        </WindowPanel>
  )
}

export default Projects;
