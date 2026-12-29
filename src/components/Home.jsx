import { FiArrowDown, FiArrowUpRight, FiMapPin } from 'react-icons/fi'
import { location, metrics, name, summary } from '../data/profile'
import { experience } from '../data/experience'
import SocialLinks from './SocialLinks'

export default function Home() {
  const current = experience[0]
  return <section id="home">
    <div className="hero">
      <div className="intro">
        <p className="label"><FiMapPin/> {location}</p>
        <h1>{name}<span>.</span></h1>
        <p className="role">{current.role} at <span>{current.name}</span></p>
        <p className="summary">{summary}</p>
        <div className="actions">
          <a className="btn primary" href="#workexperience">View experience <FiArrowDown/></a>
          <a className="btn" href="#contact">Get in touch <FiArrowUpRight/></a>
        </div>
        <SocialLinks/>
      </div>
      <div className="art">
        <div className="orbit" aria-hidden="true"><i/><i/><i/></div>
        <img src={process.env.PUBLIC_URL + "/portrait.jpeg"} alt={name} width="500" height="500"/>
      </div>
    </div>
    <dl className="metrics">{metrics.map(([Icon, value, label]) =>
      <div key={label}><dt><Icon/>{label}</dt><dd>{value}</dd></div>)}</dl>
  </section>
}
