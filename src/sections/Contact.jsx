import WindowPanel from '../components/WindowPanel';
import Typewriter from '../components/Typewriter';
import vintageStamp from '../assets/vintage_flower_stamp.png'
import paperAirplane from '../assets/paperairplane.png'
import './Contact.css'
import Resume from '../assets/Jenna_Abuzerr_Resume_SoftwareEngineering.pdf'

const contactInfo = [
    {
        label: "Email",
        value: "jennaabuzerr@yahoo.com",
        href: "mailto:jennaabuzerr@yahoo.com"
    },
    {
        label: "GitHub",
        value: "https://github.com/jennaabuzerr",
        href: "https://github.com/jennaabuzerr"
    },
    {
        label: "LinkedIn",
        value: "https://www.linkedin.com/in/jennaabuzerr/",
        href: "https://www.linkedin.com/in/jennaabuzerr/"
    },
    {
        label: "Phone Number",
        value: "708-336-0919",
        href: "tel:708-336-0919"
    },
    {
        label: "Resume",
        value: "Jenna_Abuzerr_Resume_SoftwareEngineering.pdf",
        href: Resume
    }
]

// Plain "Label: value" lines for the typewriter to type out; once a
// line finishes typing it's swapped for the real clickable link below.
const contactLines = contactInfo.map((info) => `${info.label}: ${info.value}`);

function Contact(){
    return(
        <WindowPanel path="~/jenna/contact">
            <div className="contact-header">
                <h1 className="section-title">Contact</h1>
                <img className="paperplane-decor" src={paperAirplane} alt="" aria-hidden="true" />
            </div>
            <div className='contact-card'>
                <img className="stamp-decor" src={vintageStamp} alt="" aria-hidden="true" />
                <div className="contact-info">
                    <Typewriter
                        lines={contactLines}
                        speed={20}
                        lineDelay={220}
                        renderCompleted={(index) => {
                            const info = contactInfo[index];
                            return (
                                <>
                                    <span className="contact-label">{info.label}: </span>
                                    <a className="contact-value" href={info.href} target="_blank" rel="noreferrer">
                                        {info.value}
                                    </a>
                                </>
                            );
                        }}
                    />
                </div>
            </div>
        </WindowPanel>
    )
}

export default Contact;
