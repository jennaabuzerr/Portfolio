import cityPhoto from '../assets/city_pic_2026.webp'
import resume from '../assets/Jenna_Abuzerr_Resume_SWE.pdf'
import ghibliCharacters from '../assets/ghibli_characters.png'
import totoroImg from '../assets/totoro.png'
import pixelCat from '../assets/pixel_cat_with_frog_hat.png'
import exclamations from '../assets/exclamations.png'
import flowerVine from '../assets/flower_vine.png'
import greenPixelHearts from '../assets/green_pixel_hearts.png'
import greenStar from '../assets/green_star.png'
import greenButterflies from '../assets/green_butterflies.png'
import pixelVines from '../assets/pixel_vines.png'
import WindowPanel from '../components/WindowPanel'
import Lanyard from '../components/Lanyard'
import MatchaWidget from '../components/MatchaWidget'
import './Home.css'

const headingText = "Welcome to Jenna's Portfolio";

function Home({setActiveTab}){
    return(
        <WindowPanel path="~/jenna/home">
            {/* Escapes the panel's inner padding on purpose — anchored to the
                shared window chrome, not this section, so it hangs from the
                true top/right edge of the window. */}
            <img className="flower-vine-decor" src={flowerVine} alt="" aria-hidden="true" />

            {/* Scattered filler for the big empty middle/bottom-left of the
                layout — kept behind everything interactive. */}
            <img className="home-filler filler-butterflies" src={greenButterflies} alt="" aria-hidden="true" />
            <img className="home-filler filler-vines" src={pixelVines} alt="" aria-hidden="true" />

            <div className="home-layout">
                <div className="home-text">
                    <div className="home-heading-wrap">
                        <h1 className="home-heading" aria-label={headingText}>
                            {(() => {
                                // Each word is its own atomic, non-wrapping unit
                                // (see .heading-word) so "Portfolio" can never be
                                // split mid-word; a real space between word units
                                // is the only valid line-break point. Letters keep
                                // their per-letter wiggle animation (.heading-letter);
                                // the stagger delay still counts across the whole
                                // heading, not per word. Per-word starting offsets
                                // are precomputed (no mutation during render).
                                const words = headingText.split(' ');
                                const wordStarts = words.reduce((acc, word, wi) => {
                                    acc.push(wi === 0 ? 0 : acc[wi - 1] + words[wi - 1].length);
                                    return acc;
                                }, []);
                                return words.flatMap((word, wi) => {
                                    const wordSpan = (
                                        <span className="heading-word" key={`w${wi}`} aria-hidden="true">
                                            {word.split('').map((char, i) => (
                                                <span className="heading-letter" key={i} style={{ animationDelay: `${(wordStarts[wi] + i) * 0.05}s` }}>
                                                    {char}
                                                </span>
                                            ))}
                                        </span>
                                    );
                                    return wi < words.length - 1 ? [wordSpan, ' '] : [wordSpan];
                                });
                            })()}
                        </h1>
                        <img className="home-decor decor-hearts-small" src={greenPixelHearts} alt="" aria-hidden="true" />
                        <img className="home-decor decor-star-small" src={greenStar} alt="" aria-hidden="true" />
                    </div>

                    <div className="home-actions">
                        <a className="btn" href={resume}>Resume</a> 
                        <button className="btn" onClick={() => setActiveTab("contact")}>Get in Touch</button>
                        <img className="home-decor decor-exclaim" src={exclamations} alt="" aria-hidden="true" />
                    </div>

                    <div className="matcha-widget-wrap">
                        <MatchaWidget />
                        <img className="home-decor decor-cat" src={pixelCat} alt="" aria-hidden="true" />
                    </div>

                    <img className="home-decor decor-totoro" src={totoroImg} alt="" aria-hidden="true" />
                    <img className="home-decor decor-soot" src={ghibliCharacters} alt="" aria-hidden="true" />
                </div>

                <Lanyard
                    photo={cityPhoto}
                    alt="Jenna Abuzerr smiling outdoors in the city"
                    name="Jenna Abuzerr"
                    role="Computer Science Student"
                    badge="📍Chicago, IL"
                />
            </div>
        </WindowPanel>
    )
}

export default Home;
