import { bio, education } from '../data/profile'

export default function About() {
  return <section id="about" className="split">
    <div>
      <h2>About me</h2>
      {bio.map(text => <p key={text}>{text}</p>)}
    </div>
    <aside>
      <h3>Education</h3>
      {education.map(text => <p key={text}>{text}</p>)}
    </aside>
  </section>
}
