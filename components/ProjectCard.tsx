import { FaGithub, FaArrowRight } from 'react-icons/fa'
import Image from 'next/image'

interface ProjectTypes {
  title: string
  techStack: string[]
  problem: string
  built: string
  result: string
  imageURL?: string
  imageAlt?: string
  projectLink?: string
  githubLink?: string
}

interface ProjectCardProps {
  project: ProjectTypes
  reversed?: boolean
}

export default function ProjectCard({ project, reversed }: ProjectCardProps) {
  const hasImage = Boolean(project.imageURL)

  return (
    <li
      className={
        hasImage
          ? 'grid gap-8 md:grid-cols-3 md:items-center md:py-8'
          : 'gradient-background rounded-xl outline-offset-4'
      }
    >
      {hasImage && (
        <div className="gradient-background-opposite relative aspect-square rounded-xl md:col-span-2 md:aspect-auto md:h-full">
          <Image
            src={project.imageURL as string}
            alt={project.imageAlt ?? ''}
            layout="fill"
            objectFit="cover"
          />
        </div>
      )}

      <article
        className={
          hasImage
            ? reversed
              ? 'flex flex-col gap-4 md:row-start-1 md:py-16 md:pr-8'
              : 'flex flex-col gap-4 py-8 md:py-16 md:pl-8'
            : 'flex h-full -translate-x-1 -translate-y-1 flex-col gap-6 rounded-xl bg-white p-6 md:p-10'
        }
      >
        <h3 className="text-2xl font-bold text-neutral-900 md:text-3xl">
          {project.title}
        </h3>
        <p>
          {project.techStack.map((tech, i, techStack) => (
            <span key={tech} className="font-bold text-neutral-600">
              {tech + ' '}
              {techStack.length - 1 === i ? null : (
                <span className="text-neutral-500">• </span>
              )}
            </span>
          ))}
        </p>

        <dl className="grid gap-4 text-base text-neutral-700 md:grid-cols-3 md:gap-8">
          <div className="flex flex-col gap-1">
            <dt className="font-bold uppercase text-neutral-900">Problem</dt>
            <dd>{project.problem}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-bold uppercase text-neutral-900">
              What I built
            </dt>
            <dd>{project.built}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-bold uppercase text-neutral-900">Result</dt>
            <dd>{project.result}</dd>
          </div>
        </dl>

        {(project.projectLink || project.githubLink) && (
          <div className="flex items-center gap-6">
            {project.projectLink && (
              <a
                className="group flex items-center gap-2 text-lg font-semibold text-neutral-900 outline-offset-4"
                href={project.projectLink}
                target="_blank"
                rel="noreferrer"
              >
                View project
                <span className="transition group-hover:translate-x-1">
                  <FaArrowRight />
                </span>
              </a>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center outline-offset-4"
                aria-label="View source code on GitHub"
              >
                <FaGithub className="h-10 w-10 fill-neutral-600 p-1" />
              </a>
            )}
          </div>
        )}
      </article>
    </li>
  )
}
