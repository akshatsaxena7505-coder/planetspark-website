import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

export default function TrialSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="trial-section" id="trial">
      <div className="container">
        <Reveal>
          <div className="trial-panel">
            <div className="trial-copy">
              <p className="eyebrow eyebrow--yellow">Free 1:1 trial</p>
              <h2>
                Let them try it
                <span>for themselves.</span>
              </h2>
              <p>
                Meet a teacher, try a live activity and find out what your child
                can practise next.
              </p>
            </div>

            <div className="trial-form-card">
              <h3>Book a free trial</h3>
              <form onSubmit={handleSubmit} onChange={() => setSubmitted(false)}>
                <label className="form-field">
                  <span>Parent name</span>
                  <input name="parentName" type="text" placeholder="Enter your name" autoComplete="name" required />
                </label>
                <label className="form-field">
                  <span>Phone</span>
                  <span className="phone-control">
                    <span className="phone-control__prefix" aria-hidden="true">+91</span>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="Enter phone number"
                      autoComplete="tel-national"
                      inputMode="tel"
                      pattern="[0-9+() -]{7,}"
                      required
                    />
                  </span>
                </label>
                <label className="form-field">
                  <span>Child's grade</span>
                  <select name="grade" defaultValue="" required>
                    <option value="" disabled>Select grade</option>
                    <option>Kindergarten</option>
                    {Array.from({ length: 12 }, (_, index) => (
                      <option key={index + 1}>Grade {index + 1}</option>
                    ))}
                  </select>
                </label>
                <button className="button trial-submit" type="submit">
                  {submitted ? "Request received" : "Book a free trial"}
                  <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                </button>
                {submitted && (
                  <span className="form-status" role="status" aria-live="polite">
                    Thank you.
                  </span>
                )}
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}