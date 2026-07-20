import { motion } from 'motion/react'

const SPECS = [
  { label: '분야', value: 'Brand Identity · UI/UX Design · Data Visualization' },
  { label: '도구', value: 'Figma · Illustrator · Photoshop · Power BI · After Effects' },
  { label: '상태', value: '구직 중 · 즉시 합류 가능' },
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="eyebrow">About</span>
          <p className="about-copy">
            브랜드가 처음 보이는 순간부터 서비스를 사용하는 마지막 순간까지,
            <br />
            일관된 인상과 명확한 사용성을 함께 설계합니다.
            <br />
            아이덴티티, 인터페이스, 데이터까지 — 보이는 모든 것에 논리를 더합니다.
          </p>
        </motion.div>
        <motion.dl
          className="about-specs"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        >
          {SPECS.map((spec) => (
            <div className="about-spec-row" key={spec.label}>
              <dt>{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
