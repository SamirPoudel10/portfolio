import { createFileRoute } from '@tanstack/react-router'
import { Briefcase, GraduationCap, Users } from 'lucide-react'
import { SupervisionService } from '../lib/services'
import type { Supervision } from '../types/supervision'
import { SectionHeading } from './-components/SectionHeading'

export const Route = createFileRoute('/supervision')({
  loader: () => SupervisionService.getAll(),
  component: SupervisionPage,
})

function SupervisionPage() {
  const supervisions = Route.useLoaderData()
  const graduated = supervisions.filter((s) => s.status_student === 'graduated')
  const ongoing = supervisions.filter((s) => s.status_student === 'ongoing')

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Supervision"
        title="Student supervision"
        description="Thesis and capstone supervision across Bachelor's and Master's programs in computer science and engineering."
      />

      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Total students', value: supervisions.length, icon: Users },
          { label: 'Graduated', value: graduated.length, icon: GraduationCap },
          { label: 'Ongoing', value: ongoing.length, icon: Briefcase },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-5 text-center shadow-sm"
            >
              <Icon className="mx-auto h-5 w-5 text-primary" />
              <p className="mt-2 text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          )
        })}
      </div>

      {ongoing.length > 0 ? (
        <section className="mb-12">
          <h2 className="mb-6 text-xl font-bold text-foreground">Current students</h2>
          <div className="space-y-4">
            {ongoing.map((student) => (
              <SupervisionCard key={student.documentId} student={student} />
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <h2 className="mb-6 text-xl font-bold text-foreground">Alumni</h2>
        <div className="space-y-4">
          {graduated.map((student) => (
            <SupervisionCard key={student.documentId} student={student} />
          ))}
        </div>
      </section>
    </div>
  )
}

function SupervisionCard({ student }: { student: Supervision }) {
  return (
    <article className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
              {student.degreeLevel}
            </span>
            <span className="rounded-full bg-muted px-3 py-0.5 text-xs font-medium text-muted-foreground">
              {student.role}
            </span>
            <span
              className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                student.status_student === 'ongoing'
                  ? 'bg-accent/15 text-accent'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {student.status_student}
            </span>
          </div>

          <h3 className="mt-3 font-bold text-foreground">{student.studentName}</h3>
          <p className="mt-1 text-sm font-medium text-foreground">{student.thesisTitle}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {student.startYear} — {student.endYear}
          </p>
        </div>

        {student.currentPosition ? (
          <div className="shrink-0 rounded-lg border border-border bg-muted/30 px-4 py-3 text-right sm:max-w-xs">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Current position</p>
            <p className="mt-1 text-sm font-medium text-foreground">{student.currentPosition}</p>
          </div>
        ) : null}
      </div>
    </article>
  )
}
