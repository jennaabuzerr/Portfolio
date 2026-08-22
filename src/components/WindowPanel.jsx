import './WindowPanel.css'
import smiskiOnLaptop from '../assets/smiski_on_laptop.png'

function WindowPanel({ children, path }) {
  return (
    <div className="window-panel">
      <div className="title-bar">
        <div className='dots'>
          <div className="dot dot-red"></div>
          <div className="dot dot-yellow"></div>
          <div className="dot dot-green"></div>
        </div>
        {path}
      </div>
      <div className="panel-body">
        {children}
      </div>
      <div className="bottom-bar"></div>
      <img className="chrome-smiski" src={smiskiOnLaptop} alt="" aria-hidden="true" />
    </div>
  )
}

export default WindowPanel;