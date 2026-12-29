import { skills } from '../data/skills'

export default function Skills() {
    return <section id="skills">
        <h2>Technical expertise</h2>
        <dl>{skills.map(([domain, items]) =>
            <div key={domain}>
                <dt>{domain}</dt>
                <dd>{items.split(', ').map(skill => <span key={skill}>{skill}</span>)}</dd>
            </div>)}</dl>
    </section>
}
