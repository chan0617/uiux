import { motion } from 'motion/react'

const SERVICES = [
  {
    title: '브랜드 아이덴티티',
    desc: '로고, 컬러 시스템, 브랜드 가이드라인까지 — 일관된 브랜드 경험을 설계합니다.',
  },
  {
    title: 'UI/UX 디자인',
    desc: '웹과 앱의 인터페이스를 설계하고, 사용자의 흐름을 자연스럽게 다듬습니다.',
  },
  {
    title: 'Power BI 대시보드 디자인',
    desc: '복잡한 데이터를 한눈에 읽히는 대시보드로 시각화합니다.',
  },
  {
    title: '그외 디자인',
    desc: '홈페이지·앱 운영 관리, 영상 가이드 제작 등 디지털 전반을 지원합니다.',
  },
]

export default function WhatIDo() {
  return (
    <section className="what-i-do" id="what-i-do">
      <div className="container">
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
        >
          What I Do
        </motion.span>

        <div className="service-list">
          {SERVICES.map((service, i) => (
            <motion.div
              className="service-row"
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
            >
              <span className="service-index">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
