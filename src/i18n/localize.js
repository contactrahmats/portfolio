// Lays translated text over the English content. Lists of items are matched by
// `key(item)`; anything without a translation keeps its English value.
const merge = (base, over = {}) => ({ ...base, ...over })
const mergeList = (list, over = {}, key) => list.map((item) => merge(item, over[key(item)]))

export function localize(en, t) {
  if (!t) return en
  const bySlug = (x) => x.slug || x.title
  return {
    hero: { ...merge(en.hero, t.hero), ctas: mergeList(en.hero.ctas, t.hero.ctas, (c) => c.style) },
    about: merge(en.about, t.about),
    caseStudies: en.caseStudies.map((cs) => {
      const o = t.caseStudies[cs.slug] || {}
      return { ...cs, ...o, stages: cs.stages.map((s, i) => merge(s, o.stages?.[i])) }
    }),
    professionalWork: mergeList(en.professionalWork, t.professionalWork, bySlug),
    selfInitiated: mergeList(en.selfInitiated, t.selfInitiated, bySlug),
    experience: mergeList(en.experience, t.experience, (e) => e.period),
    education: mergeList(en.education, t.education, (e) => e.degree),
    skills: merge(en.skills, t.skills),
    certifications: mergeList(en.certifications, t.certifications, (c) => c.title),
    publications: {
      ...en.publications,
      awards: mergeList(en.publications.awards, t.publications.awards, (a) => a.title),
    },
    contact: merge(en.contact, t.contact),
  }
}
