import { motion } from 'motion/react'
import type { ComponentType, SVGProps } from 'react'
import { useTilt } from '../hooks/useTilt'

function IconBrand(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 3l4.5 4.5L12 12 7.5 7.5 12 3zM12 12l4.5 4.5L12 21l-4.5-4.5L12 12z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconLayout(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <line x1="3.5" y1="9" x2="20.5" y2="9" stroke="currentColor" strokeWidth="1.6" />
      <line x1="9.5" y1="9" x2="9.5" y2="19.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function IconChart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <line x1="4.5" y1="20" x2="4.5" y2="4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="7.5" y="12" width="3" height="8" rx="0.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13" y="8" width="3" height="12" rx="0.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="18.5" y="4.5" width="3" height="15.5" rx="0.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function IconGrid(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

const SERVICES = [
  {
    icon: IconBrand,
    title: '브랜드 아이덴티티',
    desc: '로고, 컬러 시스템, 브랜드 가이드라인까지 — 일관된 브랜드 경험을 설계합니다.',
  },
  {
    icon: IconLayout,
    title: 'UI/UX 디자인',
    desc: '웹과 앱의 인터페이스를 설계하고, 사용자의 흐름을 자연스럽게 다듬습니다.',
  },
  {
    icon: IconChart,
    title: 'Power BI 대시보드 디자인',
    desc: '복잡한 데이터를 한눈에 읽히는 대시보드로 시각화합니다.',
  },
  {
    icon: IconGrid,
    title: '그외 디자인',
    desc: '홈페이지·앱 운영 관리, 영상 가이드 제작 등 디지털 전반을 지원합니다.',
  },
]

function ServiceCard({
  icon: Icon,
  title,
  desc,
  index,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  title: string
  desc: string
  index: number
}) {
  const tilt = useTilt<HTMLDivElement>()

  return (
    <motion.div
      ref={tilt.ref}
      className="service-card tilt-card"
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      style={tilt.style}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
    >
      <span className="service-icon">
        <Icon width={26} height={26} />
      </span>
      <h3 className="service-title">{title}</h3>
      <p className="service-desc">{desc}</p>
      <span className="service-num">{String(index + 1).padStart(2, '0')}</span>
    </motion.div>
  )
}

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
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          핵심 서비스 부문을 소개합니다
        </motion.h2>

        <div className="service-grid">
          {SERVICES.map((service, i) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              desc={service.desc}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
