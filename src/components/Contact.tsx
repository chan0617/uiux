import { motion } from 'motion/react'

export default function Contact() {
  const year = new Date().getFullYear()

  return (
    <section className="contact" id="contact">
      <div className="contact-banner">
        <div className="container contact-banner-inner">
          <motion.span
            className="eyebrow eyebrow-light"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5 }}
          >
            Contact
          </motion.span>
          <motion.h2
            className="contact-headline"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          >
            함께 일할 팀을 찾고 있습니다
          </motion.h2>

          <motion.a
            href="#"
            className="resume-btn"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            이력서 다운로드
          </motion.a>
        </div>
      </div>

      <div className="container contact-cards">
        <motion.a
          href="mailto:hello@chanmi.design"
          className="contact-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="contact-card-label">Email</span>
          <span className="contact-card-value">hello@chanmi.design</span>
        </motion.a>
        <motion.a
          href="tel:+821000000000"
          className="contact-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <span className="contact-card-label">Phone</span>
          <span className="contact-card-value">+82 10-0000-0000</span>
        </motion.a>
      </div>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {year} Chanmi Kim. All rights reserved.</span>
          <span>GRAPHIC &amp; UIUX DESIGNER</span>
        </div>
      </footer>
    </section>
  )
}
