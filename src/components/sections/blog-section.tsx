import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";
import { SectionHeading } from "@/components/sections/section-heading";
import { homeArticles } from "@/lib/home-content";

export function BlogSection() {
  return (
    <section id="blog" aria-labelledby="blog-heading" className="relative bg-background">
      <div className="container-page py-20 sm:py-24 lg:py-32">
        <FadeIn inView>
          <SectionHeading
            id="blog-heading"
            eyebrow="Blog"
            title="Sakin, uygulanabilir notlar"
            description="Kısa yazılar; büyük vaatler yok. Sofraya, ritme ve duygulara dair sade duraklar."
          />
        </FadeIn>

        <Stagger
          inView
          delay={0.1}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8"
        >
          {homeArticles.map((article) => (
            <StaggerItem key={article.slug} className="h-full">
              <article className="group flex h-full flex-col rounded-3xl border border-border/50 bg-cream-50/80 p-7 transition-all duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:bg-card hover:shadow-soft">
                <time
                  dateTime={article.date}
                  className="text-xs font-medium tracking-[0.14em] text-sage-600 uppercase"
                >
                  {article.displayDate}
                </time>
                <h3 className="mt-4 font-heading text-2xl font-medium leading-snug">
                  {article.title}
                </h3>
                <p className="mt-3 flex-1 text-muted-foreground">{article.excerpt}</p>
                <Link
                  href={`/#blog`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-sage-700 transition-colors hover:text-foreground"
                >
                  Devamını oku
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
