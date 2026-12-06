"use client";

import { useRef, useState } from "react";
import styles from "./GetInTouch.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- Content: yahin se edit karo ---------- */
const EYEBROW = "01 / Get in Touch";

const titleLines = ["A conversation", "starts here."];

const introLines = [
  "Send a message or use the confirmed",
  "company contact details below.",
];

const FORM_TITLE = "Send a message";

const OFFICE = {
  label: "Registered Office",
  addressLines: [
    "Registered Office: 500, 5 th Floor, ITL Twin Tower, Netaji Subhash Place, Pitampura, North Delhi, Delhi, 110034",
  ],
  cin: "CIN:L74110DL1987PLC350280",
};

const EMAIL = "info@norfolk.ltd";
const MOBILE = "+91 84908 28229";

/* Form submit yahan POST hota hai (app/api/contact/route.js banana padega) */
const ENDPOINT = "/api/contact";

/* ---------- Form fields: yahin se add / edit karo ----------
   name        : form data me key (API ko isi naam se jaata hai)
   required    : true ho toh khaali chhodne pe error aayega
   errorText   : khaali hone pe error message */
const FIELDS = [
  {
    name: "name",
    label: "Your name",
    type: "text",
    autoComplete: "name",
    placeholder: "Enter your name",
    required: true,
    errorText: "Please enter your name.",
  },
  {
    name: "email",
    label: "Your email",
    type: "email",
    autoComplete: "email",
    placeholder: "Enter your email address",
    required: true,
    errorText: "Please enter your email address.",
  },
  {
    name: "phone",
    label: "Your Phone",
    type: "tel",
    autoComplete: "tel",
    inputMode: "tel",
    placeholder: "Enter your Number",
    required: true,
    errorText: "Please enter your phone number.",
  },
  {
    name: "folio",
    label: "Folio/DP-Client ID (Optional)",
    type: "text",
    autoComplete: "off",
    placeholder: "Enter your ID",
    required: false,
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    autoComplete: "off",
    placeholder: "Investment Query",
    required: true,
    errorText: "Please enter a subject.",
  },
];

const EMPTY = { name: "", email: "", phone: "", folio: "", subject: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// phone: sirf digits, +, space, -, ( ) ; kam se kam 7 digits
const PHONE_RE = /^\+?[\d\s()-]+$/;

const CLIP_HIDDEN = "inset(100% 0% 0% 0% round 2rem)";
const CLIP_FULL = "inset(0% 0% 0% 0% round 2rem)";

const ArrowUpRight = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M2.5 9.5L9.5 2.5M9.5 2.5H3.5M9.5 2.5V8.5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ---------- Sab kuch JSX ke andar: koi CSS file change nahi ---------- */

// Mask (overflow hidden) wrapper: text neeche se upar slide hota hai
const MASK = {
  display: "block",
  overflow: "hidden",
  padding: "0.05em 0 0.16em",
  margin: "-0.05em 0 -0.16em",
};
const MASK_INNER = { display: "block", transformOrigin: "left bottom" };

/* Initial hidden states: SIRF jab motion allowed ho.
   Ye <style> tag isi component ke andar render hota hai, taaki pehle paint pe flash na aaye. */
const PRE_CSS =
  "@media (prefers-reduced-motion: no-preference){" +
  "[data-gt=hide]{opacity:0}" +
  "}";

const GetInTouch = function () {
  const root = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  useGSAP(
    function () {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      const pick = function (sel) {
        return root.current.querySelector(sel);
      };

      mm.add("(prefers-reduced-motion: no-preference)", function () {
        /* ----- A. Header: eyebrow + title (mask lines) + intro ----- */
        gsap.set(q('[data-anim="eyebrow"]'), { y: 12 });
        gsap.set(q('[data-anim="line"]'), { yPercent: 115, rotate: 3, opacity: 1 });
        gsap.set(q('[data-anim="intro"]'), { y: 24 });

        gsap
          .timeline({
            defaults: { ease: "power4.out" },
            scrollTrigger: { trigger: pick('[data-anim="eyebrow"]'), start: "top 90%", once: true },
          })
          .to(q('[data-anim="eyebrow"]'), { opacity: 1, y: 0, duration: 0.8, clearProps: "transform" }, 0)
          .to(
            q('[data-anim="line"]'),
            { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.12, clearProps: "transform" },
            0.15
          )
          .to(
            q('[data-anim="intro"]'),
            { opacity: 1, y: 0, duration: 1.1, clearProps: "transform" },
            0.5
          );

        /* ----- B. Form: heading, fields, button (stagger fade-up) ----- */
        gsap.set(q('[data-anim="fitem"]'), { y: 24 });
        gsap.to(q('[data-anim="fitem"]'), {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: pick('[data-anim="form"]'), start: "top 88%", once: true },
        });

        /* ----- C. Cards: clip reveal -> label -> text ----- */
        gsap.utils.toArray('[data-anim="card"]', root.current).forEach(function (card, i) {
          const cq = gsap.utils.selector(card);
          gsap.set(card, { clipPath: CLIP_HIDDEN });
          gsap
            .timeline({
              scrollTrigger: { trigger: card, start: "top 90%", once: true },
              delay: i * 0.1,
            })
            .to(
              card,
              { opacity: 1, clipPath: CLIP_FULL, duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" },
              0
            )
            .from(
              cq('[data-anim="clabel"]'),
              { opacity: 0, y: 12, duration: 0.8, stagger: 0.1, ease: "power3.out" },
              0.5
            )
            .from(
              cq('[data-anim="ctext"]'),
              { opacity: 0, y: 16, duration: 0.8, stagger: 0.1, ease: "power3.out" },
              0.62
            );
        });
      });

      return function () {
        mm.revert();
      };
    },
    { scope: root }
  );

  /* ---------- Form logic ---------- */
  const onChange = function (e) {
    const { name, value } = e.target;
    setValues(function (v) {
      return { ...v, [name]: value };
    });
    if (errors[name]) {
      setErrors(function (er) {
        return { ...er, [name]: "" };
      });
    }
    if (status === "success" || status === "error") setStatus("idle");
  };

  const validate = function () {
    const next = {};

    // required fields khaali na hon
    FIELDS.forEach(function (field) {
      if (field.required && !values[field.name].trim()) next[field.name] = field.errorText;
    });

    const email = values.email.trim();
    if (email && !EMAIL_RE.test(email)) next.email = "Please enter a valid email address.";

    const phone = values.phone.trim();
    if (phone && (!PHONE_RE.test(phone) || phone.replace(/\D/g, "").length < 7)) {
      next.phone = "Please enter a valid phone number.";
    }

    return next;
  };

  const onSubmit = async function (e) {
    e.preventDefault();
    if (status === "sending") return;

    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          folio: values.folio.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setValues(EMPTY);
      setStatus("success");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section
      ref={root}
      className={styles.section}
      id="contact"
      aria-labelledby="contact-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: PRE_CSS }} />

      <div className={styles.inner}>
        <p className={styles.eyebrow} data-anim="eyebrow" data-gt="hide">
          {EYEBROW}
        </p>

        {/* ---------- Title + side paragraph ---------- */}
        <div className={styles.top}>
          <h1 id="contact-heading" className={styles.title}>
            {titleLines.map(function (line) {
              return (
                <span key={line} style={MASK}>
                  <span style={MASK_INNER} data-anim="line" data-gt="hide">
                    {line}
                  </span>
                </span>
              );
            })}
          </h1>

          <p className={styles.intro} data-anim="intro" data-gt="hide">
            {introLines.map(function (line) {
              return (
                <span key={line} className={styles.introLine}>
                  {line}
                </span>
              );
            })}
          </p>
        </div>

        {/* ---------- Form (left) + cards (right) ---------- */}
        <div className={styles.grid}>
          <form
            className={styles.form}
            data-anim="form"
            onSubmit={onSubmit}
            noValidate
          >
            <h2 className={styles.formTitle} data-anim="fitem" data-gt="hide">
              {FORM_TITLE}
            </h2>

            <div className={styles.fields}>
              {/* Name, Email, Phone, Folio, Subject (FIELDS list se) */}
              {FIELDS.map(function (field) {
                const id = "contact-" + field.name;
                const error = errors[field.name];
                return (
                  <div key={field.name} className={styles.field} data-anim="fitem" data-gt="hide">
                    <label className={styles.label} htmlFor={id}>
                      {field.label}
                    </label>
                    <input
                      id={id}
                      name={field.name}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      inputMode={field.inputMode}
                      className={`${styles.input} ${error ? styles.invalid : ""}`}
                      placeholder={field.placeholder}
                      value={values[field.name]}
                      onChange={onChange}
                      required={field.required}
                      aria-invalid={error ? "true" : "false"}
                      aria-describedby={error ? id + "-error" : undefined}
                    />
                    {error && (
                      <p id={id + "-error"} className={styles.error} role="alert">
                        {error}
                      </p>
                    )}
                  </div>
                );
              })}

              {/* Message */}
              <div
                className={`${styles.field} ${styles.fieldLarge}`}
                data-anim="fitem"
                data-gt="hide"
              >
                <label
                  className={`${styles.label} ${styles.labelLarge}`}
                  htmlFor="contact-message"
                >
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={`${styles.input} ${styles.textarea}`}
                  placeholder="How can we help?"
                  value={values.message}
                  onChange={onChange}
                />
              </div>
            </div>

            <div className={styles.actions} data-anim="fitem" data-gt="hide">
              <button
                type="submit"
                className={styles.submit}
                disabled={status === "sending"}
              >
                <span>{status === "sending" ? "Sending..." : "Submit message"}</span>
                <span className={styles.arrow} aria-hidden="true">
                  <span className={styles.arrowOut}>
                    <ArrowUpRight />
                  </span>
                  <span className={styles.arrowIn}>
                    <ArrowUpRight />
                  </span>
                </span>
              </button>

              <p className={styles.status} role="status" aria-live="polite">
                {status === "success" &&
                  "Thank you. Your message has been sent. We will get back to you soon."}
                {status === "error" &&
                  "Something went wrong. Please try again or email us directly."}
              </p>
            </div>
          </form>

          <div className={styles.cards}>
            {/* Registered office (lime) */}
            {/* <div className={`${styles.card} ${styles.office}`} data-anim="card" data-gt="hide">
              <p className={styles.cardLabel} data-anim="clabel">
                {OFFICE.label}
              </p>
              <address className={styles.address} data-anim="ctext">
                {OFFICE.addressLines.map(function (line) {
                  return (
                    <span key={line} className={styles.addressLine}>
                      {line}
                    </span>
                  );
                })}
              </address>
              <p className={styles.cin} data-anim="ctext">
                {OFFICE.cin}
              </p>
            </div> */}

            {/* Email + mobile (dark) */}
            <div className={`${styles.card} ${styles.contact}`} data-anim="card" data-gt="hide">
              <div className={styles.group}>
                <p className={`${styles.cardLabel} ${styles.limeLabel}`} data-anim="clabel">
                  Email
                </p>
                <a
                  href={"mailto:" + EMAIL}
                  className={styles.value}
                  data-anim="ctext"
                >
                  {EMAIL}
                </a>
              </div>

              <div className={styles.group}>
                <p className={`${styles.cardLabel} ${styles.limeLabel}`} data-anim="clabel">
                  Mobile
                </p>
                <a
                  href={"tel:" + MOBILE}
                  className={styles.value}
                  data-anim="ctext"
                >
                  {MOBILE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;