import ProjectCard from './ProjectCard'
import { featuredProjects } from '../lib/projects.js'

interface FeaturedProjectsProps {
  id?: string
}

export default function FeaturedProjects(props: FeaturedProjectsProps) {
  return (
    <div id={props.id} className="flex items-center py-28">
      {/* Content */}
      <div className="display mx-auto flex w-full max-w-screen-xl flex-col items-center gap-12 px-6">
        <div className="flex max-w-2xl flex-col gap-6 lg:text-center">
          <h2 className="text-gradient text-xl font-bold md:text-2xl  ">
            FEATURED PROJECTS
          </h2>
          <p className=" text-4xl font-bold text-neutral-900 md:text-6xl ">
            Tools I've built and the problems they solved.
          </p>
        </div>

        {/* featured projects */}
        <ul className="grid w-full gap-8">
          {featuredProjects.map((featuredProject, i) => {
            return (
              <ProjectCard
                key={featuredProject.title}
                project={featuredProject}
                reversed={i % 2 === 0}
              />
            )
          })}
        </ul>
      </div>
    </div>
  )
}
