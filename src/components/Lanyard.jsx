import './Lanyard.css'

// An ID-badge-style photo holder: strap + clip + a rotated card
function Lanyard({ photo, alt, name, role, badge }) {
  return (
    <div className="lanyard">
      <div className="lanyard-strap"></div>
      <div className="lanyard-clip"></div>
      <div className="id-card">
        <img className="id-photo" src={photo} alt={alt} />
        <p className="id-name">{name}</p>
        <p className="id-role">{role}</p>
        <div className="id-badge">{badge}</div>
      </div>
    </div>
  )
}

export default Lanyard;
