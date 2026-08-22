import WindowPanel from "./components/WindowPanel";
import { useState } from 'react';
import FolderTabs from "./components/FolderTabs";
import Home from "./sections/Home";
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

function App(){
    const [activeTab, setActiveTab] = useState("home");

    let content


    //Conditional rendering for each tab or section
    if (activeTab === "home") {
        content = (
            <Home setActiveTab={setActiveTab}/>
        )
    }
    if (activeTab === "about") {
        content = (
            <About />
        )
    }
    if (activeTab === "projects") {
        content = (
            <Projects />
        )
    }
    if (activeTab === "experience") {
        content = (
            <Experience />
        )
    }
    if (activeTab === "skills") {
        content = (
            <Skills />
        )
    }
    if (activeTab === "contact") {
        content = (
            <Contact />
        )
    }
    return (
        <>
            <FolderTabs activeTab={activeTab} onTabClick={setActiveTab} />
            {content}
        </>
    )

}

export default App;
