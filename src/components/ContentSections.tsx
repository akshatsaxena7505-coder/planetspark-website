import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { confidenceMoments, courses, faqs, lessonSteps } from "../data/homepage";
import Reveal from "./Reveal";

export function ConfidenceSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="confidence-section container" id="confidence">
      <Reveal className="confidence-copy">
        <p className="eyebrow">Where confidence starts</p>
        <h2 className="section-title">
          They know the answer.
          <span className="section-title__script">Let's help them say it.</span>
        </h2>
        <p className="section-copy">
          That first raised hand, a story told in their own words, a conversation in
          English. These are moments your child can practise for.
        </p>
      </Reveal>

      <div className="confidence-moments">
        {confidenceMoments.map((moment, index) => (
          <Reveal delay={index * 0.08} key={moment.title}>
            <motion.div
              className={`confidence-moment confidence-moment--${moment.tone}`}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.2 }}
            >
              <span className="confidence-moment__tag">{moment.label}</span>
              <div className="confidence-moment__text">
                <h3>{moment.title}</h3>
                <p>{moment.copy}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CoursesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="courses-section" id="courses">
      <div className="container">
        <div className="courses-intro">
          <Reveal>
            <p className="eyebrow">Explore the courses</p>
            <h2 className="section-title">What would they love to learn?</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-copy">
              Start with the skill they'd like to practise. The free trial can help
              you find the right level.
            </p>
          </Reveal>
        </div>

        <div className="course-grid">
          {courses.map((course, index) => (
            <Reveal delay={index * 0.06} key={course.title}>
              <motion.a
                className={`course-card course-card--${course.tone}`}
                href="#trial"
                whileHover={reduceMotion ? undefined : { y: -7, scale: 1.012 }}
                whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                aria-label={`${course.title}, ${course.age}. Book a free trial.`}
              >
                <span className="course-card__topline">
                  <span className="course-card__category">{course.category}</span>
                  <span className="course-card__age">{course.age}</span>
                </span>
                <span className="course-card__title">{course.title}</span>
                <span className="course-card__copy">{course.copy}</span>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LessonSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="lesson-section container" id="lesson">
      <Reveal className="lesson-heading">
        <p className="eyebrow">Inside a live class</p>
        <h2 className="section-title">What happens in a 1:1 lesson?</h2>
        <p className="section-copy">
          A teacher gives your child time to think, practise and try again.
        </p>
      </Reveal>

      <div className="lesson-content">
        <Reveal className="lesson-prompt-wrap">
          <div className="lesson-prompt">
            <span className="lesson-prompt__label">Try this at home</span>
            <blockquote>"Teach me how to play your favourite game."</blockquote>
            <p>
              Ask what a new player should do first, then let your child explain
              the next step.
            </p>
          </div>
        </Reveal>

        <div className="lesson-steps">
          {lessonSteps.map((step, index) => (
            <Reveal delay={index * 0.06} key={step.title}>
              <motion.div
                className="lesson-step"
                whileHover={reduceMotion ? undefined : { x: 4 }}
                transition={{ duration: 0.18 }}
              >
                <span className="lesson-step__number">0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section className="faq-section" id="faq">
      <div className="faq-layout container">
        <Reveal className="faq-heading">
          <p className="eyebrow">Parent FAQ</p>
          <h2 className="section-title">
            Good to know
            <span className="section-title__script">before you book.</span>
          </h2>
        </Reveal>

        <Reveal className="faq-panel-wrap" delay={0.08}>
          <div className="faq-panel">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const questionId = `faq-question-${index + 1}`;
              const answerId = `faq-answer-${index + 1}`;

              return (
                <div className={`faq-item${isOpen ? " is-open" : ""}`} key={faq.question}>
                  <button
                    className="faq-item__trigger"
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="faq-item__number">0{index + 1}</span>
                    <span className="faq-item__question">{faq.question}</span>
                    <motion.span
                      className="faq-item__icon"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.22 }}
                      aria-hidden="true"
                    >
                      <Plus size={18} strokeWidth={1.8} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="faq-item__answer-wrap"
                        id={answerId}
                        role="region"
                        aria-labelledby={questionId}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeInOut" }}
                      >
                        <p className="faq-item__answer">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}