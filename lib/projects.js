// Case studies shown in the Featured Projects section.
// imageURL / imageAlt are optional; add them once screenshots, diagrams or renders exist.
export const featuredProjects = [
  {
    title: 'DevTools Escalation Extension',
    techStack: ['chrome extension', 'devtools api', 'javascript', 'debugging'],
    problem:
      'Escalations were slowed down by back-and-forth over missing logs and hidden IDs.',
    built:
      'A Chrome extension that lived in the DevTools panel. It read the user token, grabbed information from the page, and packaged logs and API call details into one bundle for engineering. It also exposed hidden IDs used to debug automations, plus a suite of other debugging tools.',
    result:
      'Cut bug creation from 30 minutes to 5 across a 30-person support team, saving roughly 150 hours a week.',
  },
  {
    title: 'Renewal Risk AI Agent',
    techStack: ['ai agents', 'zendesk', 'salesforce', 'automation'],
    problem:
      'Enterprise accounts often went untouched until a month before renewal, which was too late to fix real problems.',
    built:
      'An AI agent that scanned over 850 accounts weekly using Zendesk and Salesforce data. It checked accounts at the six- and three-month marks before renewal, flagging risks like low seat utilisation, lack of CSM engagement, CSM turnover and champion changes.',
    result:
      'With four engineers and 1 to 2 hours per manual review, covering 850 accounts by hand was impossible. The agent screened them all weekly and surfaced the roughly 10 that needed attention, so the team spent its time where it mattered.',
  },
  {
    title: 'Cyclone: Semi-Auto HPA Nerf Blaster',
    techStack: ['cad', 'embedded hardware', 'pneumatics', 'testing'],
    problem:
      'No reliable, consistent semi-auto HPA Nerf blaster existed. Most swung wildly between 150 and 300 FPS.',
    built:
      "I taught myself CAD, embedded hardware and pneumatics from scratch, then designed Cyclone. Building on Roboman's Cosmic Nomad dump tank, I tested why HPA shots were so inconsistent. HPA delivers a short, violent burst of air, unlike the long, gradual push of a spring blaster, so air blows past the dart. I added an expansion chamber that acts as an air spring and smooths that impulse.",
    result:
      'A standard deviation of about 2 FPS, proven over roughly 5,000 test darts.',
  },
]
