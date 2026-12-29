import { experience } from '../data/experience'

export default function WorkExperience() {
    return <section id="workexperience">
        <h2>Experience</h2>
        {experience.map(({id, name, src, duration, role, responsibilities}) =>
            <article key={id} className="job">
                <div>
                    {src && <img loading="lazy" decoding="async" src={src} alt=""/>}
                    <h3>{name}</h3>
                    <small>{duration}</small>
                </div>
                <div>
                    <h4>{role}</h4>
                    <ul>{responsibilities.map(line => <li key={line}>{line}</li>)}</ul>
                </div>
            </article>)}
    </section>
}
