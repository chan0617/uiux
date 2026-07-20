import { motion } from 'motion/react'

const PROJECTS = [
  { name: 'Studio Nord', category: 'Brand Identity', tone: 'p1' },
  { name: 'Fintra App', category: 'UI/UX Design', tone: 'p2' },
  { name: 'Insight Board', category: 'Data Visualization', tone: 'p3' },
  { name: 'Atelier Site', category: 'Web & Ops', tone: 'p4' },
]

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="container">
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
        >
          Selected Work
        </motion.span>

        <div className="work-grid">
          {PROJECTS.map((project, i) => (
            <motion.a
              className="work-card"
              href="#"
              onClick={(e) => e.preventDefault()}
              key={project.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: 'easeOut' }}
              whileHover={{ y: -6 }}
            >
              <div className={`work-thumb ${project.tone}`}>
                <span className="work-thumb-note">이미지 추후 교체</span>
              </div>
              <div className="work-meta">
                <h3>{project.name}</h3>
                <span className="work-tag">{project.category}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
