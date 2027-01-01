"use client";

import { useId, type FormEvent } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { contentGap, headingGap } from "@/components/ui/spacing";

const CONTACT_EMAIL = "caseit@sfu.ca";

const fieldClass =
  "w-full rounded bg-grey-100 px-[11px] py-2 font-dinText text-base leading-[1.25] text-black placeholder:text-grey-300 transition-shadow duration-200 ease-[cubic-bezier(0,0,0.2,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#be3b35]";

const labelClass = "font-din text-lg font-medium leading-[1.2] text-white";

// TODO(contact-form): no backend exists yet. Until one is wired up, submitting
// opens the visitor's own mail client with a pre-filled draft to CONTACT_EMAIL.
// Nothing is sent from the site itself.
export default function ContactForm() {
  const id = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `CaseIT website message${name ? ` from ${name}` : ""}`;
    const body = `${message}\n\n${name}${email ? `\n${email}` : ""}`.trim();
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="flex h-full flex-col rounded-2xl bg-[#141414] px-6 pb-6 pt-6 text-white md:px-[2.125rem] md:pb-[1.3125rem] md:pt-[1.875rem]"
    >
      <SectionHeading center id={`${id}-title`} variant="h3">
        Send a Message
      </SectionHeading>

      <form className={`${headingGap} flex flex-1 flex-col`} onSubmit={handleSubmit}>
        <div className={`grid ${contentGap} sm:grid-cols-2 sm:gap-x-[0.625rem]`}>
          <div className="flex flex-col gap-2">
            <label className={labelClass} htmlFor={`${id}-name`}>
              Name
            </label>
            <input
              autoComplete="name"
              className={fieldClass}
              id={`${id}-name`}
              name="name"
              placeholder="Name"
              required
              type="text"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className={labelClass} htmlFor={`${id}-email`}>
              Email
            </label>
            <input
              autoComplete="email"
              className={fieldClass}
              id={`${id}-email`}
              name="email"
              placeholder="Email"
              required
              type="email"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-1 flex-col gap-2 md:mt-[1.1875rem]">
          <label className={labelClass} htmlFor={`${id}-message`}>
            Message
          </label>
          <textarea
            className={`${fieldClass} min-h-36 flex-1 resize-y`}
            id={`${id}-message`}
            name="message"
            placeholder="Message"
            required
          />
        </div>

        <div className="mt-6 flex justify-end md:mt-[1.9375rem] md:pr-[0.5625rem]">
          <button
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border-[3px] border-black bg-caseit-red pb-3 pl-10 pr-[39px] pt-[9px] font-din text-lg font-medium leading-[1.2] text-white transition-colors duration-200 ease-[cubic-bezier(0,0,0.2,1)] hover:bg-[#9c2828] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            type="submit"
          >
            Send →
          </button>
        </div>
      </form>
    </section>
  );
}
