import { motion } from 'motion/react'

const EXPERIENCE = [
  { company: '회사명 A', role: '그래픽 디자이너', period: '2022.03 — 2024.02', desc: '담당 업무 요약을 입력하세요.' },
  { company: '회사명 B', role: 'UI/UX 디자이너', period: '2020.07 — 2022.02', desc: '담당 업무 요약을 입력하세요.' },
  { company: '회사명 C', role: '주니어 디자이너', period: '2019.01 — 2020.06', desc: '담당 업무 요약을 입력하세요.' },
]

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="container">
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
        >
          Experience
        </motion.span>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          지나온 경력을 소개합니다
        </motion.h2>

        <div className="timeline">
          {EXPERIENCE.map((item, i) => (
            <motion.div
              className="timeline-item"
              key={item.company}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
            >
              <div className="timeline-marker" aria-hidden="true" />
              <div className="timeline-body">
                <span className="timeline-period">{item.period}</span>
                <h3 className="timeline-role">
                  {item.company} — {item.role}
                </h3>
                <p className="timeline-desc">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
