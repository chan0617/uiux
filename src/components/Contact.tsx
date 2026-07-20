import { motion } from 'motion/react'

export default function Contact() {
  const year = new Date().getFullYear()

  return (
    <section className="contact" id="contact">
      <div className="container contact-inner">
        <motion.span
          className="eyebrow"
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
          함께 만들고 싶은 프로젝트가 있다면
          <br />
          편하게 연락 주세요.
        </motion.h2>

        <motion.div
          className="contact-links"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
        >
          <a href="mailto:hello@chanmi.design" className="contact-cta">
            hello@chanmi.design
          </a>
          <a href="tel:+821000000000" className="contact-phone">
            +82 10-0000-0000
          </a>
        </motion.div>
      </div>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {year} Chanmi Kim. All rights reserved.</span>
          <span>Graphic &amp; Brand Designer</span>
        </div>
      </footer>
    </section>
  )
}
