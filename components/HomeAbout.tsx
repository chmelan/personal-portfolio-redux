import Image from 'next/image'

export default function HomeAbout() {
  return (
    <div className=" flex items-center py-28" id="about">
      {/* Content */}
      <div className="mx-auto w-full max-w-screen-xl px-6">
        <div className="grid items-end gap-6 md:grid-cols-12">
          <div className=" col-span-7 flex flex-col gap-6 ">
            <h2 className="text-gradient text-xl font-bold md:text-2xl  ">
              ABOUT ME
            </h2>
            <p className=" text-4xl font-bold text-neutral-900 md:text-6xl ">
              I'm a roadie turned support engineer.
            </p>
          </div>
          <div className="col-span-5 flex flex-col gap-6">
            <p className=" text-xl text-neutral-700 md:text-2xl ">
              I started out as a roadie, spending seven years in entertainment
              before teaching myself to code. I built websites and internal
              systems at an agency, then joined ClickUp, where I became the
              go-to person for SSO, automations and ClickUp AI on enterprise
              escalations. Along the way I kept building, from Zendesk
              automations to an AI agent that monitored over 850 accounts.
            </p>
            <p className=" text-xl text-neutral-700 md:text-2xl ">
              Off the clock, I'm climbing or competing on the best competitive
              Nerf team in the world.
            </p>
          </div>
        </div>

        <ul className="my-16 grid h-[48em] w-full grid-cols-1 gap-4 md:h-[36em] md:grid-cols-12">
          <li className="relative md:col-span-8">
            <Image
              className="h-full w-full rounded-xl object-cover "
              src="/images/IMG-20191010-WA0002.jpg"
              alt="backstage at a Sting concert"
              layout="fill"
            />
          </li>
          <li className="relative md:col-span-4">
            <Image
              className="h-full  w-full rounded-xl object-cover"
              src="/images/nick-chmela-software-developer-hiking.jpg"
              alt="Nick hiking in the wintery woods of Maine"
              layout="fill"
            />
          </li>
        </ul>
      </div>
    </div>
  )
}
