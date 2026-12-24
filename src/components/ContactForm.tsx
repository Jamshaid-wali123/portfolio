"use client";

const field =
  "mt-2 w-full rounded-xl border border-line bg-night px-4 py-3 text-frost placeholder:text-haze/60 focus:border-mint focus:outline-none";

/** Opens the visitor's email app with the message filled in. No server needed. */
export default function ContactForm({ email }: { email: string }) {
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject")));
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={send} className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="font-medium">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="font-medium">
          Subject
          <input name="subject" required placeholder="Internship opening" className={field} />
        </label>
      </div>
      <label className="mt-5 block font-medium">
        Message
        <textarea name="message" required rows={5} className={`${field} resize-y`} />
      </label>
      <button
        type="submit"
        className="mt-5 w-full rounded-full bg-gradient-accent px-7 py-3.5 font-semibold text-night transition-[filter] hover:brightness-110"
      >
        Write in email app
      </button>
      <p className="mt-3 text-center text-sm text-haze">
        Opens your email app with this message ready to send.
      </p>
    </form>
  );
}
