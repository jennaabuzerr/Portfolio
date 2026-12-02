import WindowPanel from '../components/WindowPanel';
import greenStar from '../assets/green_star.png'
import './Projects.css'

function Projects(){
    return(
        <WindowPanel path="~/jenna/projects">
            <h1 className='section-title'>Projects</h1>

            {/* WindWalk — strongest/most technically ambitious, shown first */}
            <div className="project-card">
                <span className="sticker sticker-train" aria-hidden="true">🏆</span>
                <span className="sticker sticker-star" aria-hidden="true">💨</span>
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
                <p>Full-stack app: React/Vite + Node/Express + Postgres (Neon) + Claude API + Clerk auth.</p>

                <p>Built to replace separate trackers for school, chores, and events that kept failing because everything competes for the same headspace. It's a dump-it-all page where Claude auto-sorts tasks into categories, with full manual edit and drag-and-drop control. v1 was built solo with Claude as a tutor. For v2 I directed the build with Claude as a coding partner, adding user accounts with private per-user data, a phone-friendly Brain Dump, a clickable calendar filter, and saved task order. I also migrated hosting and the database from SQLite on Railway to Postgres on Render and Vercel when the free trial ended, and switched AI providers mid-build to the Claude API for better categorization. Deployed live, with a branded link preview.</p>

                <a href="https://brain-vomit.vercel.app/" target="_blank">Brain Vomit Live URL</a>
                <br />
                <a href="https://github.com/jennaabuzerr/Brain-Vomit" target="_blank">Brain Vomit GitHub</a>
            </div>


            {/* OKC Thunder shot-probability model — approach/learnings only,
                no company data, brief, or proprietary details */}
            <div className="project-card">
                <span className="sticker sticker-train" aria-hidden="true">🏀</span>
                <span className="sticker sticker-star" aria-hidden="true">📈</span>
                <h2>NBA Shot-Probability Model</h2>
                <p className="project-outcome">Cut validation log-loss from 0.6894 to 0.6381 predicting NBA shot outcomes.</p>
                <p>Built a logistic regression model in R to predict NBA shot make probability. Validated on an unseen season to avoid leakage, and predictions landed within 2 percentage points of actual make rates. Built in collaboration with the Oklahoma City Thunder; the underlying data, brief, and code are proprietary and not published here.</p>
                <div className="project-tags">
                    <span className="project-tag">R</span>
                    <span className="project-tag">Logistic Regression</span>
                </div>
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
