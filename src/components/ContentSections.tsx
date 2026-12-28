import { useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { confidenceMoments, courses, faqs, lessonSteps } from "../data/homepage";
import { useCanHover } from "../utils/useCanHover";
import { CardMonkey } from "./MonkeyBuddy";
import Reveal from "./Reveal";

const preventAction = (event: MouseEvent<HTMLElement>) => {
  event.preventDefault();
};

const cardMotionProfiles = [
  {
    hover: { y: -9, scale: 1.022, rotate: -1.1 },
    badgeHover: { y: -1, scale: 1.04, rotate: -1.5 },
    spring: { type: "spring" as const, stiffness: 280, damping: 20, mass: 0.85 },
  },
  {
    hover: { y: -8, scale: 1.018, rotate: 1.2 },
    badgeHover: { y: -2, scale: 1.03, rotate: 2 },
    spring: { type: "spring" as const, stiffness: 265, damping: 19, mass: 0.88 },
  },
  {
    hover: { y: -10, scale: 1.024, rotate: -1.4 },
    badgeHover: { y: -1, scale: 1.06, rotate: -2 },
    spring: { type: "spring" as const, stiffness: 295, damping: 18, mass: 0.82 },
  },
  {
    hover: { y: -8, scale: 1.02, rotate: 1.0 },
    badgeHover: { y: -2, scale: 1.05, rotate: 1.2 },
    spring: { type: "spring" as const, stiffness: 270, damping: 21, mass: 0.86 },
  },
];

export function ConfidenceSection() {
  const reduceMotion = useReducedMotion();
  const canHover = useCanHover();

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
              whileHover={reduceMotion || !canHover ? undefined : { y: -3 }}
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
  const canHover = useCanHover();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const enableHoverMotion = canHover && !reduceMotion;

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
          {courses.map((course, index) => {
            const profile = cardMotionProfiles[index % cardMotionProfiles.length];
            const isHovered = enableHoverMotion && hoveredIndex === index;

            return (
              <Reveal delay={index * 0.06} key={course.title}>
                <motion.a
                  className={`course-card course-card--${course.tone}`}
                  role="link"
                  tabIndex={0}
                  aria-disabled="true"
                  onClick={preventAction}
                  onMouseEnter={() => {
                    if (enableHoverMotion) setHoveredIndex(index);
                  }}
                  onMouseLeave={() => setHoveredIndex(null)}
                  animate={isHovered ? profile.hover : { y: 0, scale: 1, rotate: 0 }}
                  transition={reduceMotion ? { duration: 0 } : profile.spring}
                  aria-label={`${course.title}, ${course.age}.`}
                >
                  <span className="course-card__topline">
                    <span className="course-card__category">{course.category}</span>
                    <motion.span
                      className="course-card__age"
                      animate={
                        isHovered
                          ? profile.badgeHover
                          : { y: 0, scale: 1, rotate: 0 }
                      }
                      transition={reduceMotion ? { duration: 0 } : profile.spring}
                    >
                      {course.age}
                    </motion.span>
                  </span>
                  <span className="course-card__title">{course.title}</span>
                  <span className="course-card__copy">{course.copy}</span>
                  {index === 0 && <CardMonkey active={isHovered} />}
                </motion.a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LessonSection() {
  const reduceMotion = useReducedMotion();
  const canHover = useCanHover();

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
                whileHover={reduceMotion || !canHover ? undefined : { x: 4 }}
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
              const questionId = `faq-question-${index + 1}`;

              return (
                <div className="faq-item" key={faq.question}>
                  <button
                    className="faq-item__trigger"
                    id={questionId}
                    type="button"
                    aria-expanded={false}
                    aria-disabled="true"
                    onClick={preventAction}
                  >
                    <span className="faq-item__number">0{index + 1}</span>
                    <span className="faq-item__question">{faq.question}</span>
                    <span className="faq-item__icon" aria-hidden="true">
                      <Plus size={18} strokeWidth={1.8} />
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}