import { courseName, reviewUrl } from '../data/course'

export function CourseLink({ part }: { part: number }) {
  return (
    <a
      className="course-link"
      target="_blank"
      href={reviewUrl(part)}
      rel="noopener noreferrer"
      title={courseName + ' · 第 ' + part + ' 集（B 站）'}
    >
      黑马 2023 · P{part}
    </a>
  )
}
