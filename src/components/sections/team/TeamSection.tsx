"use client";

import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Media from "@/components/kit/Media";

export default function TeamSection() {
  const team = [
    {
      name: "Will Robinson",
      role: "Web Developer",
      bio: "Focuses on clean front-end architecture, high-performance 3D visuals, and seamless online booking integrations.",
      imageSrc: "https://img.b2bpic.net/free-photo/businessman-having-videocall-work_23-2148940777.jpg",
      imageAlt: "Businessman having a videocall for work"
    },
    {
      name: "Makena Prince",
      role: "Web Developer",
      bio: "Specializes in sales funnel optimization, Google search positioning, and responsive user experience design.",
      imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-with-busy-schedule-working-laptop-late-night-finish-deadline-concentrated-entrepreneur-home-kitchen-using-notebook-late-hours-evening_482257-12378.jpg",
      imageAlt: "Businesswoman with busy schedule working on laptop late at night to finish deadline. Concentrated entrepreneur in home k"
    }
  ];

  return (
    <section id="team" className="relative py-[var(--section-space)] text-foreground border-t border-foreground/[0.08]">
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-3">
            <div aria-hidden="true" className="h-1.5 w-3 rounded-full bg-accent" />
            <p className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-accent font-medium">
              Dedicated Developers
            </p>
          </div>

          <TwoToneSweepTitle
            title="Meet Our Developers"
            className="text-[length:var(--text-h1)] leading-[1.08] tracking-[var(--heading-tracking)] font-medium"
          />

          <p className="mt-4 max-w-[34rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
            You work directly with dedicated web developers who build, test, and optimize your site from day one.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {team.map((member, idx) => (
            <AppearOnScroll key={member.name} variant="fade" delay={idx * 0.08} className="h-full">
              <article className="kit-card flex h-full flex-col gap-5 p-4">
                <div className="kit-card aspect-[4/3] overflow-hidden rounded-[var(--radius-image)]">
                  <Media
                    src={member.imageSrc}
                    alt={member.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-2 p-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[length:var(--text-h3)] font-medium leading-tight text-foreground">
                      {member.name}
                    </h3>
                    <span className="kit-chip px-2.5 py-0.5 rounded-full text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)]">
                      {member.role}
                    </span>
                  </div>
                  <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground mt-1">
                    {member.bio}
                  </p>
                </div>
              </article>
            </AppearOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
