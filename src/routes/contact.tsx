import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Clipboard, Mail, MessageCircle, Phone } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageIntro, PortfolioShell } from "@/components/portfolio-site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | James Njoroge" },
      {
        name: "description",
        content:
          "Contact James Njoroge in Kenya by WhatsApp, phone or email, or prepare a project or call request.",
      },
      { property: "og:title", content: "Contact | James Njoroge" },
      {
        property: "og:description",
        content: "Start a conversation about your next digital project.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

type RequestKind = "Send a message" | "Book a call";

type MessageDraft = {
  body: string;
  subject: string;
};

function localDateString() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function buildMessageDraft(data: FormData): MessageDraft {
  const kind = String(data.get("kind") ?? "Send a message") as RequestKind;
  const name = String(data.get("name") ?? "").trim();
  const reply = String(data.get("reply") ?? "").trim();
  const service = String(data.get("service") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  const day = String(data.get("day") ?? "").trim();
  const time = String(data.get("time") ?? "").trim();

  let body = `Hello James, my name is ${name}.\nService: ${service}\n`;
  if (kind === "Book a call") {
    body += `I would like to book a call${day ? ` on ${day}` : ""}${time ? ` at ${time} EAT` : ""}.\n`;
  }
  body += `${message}\nYou can reach me on ${reply}.`;

  return { body, subject: `${kind}: ${service}` };
}

function ContactPage() {
  const [requestKind, setRequestKind] = useState<RequestKind>("Send a message");
  const [minimumDate, setMinimumDate] = useState("");
  const [draft, setDraft] = useState<MessageDraft | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const draftRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMinimumDate(localDateString());
  }, []);

  useEffect(() => {
    if (draft) draftRef.current?.focus();
  }, [draft]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDraft(buildMessageDraft(new FormData(event.currentTarget)));
    setCopied(false);
    setCopyError(false);
  }

  async function copyDraft() {
    if (!draft) return;
    try {
      if (!navigator.clipboard) throw new Error("Clipboard access is unavailable");
      await navigator.clipboard.writeText(draft.body);
      setCopied(true);
      setCopyError(false);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  }

  const whatsappUrl = draft
    ? `https://wa.me/254704116291?text=${encodeURIComponent(draft.body)}`
    : undefined;
  const emailUrl = draft
    ? `mailto:jamesnjorogetech@gmail.com?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`
    : undefined;

  return (
    <PortfolioShell>
      <PageIntro
        description="Tell me what you need, or get in touch directly. For calls, I’ll confirm the time with you."
        kicker="Contact"
        title="Let’s talk"
      />
      <section className="site-section">
        <div className="site-container contact-grid">
          <aside>
            <p className="eyebrow">Reach me directly</p>
            <div className="contact-methods">
              <div className="contact-method">
                <strong>
                  <MessageCircle aria-hidden="true" size={17} /> WhatsApp
                </strong>
                <a href="https://wa.me/254704116291" rel="noreferrer" target="_blank">
                  +254 704 116291
                </a>
              </div>
              <div className="contact-method">
                <strong>
                  <Phone aria-hidden="true" size={17} /> Phone
                </strong>
                <a href="tel:+254704116291">+254 704 116291</a>
              </div>
              <div className="contact-method">
                <strong>
                  <Mail aria-hidden="true" size={17} /> Email
                </strong>
                <a href="mailto:jamesnjorogetech@gmail.com">jamesnjorogetech@gmail.com</a>
              </div>
              <div className="contact-method">
                <strong>Location</strong>
                <span>Kenya · East Africa Time</span>
              </div>
            </div>
            <p className="muted-copy">
              Complete the form to prepare a message, then choose whether to send it by WhatsApp or
              email.
            </p>
          </aside>

          <div className="contact-form-panel">
            <form className="contact-form" onChange={() => setDraft(null)} onSubmit={handleSubmit}>
              <fieldset>
                <legend>I want to</legend>
                <div className="request-options">
                  <label className="request-option">
                    <input
                      checked={requestKind === "Send a message"}
                      name="kind"
                      onChange={() => setRequestKind("Send a message")}
                      type="radio"
                      value="Send a message"
                    />
                    <Mail aria-hidden="true" size={17} /> Send a message
                  </label>
                  <label className="request-option">
                    <input
                      checked={requestKind === "Book a call"}
                      name="kind"
                      onChange={() => setRequestKind("Book a call")}
                      type="radio"
                      value="Book a call"
                    />
                    <Phone aria-hidden="true" size={17} /> Book a call
                  </label>
                </div>
              </fieldset>

              <div className="form-fields-grid">
                <label className="field-label">
                  Your name
                  <input autoComplete="name" name="name" required />
                </label>
                <label className="field-label">
                  Your phone or email
                  <input autoComplete="on" name="reply" required />
                </label>
              </div>

              <label className="field-label">
                Service you need
                <select name="service">
                  <option>Web design and software</option>
                  <option>SEO, GEO, AEO and Google Business Profile</option>
                  <option>AI integration and automation</option>
                  <option>Data analytics and visualisation</option>
                  <option>Something else</option>
                </select>
              </label>

              {requestKind === "Book a call" ? (
                <div className="form-fields-grid">
                  <label className="field-label">
                    Preferred day
                    <input min={minimumDate} name="day" type="date" />
                  </label>
                  <label className="field-label">
                    Preferred time (East Africa Time)
                    <input name="time" type="time" />
                  </label>
                </div>
              ) : null}

              <label className="field-label">
                Tell me about your project
                <textarea
                  name="message"
                  placeholder="What do you need, and by when?"
                  required
                  rows={5}
                />
              </label>

              <Button className="action-button button-primary" size="lg" type="submit">
                Prepare message <ArrowUpRight aria-hidden="true" />
              </Button>
            </form>

            {draft ? (
              <div
                aria-live="polite"
                className="draft-panel"
                ref={draftRef}
                role="region"
                tabIndex={-1}
              >
                <div>
                  <h3 id="message-ready-title">Your message is ready</h3>
                  <p className="muted-copy">It has not been sent. Choose where to send it.</p>
                </div>
                <p className="draft-text">{draft.body}</p>
                <div className="page-actions">
                  <Button asChild className="action-button button-primary" size="lg">
                    <a href={whatsappUrl} rel="noreferrer" target="_blank">
                      Send on WhatsApp <ArrowUpRight aria-hidden="true" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    className="action-button button-outline"
                    size="lg"
                    variant="outline"
                  >
                    <a href={emailUrl}>
                      Send by email <ArrowUpRight aria-hidden="true" />
                    </a>
                  </Button>
                  <Button
                    className="action-button button-outline"
                    onClick={copyDraft}
                    size="lg"
                    type="button"
                    variant="outline"
                  >
                    {copied ? <Check aria-hidden="true" /> : <Clipboard aria-hidden="true" />}
                    {copied ? "Copied" : "Copy text"}
                  </Button>
                </div>
                {copyError ? (
                  <p className="muted-copy">
                    Copying is unavailable in this browser. You can select the message text above.
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </PortfolioShell>
  );
}
