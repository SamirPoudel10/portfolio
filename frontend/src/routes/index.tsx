import { createFileRoute } from '@tanstack/react-router'
import { ProfileService } from "../lib/services/profileService"
import type { Profile } from "../types/profile"
import { SectionHeading } from "./-components/SectionHeading"
import { BlocksRenderer } from "./-components/blockContentRenderer"
import type { BlocksContent } from "../types/strapiResponse"

export const Route = createFileRoute('/')({
  loader: async () => await ProfileService.getProfile(),
  component: Index,
})

function Index() {
  const profile = Route.useLoaderData();

  // 1. Guard clause: Handle the case where profile is null or loading
  if (!profile) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading or profile not found...</p>
      </div>
    );
  }

  // 2. Now it is safe to access profile.bio
  return (
    <div className="min-h-screen bg-background pt-[var(--nav-h)] lg:grid lg:grid-cols-[340px_1fr]">
      <Sidebar profile={profile} />
      <main className="lg:col-start-2">
        <About bio={profile.bio} />
      </main>
    </div>
  );
}
function Sidebar({ profile }: { profile: Profile }) {
  // Extracting the first location from the array if it exists
  const primaryLocation = profile.location?.[0];

  return (
    <aside className="border-b border-border px-8 py-12 lg:sticky lg:top-[var(--nav-h)] lg:flex lg:h-[calc(100vh-var(--nav-h))] lg:flex-col lg:justify-between lg:border-b-0 lg:border-r lg:py-16">
      <div>
        {/* Updated: using the location component's name or city */}
        {primaryLocation && (
          <p className="font-mono text-xs tracking-widest text-primary uppercase">
            {primaryLocation.city}, {primaryLocation.country}
          </p>
        )}
        
        <h1 className="mt-5 font-serif text-4xl leading-[1.1] text-foreground">{profile.fullName}</h1>
        <p className="mt-2 text-base text-muted-foreground">{profile.title}</p>
        <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">{profile.shortBio}</p>
        
        {/* Updated: using researchInterest (singular as per your schema) */}
        {profile.researchInterest && (
          <div className="mt-6 flex flex-wrap gap-2">
            {profile.researchInterest.map((interest) => (
              <span key={interest.id} className="rounded-full border border-border px-3 py-1 font-mono text-[0.68rem] tracking-wide text-muted-foreground uppercase">
                {interest.label}
              </span>
            ))}
          </div>
        )}
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block rounded-md bg-primary px-5 py-2.5 font-mono text-sm font-medium text-primary-foreground transition-colors hover:bg-accent"
        >
          Get in touch
        </a>
      </div>
      
      <div className="mt-14 flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground lg:mt-0">
        {profile.socialLinks?.map((s, i) => (
          <span key={s.id} className="flex items-center gap-3">
            {i > 0 && <span className="text-border">·</span>}
            <a href={s.url} className="hover:text-foreground">
              {s.platform}
            </a>
          </span>
        ))}
      </div>
    </aside>
  )
}

function About({ bio }: { bio: BlocksContent }) {
  return (
    <section id="about" className="scroll-mt-[var(--nav-h)] px-8 py-20 sm:px-14 lg:py-24">
      <SectionHeading num="01" title="About" />
      <div className="max-w-2xl text-lg text-foreground">
        <BlocksRenderer content={bio} />
      </div>
    </section>
  )
}