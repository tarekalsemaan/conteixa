"use client";

const faqs = [
  {
    question: "What is Conteixa?",
    answer:
      "Conteixa is an AI content workspace that helps businesses create social media posts, captions, and hashtags while keeping every piece of content aligned with their brand.",
  },
  {
    question: "Which platforms does Conteixa support?",
    answer:
      "Conteixa generates content for Instagram, Facebook, LinkedIn, and X. Support for additional platforms will be added over time.",
  },
  {
    question: "Can I use Conteixa for free?",
    answer:
      "Yes. The Free plan includes 5 AI generations every month so you can explore the platform before upgrading.",
  },
  {
    question: "What happens when I reach my monthly limit?",
    answer:
      "You can upgrade at any time to continue generating content immediately, or wait until your monthly quota resets.",
  },
  {
    question: "Can I save generated content?",
    answer:
      "Absolutely. Every generated post can be saved, searched, edited, duplicated, and reused whenever you need it.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes. You can cancel whenever you like. Your subscription remains active until the end of the current billing period.",
  },
  {
    question: "Does Conteixa generate images?",
    answer:
      "Image generation is currently in development and will be available in a future update.",
  },
  {
    question: "Is my business information private?",
    answer:
      "Yes. Every account has its own secure workspace. Your brand profile, generated posts, and saved content remain private.",
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-white/10 bg-[#090909] px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-orange-400">
            Frequently Asked Questions
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Everything you need to know
            <span className="block text-orange-400">
              before getting started
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-400">
            Learn how Conteixa works, what each plan includes, and how your
            content is managed.
          </p>
        </div>

        <div className="mt-16 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-white/10 bg-[#141414] p-6 transition duration-300 hover:border-orange-500/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                <span className="text-lg font-semibold text-white">
                  {faq.question}
                </span>

                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-orange-400 transition-transform duration-300 group-open:rotate-45">
                  +
                </div>
              </summary>

              <p className="mt-5 leading-8 text-zinc-400">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}