"use client";

import { useState, type FormEvent } from "react";

const field =
  "w-full rounded-md border border-[#cfd3da] bg-white px-2.5 py-[9px] text-[11.5px] font-medium text-navy transition focus:border-brand focus:shadow-[0_0_0_3px_rgba(242,138,46,0.2)] focus:outline-none";
const label = "mb-[5px] block text-[10.5px] font-semibold";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  // Wire this to your own endpoint or server action.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-line bg-white p-5 pb-[22px] shadow-[0_12px_36px_rgba(14,22,38,0.07)]">
      <div className="grid gap-3 min-[541px]:grid-cols-2">
        <div className="mb-3 min-w-0">
          <label className={label} htmlFor="name">Name</label>
          <input id="name" name="name" autoComplete="name" className={field} />
        </div>
        <div className="mb-3 min-w-0">
          <label className={label} htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" className={field} />
        </div>
      </div>
      <div className="mb-3">
        <label className={label} htmlFor="role">I am enquiring as</label>
        <select id="role" name="role" className={field}>
          <option>An investor or developer</option>
          <option>A school group or operator</option>
          <option>A government or regulator</option>
          <option>Other</option>
        </select>
      </div>
      <div className="mb-3">
        <label className={label} htmlFor="message">Message</label>
        <textarea id="message" name="message" className={`${field} h-16 resize-y`} />
      </div>
      <button type="submit" className="w-full rounded-md bg-brand p-3 text-[11.5px] font-semibold text-navy transition duration-250 ease-soft hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[0_8px_20px_rgba(242,138,46,0.35)]">
        Send message →
      </button>
      {sent && (
        <p role="status" className="mt-2.5 text-[11.5px] font-semibold text-[#8a3d05]">
          Thank you. Please also email solutions@bbd.ae so we can reply.
        </p>
      )}
    </form>
  );
}
