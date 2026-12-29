import { FiArrowUpRight } from 'react-icons/fi'
import { projects } from '../data/projects'

export default function Portfolio() {
  return <section id="portfolio">
    <h2>Featured projects</h2>
    <div className="projects">
      {projects.map(({ id, src, codeurl, name, description }) => {
        const content = <>
          <img loading="lazy" decoding="async" src={src} alt=""/>
          <h3>{name} {codeurl && <FiArrowUpRight aria-hidden="true"/>}</h3>
          <p>{description}</p>
        </>
        return codeurl
          ? <a key={id} href={codeurl} target="_blank" rel="noreferrer">{content}</a>
          : <article key={id}>{content}</article>
      })}
    </div>
  </section>
}
