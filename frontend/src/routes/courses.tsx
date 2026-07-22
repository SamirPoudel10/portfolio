import { createFileRoute } from '@tanstack/react-router'
import { BookOpen, Calendar, GraduationCap } from 'lucide-react'
import { CourseService } from '../lib/services'
import { BlocksContentRenderer } from './-components/BlocksContentRenderer'
import { SectionHeading } from './-components/SectionHeading'

export const Route = createFileRoute('/courses')({
  loader: () => CourseService.getAll(),
  component: CoursesPage,
})

function CoursesPage() {
  const courses = Route.useLoaderData()
  const sorted = [...courses].sort((a, b) => b.year - a.year)

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Teaching"
        title="Courses taught"
        description="Graduate and undergraduate courses in electrical circuits, power systems, renewable energy, and control engineering."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {sorted.map((course) => (
          <article
            key={course.documentId}
            className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center gap-2">
              <GraduationCap className="h-4 w-4 text-primary" />
              <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
                {course.level}
              </span>
              {course.isCurrent ? (
                <span className="rounded-full bg-accent/15 px-3 py-0.5 text-xs font-semibold text-accent">
                  Current
                </span>
              ) : null}
            </div>

            <h2 className="mt-3 text-xl font-bold text-foreground">{course.courseName}</h2>
            <p className="mt-1 text-sm font-medium text-muted-foreground">{course.institution}</p>

            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              {course.semester} {course.year}
            </p>

            <BlocksContentRenderer content={course.description} variant="compact" className="mt-4 flex-1" />

            <div className="mt-4">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <BookOpen className="h-3.5 w-3.5" />
                Topics covered
              </p>
              <ul className="flex flex-wrap gap-2">
                {course.topics.map((topic) => (
                  <li
                    key={topic.id}
                    className="rounded-md border border-border bg-muted/50 px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    {topic.label}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
