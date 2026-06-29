"use client";

import { FormEvent, useState } from "react";
import { content, interestAreas, Locale } from "../content";

export function ContactForm({ locale }: { locale: Locale }) {
  const [submitted, setSubmitted] = useState(false);
  const labels = content[locale].contact.labels;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: Connect this frontend form to Cloudflare Pages Functions or a form provider.
    setSubmitted(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>{labels.name}</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>{labels.company}</span>
          <input name="company" autoComplete="organization" required />
        </label>
        <label>
          <span>{labels.jobTitle}</span>
          <input name="jobTitle" autoComplete="organization-title" />
        </label>
        <label>
          <span>{labels.email}</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span>{labels.phone}</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          <span>{labels.interest}</span>
          <select name="interest" required defaultValue="">
            <option value="" disabled />
            {interestAreas.map((area) => (
              <option value={area} key={area}>
                {area}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>{labels.preferredLanguage}</span>
          <select name="preferredLanguage" required defaultValue={locale}>
            <option value="zh-TW">繁中</option>
            <option value="en">EN</option>
          </select>
        </label>
        <label className="message-field">
          <span>{labels.message}</span>
          <textarea name="message" rows={6} required />
        </label>
      </div>
      <button className="button primary" type="submit">
        {labels.submit}
      </button>
      {submitted ? <p className="form-success">{labels.success}</p> : null}
    </form>
  );
}
