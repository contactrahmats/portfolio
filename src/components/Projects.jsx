import { useLanguage } from '../i18n/LanguageContext'
import { useEffect } from 'react'
import * as en from '../data/content'
import { closeItem, openItem, projectSlug, useOpenSlug } from '../lib/view'
import HorizontalScrollRow from './HorizontalScrollRow'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

export default function Projects() {
  const { content: { professionalWork, selfInitiated }, t } = useLanguage()
  // Each open project gets its own URL (/project/<slug>) so it shows up in Analytics.
  const openSlug = useOpenSlug('project')
  const all = [...professionalWork, ...selfInitiated]
  const openProject = openSlug ? all.find((p) => projectSlug(p) === openSlug) : null
  const active = openProject
    ? { project: openProject, kind: professionalWork.includes(openProject) ? 'professional' : 'self' }
    : null
  const setActive = ({ project }) => openItem('project', projectSlug(project))

  useEffect(() => {
    const handler = (e) => {
      const slug = e.detail?.slug
      if (!slug) return
      const found = [...en.professionalWork, ...en.selfInitiated].find(
        (p) => p.slug === slug || projectSlug(p) === slug
      )
      if (found) setActive({ project: found })
    }
    window.addEventListener('open-project', handler)
    return () => window.removeEventListener('open-project', handler)
  }, [])

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <div className="text-xs font-bold uppercase tracking-wide text-teal-dark bg-teal/10 inline-block px-3 py-1 rounded-full mb-4">
            {t.allProjects}
          </div>
          <h2 className="font-display font-extrabold text-ink text-[clamp(1.9rem,3.5vw,2.8rem)] leading-tight">
            {t.projectsTitle}
          </h2>
        </div>

        <div className="mb-16">
          <h3 className="font-display font-bold text-lg text-ink mb-1">{t.professionalWork}</h3>
          <p className="text-sm text-muted mb-6">{t.professionalSub}</p>
          <HorizontalScrollRow itemCount={professionalWork.length}>
            {professionalWork.map((p) => (
              <ProjectCard
                key={p.slug || p.title}
                project={p}
                kind="professional"
                onClick={() => setActive({ project: p, kind: 'professional' })}
              />
            ))}
          </HorizontalScrollRow>
        </div>

        <div>
          <h3 className="font-display font-bold text-lg text-ink mb-1">{t.selfInitiated}</h3>
          <p className="text-sm text-muted mb-6">{t.selfSub}</p>
          <HorizontalScrollRow itemCount={selfInitiated.length}>
            {selfInitiated.map((p) => (
              <ProjectCard
                key={p.slug || p.title}
                project={p}
                kind="self"
                onClick={() => setActive({ project: p, kind: 'self' })}
              />
            ))}
          </HorizontalScrollRow>
        </div>
      </div>

      {active && (
        <ProjectModal project={active.project} kind={active.kind} onClose={closeItem} />
      )}
    </section>
  )
}
