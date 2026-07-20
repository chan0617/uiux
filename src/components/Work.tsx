import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useTilt } from '../hooks/useTilt'

type Project = {
  name: string
  category: string
  tone: string
  summary: string
  role: string
  impact: string
}

const PROJECTS: Project[] = [
  {
    name: 'Studio Nord',
    category: 'Brand Identity',
    tone: 'p1',
    summary: '북유럽 감성의 라이프스타일 브랜드를 위한 아이덴티티 리뉴얼 프로젝트입니다.',
    role: '브랜드 아이덴티티 설계 및 가이드라인 제작 담당',
    impact: '기여/성과를 입력하세요.',
  },
  {
    name: 'Fintra App',
    category: 'UI/UX Design',
    tone: 'p2',
    summary: '개인 자산 관리 서비스의 온보딩부터 대시보드까지 전체 플로우를 설계했습니다.',
    role: 'UI 설계 및 디자인 시스템 구축 담당',
    impact: '기여/성과를 입력하세요.',
  },
  {
    name: 'Insight Board',
    category: 'Data Visualization',
    tone: 'p3',
    summary: '사내 운영 지표를 한눈에 파악할 수 있는 Power BI 대시보드를 설계했습니다.',
    role: '데이터 시각화 및 대시보드 UI 설계 담당',
    impact: '기여/성과를 입력하세요.',
  },
  {
    name: 'Atelier Site',
    category: 'Web & Ops',
    tone: 'p4',
    summary: '소규모 스튜디오의 홈페이지 구축과 이후 콘텐츠 운영을 함께 진행했습니다.',
    role: '홈페이지 디자인 및 운영 관리 담당',
    impact: '기여/성과를 입력하세요.',
  },
]

function WorkCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const tilt = useTilt<HTMLDivElement>()

  return (
    <motion.div
      ref={tilt.ref}
      className="work-card tilt-card"
      role="button"
      tabIndex={0}
      onMouseMove={tilt.onMouseMove}
      onMouseLeave={tilt.onMouseLeave}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onOpen()
      }}
      style={tilt.style}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
    >
      <div className={`work-thumb ${project.tone}`}>
        <span className="work-thumb-note">이미지 추후 교체</span>
      </div>
      <div className="work-meta">
        <h3>{project.name}</h3>
        <span className="work-tag">{project.category}</span>
      </div>
      <p className="work-summary">{project.summary}</p>
    </motion.div>
  )
}

export default function Work() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const activeProject = openIndex !== null ? PROJECTS[openIndex] : null

  useEffect(() => {
    if (openIndex === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null)
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [openIndex])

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
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          선택된 프로젝트를 소개합니다
        </motion.h2>

        <div className="work-grid">
          {PROJECTS.map((project, i) => (
            <WorkCard key={project.name} project={project} index={i} onOpen={() => setOpenIndex(i)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="work-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpenIndex(null)}
          >
            <motion.div
              className="work-modal"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={activeProject.name}
            >
              <button
                type="button"
                className="work-modal-close"
                aria-label="닫기"
                onClick={() => setOpenIndex(null)}
              >
                ×
              </button>
              <div className={`work-modal-thumb ${activeProject.tone}`} />
              <span className="work-tag">{activeProject.category}</span>
              <h3>{activeProject.name}</h3>
              <p className="work-modal-summary">{activeProject.summary}</p>
              <dl className="work-modal-meta">
                <div>
                  <dt>Role</dt>
                  <dd>{activeProject.role}</dd>
                </div>
                <div>
                  <dt>Impact</dt>
                  <dd>{activeProject.impact}</dd>
                </div>
              </dl>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
