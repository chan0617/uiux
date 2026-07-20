import { motion } from 'motion/react'

const SKILLS = [
  { name: 'Figma', level: 5 },
  { name: 'Illustrator', level: 5 },
  { name: 'Photoshop', level: 4 },
  { name: 'Power BI', level: 4 },
  { name: 'After Effects', level: 3 },
]

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
        >
          Skills
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          다루는 툴과 숙련도입니다
        </motion.h2>

        <div className="skills-grid">
          {SKILLS.map((skill, i) => (
            <motion.div
              className="skill-card"
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: 'easeOut' }}
            >
              <span className="skill-name">{skill.name}</span>
              <span className="skill-dots" aria-label={`숙련도 5점 중 ${skill.level}점`}>
                {Array.from({ length: 5 }).map((_, dotIndex) => (
                  <span
                    key={dotIndex}
                    className={`skill-dot ${dotIndex < skill.level ? 'filled' : ''}`}
                  />
                ))}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
