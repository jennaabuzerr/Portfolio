import './FolderTabs.css';

function FolderTabs({ onTabClick, activeTab }) {

    return (
        <div className ='folder-tabs'>
            <button  className={activeTab === "home" ? "tab tab-active" : "tab"} onClick={() => onTabClick("home")}>Home</button>
            <button className={activeTab === "about" ? "tab tab-active" : "tab"} onClick={() => onTabClick("about")}>About</button>
            <button className={activeTab === "projects" ? "tab tab-active" : "tab"} onClick={() => onTabClick("projects")}>Projects</button>
            <button className={activeTab === "experience" ? "tab tab-active" : "tab"} onClick={() => onTabClick("experience")}>Experience</button>
            <button className={activeTab === "skills" ? "tab tab-active" : "tab"} onClick={() => onTabClick("skills")}>Skills</button>
            <button className={activeTab === "contact" ? "tab tab-active" : "tab"} onClick={() => onTabClick("contact")}>Contact</button>
        </div>
    );
}

export default FolderTabs;