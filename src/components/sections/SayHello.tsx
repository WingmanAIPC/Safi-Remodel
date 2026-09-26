import Image from "next/image";
import { ApplyButton, ContactForm } from "@/components/forms/ContactForm";
import { ArrowRight, InstagramIcon } from "@/components/ui/Icons";
import { SplitText } from "@/components/ui/SplitText";
import { site } from "@/lib/site";

export function SayHello() {
  return (
    <section id="say-hello" aria-labelledby="hello-title" className="relative bg-white text-teal">
      <div className="wrap grid gap-16 py-24 sm:py-36 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="eyebrow text-burnt" data-reveal>
            (07) Contact &amp; jobs
          </p>
          <SplitText as="h2" id="hello-title" className="display mt-6 text-[clamp(3.4rem,8vw,8rem)]" text="Say *hello*." />
          <p className="mt-8 max-w-md text-lg leading-relaxed text-teal/75" data-reveal>
            You can reach us by calling{" "}
            <a href={site.phoneHref} className="font-medium text-teal underline decoration-tangerine decoration-2 underline-offset-4">
              {site.phone}
            </a>{" "}
            or by sending a message here. We look forward to hearing from you and will get back to you as soon as possible!
          </p>
          <a
            href={site.links.instagram}
            target="_blank"
            rel="noreferrer"
            className="eyebrow mt-6 inline-flex items-center gap-2 transition-colors hover:text-tangerine"
            data-reveal
          >
            <InstagramIcon size={16} /> {site.links.instagramHandle}
          </a>

          <article
            id="jobs"
            aria-labelledby="jobs-title"
            className="mt-14 grid scroll-mt-28 overflow-hidden rounded-[1.5rem] bg-teal text-white sm:grid-cols-[0.85fr_1.15fr]"
            data-reveal
          >
            <div className="relative aspect-[4/3] sm:aspect-auto">
              <Image
                src="/images/ig-hiring.webp"
                alt="Safi hiring post: wine lovers wanted, or just good humans"
                fill
                sizes="(min-width: 1024px) 18vw, (min-width: 640px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col p-7 sm:p-8">
              <p className="eyebrow text-tangerine">Jobs</p>
              <h3 id="jobs-title" className="display mt-3 text-[2.4rem] leading-none">
                Join the <em>team</em>
              </h3>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-white/80">
                We&apos;d love to have you join our team! Feel free to send in your résumé even if you don&apos;t see the
                position you&apos;re looking for listed.
              </p>
              <ApplyButton className="btn btn-tangerine mt-6 self-start">
                <span className="roll">
                  <span>Apply now</span>
                  <span aria-hidden>Apply now</span>
                </span>
                <ArrowRight className="btn-arrow" />
              </ApplyButton>
            </div>
          </article>
        </div>

        <div id="contact" className="scroll-mt-28 lg:col-span-6 lg:col-start-7">
          <div className="rounded-[1.5rem] border border-teal/15 p-6 sm:p-10" data-reveal>
            <h3 className="display text-[2.2rem] leading-none">
              Drop us a <em className="text-tangerine">line</em>
            </h3>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
