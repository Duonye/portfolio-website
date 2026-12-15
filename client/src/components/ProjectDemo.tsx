import type { CaseStudy } from '../data/projects'

export default function ProjectDemo({ study }: { study: CaseStudy }) {
  if (!study.demo) return null

  return <div className="project-demo">
    {study.demo.preview && <figure className="project-preview">
      <img src={study.demo.preview.src} alt={study.demo.preview.alt} width={1265} height={712} loading="lazy" />
      <figcaption>{study.demo.preview.caption}</figcaption>
    </figure>}
    <a className="button" href={study.demo.href} target="_blank" rel="noreferrer">
      {study.demo.label} <span aria-hidden="true">↗</span>
    </a>
    {study.demo.note && <p className="demo-note">{study.demo.note}</p>}
  </div>
}
