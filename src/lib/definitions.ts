
import type { LucideIcon } from 'lucide-react';
import {
  Users,
  CloudFog,
  Package,
  Smile,
  Leaf,
  Droplets,
  Thermometer,
  HeartPulse,
  User,
  GraduationCap,
  Building,
  HandHelping,
  Factory,
  Tractor,
  FlaskConical,
  Globe,
} from 'lucide-react';

export type RoleName =
  | 'Citizen'
  | 'Student'
  | 'Farmer'
  | 'Industrialist'
  | 'Mayor'
  | 'Scientist'
  | 'Environmentalist'
  | 'National / Global Leader';

export type Role = {
  name: RoleName;
  Icon: LucideIcon;
  description: string;
  avatar: string;
};

export type CityMetrics = {
  population: number;
  pollution: number;
  resources: number;
  happiness: number;
  biodiversity: number;
  waterSupply: number;
  climateStability: number;
  healthcareCost: number;
};

export type Choice = {
  text: string;
  consequence: string;
  apply: (metrics: CityMetrics) => CityMetrics;
  nextPhase: string; // Key for the next story phase
};

export type StoryPhase = {
  story: string;
  choices: Choice[];
};

export type RoleStories = Record<RoleName, {
  initialPhase: string;
  phases: Record<string, StoryPhase>;
}>;

export const ROLES: Role[] = [
  { name: 'Citizen', Icon: User, avatar: 'citizen-avatar', description: 'The everyday hero whose small actions can ripple into great change.' },
  { name: 'Student', Icon: GraduationCap, avatar: 'student-avatar', description: 'The voice of tomorrow, bridging old struggles with new ideas and technology.' },
  { name: 'Mayor', Icon: Building, avatar: 'mayor-avatar', description: 'The burden of leadership, balancing short-term popularity with long-term survival.' },
  { name: 'Environmentalist', Icon: HandHelping, avatar: 'environmentalist-avatar', description: 'The guardian of nature, fighting battles few dare to fight for the planet.' },
  { name: 'Industrialist', Icon: Factory, avatar: 'industrialist-avatar', description: 'The titan of industry with the power to build a sustainable future or accelerate collapse.' },
  { name: 'Farmer', Icon: Tractor, avatar: 'farmer-avatar', description: 'The keeper of the land whose choices determine if millions eat or starve.' },
  { name: 'Scientist', Icon: FlaskConical, avatar: 'scientist-avatar', description: 'The dreamer of tomorrow, whose innovations can save all, or only a few.' },
];

export const ENDGAME_ROLE: Role = { name: 'National / Global Leader', Icon: Globe, avatar: 'leader-avatar', description: 'The shaper of destiny, whose courage or cowardice will write Earth’s final history.' };


export const INITIAL_METRICS: CityMetrics = {
  population: 5000,
  pollution: 40,
  resources: 60,
  happiness: 50,
  biodiversity: 55,
  waterSupply: 70,
  climateStability: 65,
  healthcareCost: 30,
};

export const STORIES: RoleStories = {
  'Citizen': {
    initialPhase: 'start',
    phases: {
      'start': {
        story: "You return home after a long day at work to find your daughter coughing again. The city’s air is thick with a hazy smog, garbage piles fester on the street corner, and the river you once played by as a child now reeks of chemicals. That night, during a rolling blackout, your daughter looks out the window at the obscured sky and asks, “Mama, why can’t we see the stars anymore?” Her innocent question lands with the weight of a physical blow. You know you can't just sigh and move on. Not anymore.",
        choices: [
          { text: 'Organize a community cleanup drive.', consequence: 'Inspire your neighbors to take action. It will cost you time and energy, but could build community spirit.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 5), happiness: m.happiness + 3, resources: m.resources - 1 }), nextPhase: 'cleanupOutcome' },
          { text: 'Start attending local council meetings to voice your concerns.', consequence: 'It’s a slow, frustrating process, but could lead to policy change. You risk being ignored or ridiculed.', apply: m => ({ ...m, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2) }), nextPhase: 'meetingOutcome' },
          { text: 'Focus on protecting your own family.', consequence: 'You decide to invest in an expensive air purifier for your apartment. It might protect your daughter’s lungs, but it does nothing for the world outside your window.', apply: m => ({ ...m, pollution: m.pollution + 3, happiness: m.happiness - 2, resources: m.resources - 2 }), nextPhase: 'ignoreOutcome' },
        ]
      },
      'cleanupOutcome': {
        story: "The cleanup is a success! The neighborhood looks better, and a sense of pride blossoms. But a week later, the trash is back, and you realize the problem is bigger than litter. A nearby factory, owned by the powerful industrialist Mr. Kapoor, is dumping waste with impunity. The initial burst of community spirit is fading, and people are looking to you for the next step. Your small victory feels hollow.",
        choices: [
          { text: 'Organize a peaceful protest outside the factory.', consequence: 'This will attract media and put pressure on both the Mayor and Mr. Kapoor. But it will also brand you as a troublemaker.', apply: m => ({...m, happiness: m.happiness + 5, pollution: m.pollution - 3 }), nextPhase: 'protestTwist'},
          { text: 'Launch a social media campaign to expose the factory.', consequence: 'A viral campaign could create immense public pressure, but Mr. Kapoor has deep pockets for his own PR and legal teams.', apply: m => ({...m, happiness: m.happiness + 3, pollution: m.pollution - 2 }), nextPhase: 'socialMediaWar' },
          { text: 'Gather evidence and file a formal complaint with the city.', consequence: 'The official route is slow and bureaucratic. You’ll be up against powerful interests, but a legal victory could set a powerful precedent.', apply: m => ({...m, resources: m.resources - 1 }), nextPhase: 'lobbyMayor'}
        ]
      },
       'protestTwist': {
        story: "The protest gets a surprising amount of attention, and Mayor Ayesha Khan agrees to meet with you. However, Mr. Kapoor also requests a meeting. He offers to fund a new park for the community—a tempting offer—but on the condition that you stop the protests. It feels like a bribe, but the park would genuinely benefit the children, including your own daughter.",
        choices: [
          { text: 'Accept the deal and take the park.', consequence: 'The community gets a beautiful park, but the factory\'s pollution continues, just more discreetly. You lose credibility with the more radical activists.', apply: m => ({ ...m, happiness: m.happiness + 10, pollution: m.pollution + 2, biodiversity: m.biodiversity + 5 }), nextPhase: 'end' },
          { text: 'Reject the deal and continue protesting.', consequence: 'Your integrity is maintained, and the pressure on the factory increases. But you make a powerful enemy, and the community loses out on the park.', apply: m => ({ ...m, happiness: m.happiness - 3, pollution: Math.max(0, m.pollution - 5) }), nextPhase: 'end' },
        ]
      },
      'socialMediaWar': {
        story: "Your campaign goes viral! #KapoorKillsOurCity trends for days. But Mr. Kapoor retaliates with a slick smear campaign, painting you as an agent of a rival corporation. Some of your neighbors start to doubt you. The online battle is taking a toll on your mental health and family life.",
        choices: [
          { text: 'Double down with hard evidence.', consequence: 'You partner with a young student journalist, Ravi, who helps you publish a well-researched exposé with leaked documents. It\'s risky but could vindicate you.', apply: m => ({...m, happiness: m.happiness - 2, pollution: Math.max(0, m.pollution-4)}), nextPhase: 'end'},
          { text: 'Retreat from social media and focus on grassroots organizing.', consequence: 'You log off, deciding to build trust door-to-door. It\'s slower, but more personal and less toxic, reconnecting you with your community.', apply: m => ({...m, happiness: m.happiness + 2, pollution: Math.max(0, m.pollution - 2)}), nextPhase: 'end'}
        ]
      },
      'lobbyMayor': {
        story: "Weeks of navigating bureaucracy lead to a meeting with a junior aide to Mayor Khan. The aide is sympathetic but explains the city's budget is tied up. However, she mentions a new 'Green City' grant from an environmental NGO, led by Carlos Mendes. The city could apply, but it requires a massive community-led effort to even be considered.",
        choices: [
          { text: 'Lead the grant application effort.', consequence: 'This is a monumental undertaking, requiring you to become an expert on grant writing and community mobilization. It’s a full-time unpaid job.', apply: m => ({...m, resources: m.resources + 5, happiness: m.happiness + 5}), nextPhase: 'end'},
          { text: 'Decide it is too much and give up.', consequence: 'You feel defeated by the scale of the problem and the bureaucratic hurdles. The grant opportunity passes, and the pollution continues, unchecked.', apply: m => ({...m, happiness: m.happiness - 5}), nextPhase: 'end'}
        ]
      },
      'meetingOutcome': {
        story: "Your persistence at the council meetings pays off. The city allocates a small budget for better waste management. However, a new, larger threat emerges. A developer, in collusion with Mr. Kapoor, proposes to build a luxury high-rise on the last remaining green space in your district—a park your daughter loves. Your small platform at the council is your only weapon.",
        choices: [
          { text: 'Use your new influence to rally the "Save the Park" movement.', consequence: 'You become the face of the opposition. It\'s a tough fight against powerful interests, but you might just save the lung of your community.', apply: m => ({...m, biodiversity: m.biodiversity + 5, happiness: m.happiness + 2}), nextPhase: 'end'},
          { text: 'Negotiate for a "green" building with a smaller park.', consequence: 'You strike a compromise. The building will have a smaller footprint and green roofs, but most of the park is still lost. Some call you a sellout, others a pragmatist.', apply: m => ({...m, biodiversity: Math.max(0,m.biodiversity - 2), happiness: m.happiness + 1, resources: m.resources + 5}), nextPhase: 'end'},
        ]
      },
      'ignoreOutcome': {
        story: "Five years later... The air purifier hums in your apartment, a constant reminder of the world you've shut out. Your daughter’s asthma has improved, but she rarely plays outside. The neighborhood has visibly declined. The river is now biologically dead. You look at your daughter, staring out the filtered window, and a profound sense of guilt washes over you. You didn't solve the problem, you just bought a better cage.",
        choices: [
          { text: 'Sell your apartment and move to a cleaner town.', consequence: 'Your family\'s health improves immediately, but you have abandoned your community. The city\'s decline accelerates as more people like you leave.', apply: m => ({...m, happiness: m.happiness + 10, population: m.population - 4 }), nextPhase: 'end'},
          { text: 'Channel your guilt into fierce activism.', consequence: 'You transform your anger into a relentless campaign for clean air, becoming a powerful, albeit polarizing, voice. Your family life suffers under the strain.', apply: m => ({...m, pollution: Math.max(0, m.pollution - 8), happiness: m.happiness - 4}), nextPhase: 'end'},
        ]
      },
      'end': {
        story: "You've made your choices and faced the consequences. The city has changed, for better or worse, partly because of you. Your journey as a citizen is far from over, but this chapter has closed. What's next is uncertain, but your actions have left a mark.",
        choices: []
      }
    }
  },
  'Student': {
    initialPhase: 'start',
    phases: {
      'start': {
        story: "You are a 20-year-old university student. You spend your mornings in lectures and evenings scrolling social media. But outside the college walls, the world is changing fast: crops are failing in your hometown, summers are hotter, and the city air smells of smoke. One night, in the library, you overhear two professors: “If the youth don’t step up, who will?” For the first time, you feel the world’s problems sitting directly on your shoulders.",
        choices: [
          { text: 'Launch a small online campaign about food waste in the campus cafeteria.', consequence: 'The campaign spreads fast, but cafeteria staff complain it slows down service.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 2), resources: m.resources + 2, happiness: m.happiness + 1 }), nextPhase: 'scalingUp' },
          { text: 'Join a local tree-planting group even if it means sacrificing some study time.', consequence: 'It’s exhausting, and some friends tease you, but a quiet pride grows as you see saplings rise.', apply: m => ({ ...m, biodiversity: m.biodiversity + 3, happiness: m.happiness + 2, resources: m.resources - 1 }), nextPhase: 'scalingUp' },
          { text: 'Convince classmates to hold a campus debate on climate change.', consequence: 'The debate is fiery, sparking conversation but also revealing deep divisions.', apply: m => ({ ...m, happiness: m.happiness + 2 }), nextPhase: 'scalingUp' },
        ]
      },
      'scalingUp': {
        story: "Months pass. The city faces a drought, and news spreads about rising farmer suicides in nearby villages. You visit your parents and find your father pale and weak, unable to grow enough crops. He whispers, “Books won’t save us, son. What will you do with your knowledge?” You return to the city more determined than ever. Small actions are good, but larger change is needed.",
        choices: [
          { text: 'Create an app that connects restaurants with shelters to donate leftover food.', consequence: 'The app gains attention. Restaurants sign up, and local NGOs distribute food. But the project drains your savings.', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness + 4, population: m.population - 100 }), nextPhase: 'facingOpposition' },
          { text: 'Organize climate-awareness workshops in schools and colleges.', consequence: 'His workshops inspire kids to start small eco-projects. But he struggles to balance travel, classes, and exams. His grades drop, and professors warn him.', apply: m => ({ ...m, happiness: m.happiness + 3, climateStability: m.climateStability + 2, population: m.population - 50 }), nextPhase: 'facingOpposition' },
          { text: 'Join a nationwide student protest demanding renewable energy.', consequence: 'The protest fills city streets. The government notices but also arrests many students. You narrowly avoid expulsion.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 4), happiness: m.happiness - 2, climateStability: m.climateStability + 3 }), nextPhase: 'facingOpposition' },
        ]
      },
      'facingOpposition': {
        story: "A year later, your choices shape your reputation. Your friends now call you “activist,” “innovator,” or “troublemaker” depending on your path. But everywhere, climate disasters worsen: floods in the east, drought in the west, forests burning in the north. You realize your influence is growing — but so is the resistance against you. You are invited to a TV debate against an industrialist who argues, “Students should study, not interfere in national policy.”",
        choices: [
          { text: 'Confront the industrialist directly with data and emotion.', consequence: 'The debate goes viral. Some call you a hero, others label him arrogant. Policymakers ignore you, but the youth rally behind your courage.', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: Math.max(0, m.pollution - 2) }), nextPhase: 'legacyChoice' },
          { text: 'Try to find common ground and push for green innovation.', consequence: 'You surprise everyone by acknowledging the industrialist’s need for profits, then argues for profitable sustainability. Investors reach out to you.', apply: m => ({ ...m, resources: m.resources + 4, climateStability: m.climateStability + 4, pollution: Math.max(0, m.pollution - 2) }), nextPhase: 'legacyChoice' },
          { text: 'Rally the audience with personal stories instead of facts.', consequence: 'Your stories of your father’s failing farm bring tears to the audience. The industrialist looks cornered, but critics accuse you of being “too emotional.”', apply: m => ({ ...m, happiness: m.happiness + 6 }), nextPhase: 'legacyChoice' },
        ]
      },
      'legacyChoice': {
        story: "By now, you are no longer just a student. You’re seen as a leader of your generation. Yet you still feel small compared to the scale of the climate crisis. One evening, staring at the city skyline choked in smog, you realize you must make one final choice — not for yourself, but for the future. What kind of change do you want to dedicate your life to?",
        choices: [
          { text: 'Become a community leader, working at the grassroots with farmers and citizens.', consequence: 'You build a network of eco-villages. They survive better than cities during disasters. Your impact is local but deeply human.', apply: m => ({ ...m, happiness: m.happiness + 10, biodiversity: m.biodiversity + 5, climateStability: m.climateStability + 5, population: m.population + 200 }), nextPhase: 'end' },
          { text: 'Pursue science, dedicating your career to inventing breakthrough green technologies.', consequence: 'Years later, your team invents affordable solar tiles. Cities transform, but corporations try to steal your patents. You realize science is powerful, but politics is just as important.', apply: m => ({ ...m, climateStability: m.climateStability + 15, resources: m.resources + 5, pollution: Math.max(0, m.pollution - 10) }), nextPhase: 'end' },
          { text: 'Enter politics, using power to push national laws and reforms.', consequence: 'You become a minister, pushing bold climate laws. Progress is slow, and compromises are constant, but the world slowly shifts. You pay the price of sleepless nights and endless criticism.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 7), climateStability: m.climateStability + 7, happiness: m.happiness + 3 }), nextPhase: 'end' },
        ]
      },
      'end': {
        story: "Years later, you sit watching the world your generation helped shape. You know your choices mattered — not because you changed everything, but because you started something bigger than yourself. And you, the gamer — what will you do beyond this game? Will your actions stay on this screen, or will you step outside and shape the real world, just like you tried to do? Are you part of the problem… or the solution?",
        choices: []
      }
    }
  },
  'Farmer': {
    initialPhase: 'start',
    phases: {
      'start': {
        story: "You walk through your fields, the cracked earth crunching under your feet like broken glass. The rains, once as reliable as the sunrise, are now a fickle memory. Your debt to the local moneylender is a heavy cloak on your shoulders. Today, a contractor for the industrialist Mr. Kapoor arrived. He wants to buy your land to expand a factory. He offers a price that could clear your debts and let you move to the city. But this land has been in your family for generations.",
        choices: [
          { text: 'Sell your land and move to the city.', consequence: 'You get a one-time payment that clears your debt, but you lose your way of life. Your family becomes part of the city\'s swelling, struggling population.', apply: m => ({ ...m, population: m.population + 4, biodiversity: m.biodiversity - 5, happiness: m.happiness - 3 }), nextPhase: 'cityLife' },
          { text: 'Switch to drought-resistant crops and invest in water-saving tech.', consequence: 'It\'s a huge financial risk, requiring another loan. If it fails, you lose everything. If it works, you could become a model for the region.', apply: m => ({ ...m, resources: m.resources - 4, waterSupply: m.waterSupply + 10 }), nextPhase: 'techGamble' },
          { text: 'Organize local farmers to protest the region\'s deforestation.', consequence: 'You fight to protect the source of your region\'s water, but you are opposing a powerful Industrialist and a Mayor who wants development.', apply: m => ({ ...m, happiness: m.happiness + 2, biodiversity: m.biodiversity + 1 }), nextPhase: 'protest' },
        ],
      },
      'cityLife': {
          story: "Five years later... The city is a concrete maze of noise and desperation. The money from the land sale is almost gone. You find occasional work as a day laborer on construction sites, ironically building the very city that swallowed your farm. You hear the factory built on your old land is a major polluter, and the smog here is even worse than in your village. Your grandchildren are developing coughs you recognize all too well.",
          choices: [
              { text: 'Join other displaced farmers in a lawsuit against the Industrialist.', consequence: 'The legal battle is long and draining, but it could bring justice and compensation for thousands.', apply: m => ({ ...m, happiness: m.happiness - 2, resources: m.resources - 5 }), nextPhase: 'end' },
              { text: 'Find work in the very factory built on your old land.', consequence: 'The irony is bitter, but the pay is steady. You become a cog in the machine that destroyed your past.', apply: m => ({ ...m, resources: m.resources + 3, pollution: m.pollution + 2 }), nextPhase: 'end' },
          ]
      },
      'techGamble': {
          story: "Two years later... The gamble paid off. While other farms withered, yours survived. You have a surplus for the first time in years. Mayor Ayesha Khan has taken notice. She wants to subsidize your methods across the region, but this would involve partnering with Mr. Kapoor's corporation to supply the technology, giving the man who is also clearing forests even more influence.",
          choices: [
              { text: 'Accept the Mayor\'s offer and partner with the corporation.', consequence: 'Your methods spread, improving regional food security. But you feel uneasy about empowering the Industrialist.', apply: m => ({ ...m, resources: m.resources + 15, waterSupply: m.waterSupply + 10, pollution: m.pollution + 3 }), nextPhase: 'end' },
              { text: 'Decline the partnership and try to teach other farmers yourself.', consequence: 'Your impact is smaller and slower, but it\'s grassroots and free from corporate control. It\'s a more sustainable, but less scalable, form of change.', apply: m => ({ ...m, resources: m.resources + 5, waterSupply: m.waterSupply + 4, happiness: m.happiness + 3 }), nextPhase: 'end' },
          ]
      },
      'protest': {
          story: "The protests are met with force. Mayor Khan, under pressure from Mr. Kapoor, declares your gatherings illegal. Your son is arrested during a demonstration. You are now faced with a terrible choice: continue the fight for the forest and risk your son's future, or give up to secure his release.",
          choices: [
              { text: 'Give up the fight to get your son back.', consequence: 'Your son is released, but your heart is heavy as you watch the bulldozers return. The forest, and your community\'s spirit, is broken.', apply: m => ({ ...m, happiness: m.happiness - 10, biodiversity: m.biodiversity - 15 }), nextPhase: 'end' },
              { text: 'Double down, using your son\'s arrest to attract national attention.', consequence: 'An Environmentalist NGO gets involved, turning your local struggle into a national issue. You might save the forest, but your son could face serious charges.', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: m.pollution - 5, biodiversity: m.biodiversity + 10 }), nextPhase: 'end' },
          ]
      },
      'end': {
        story: "You've made your choice. The path you've taken has shaped your future, and influenced the world around you in small, but significant ways. The story continues...",
        choices: []
      }
    }
  },
  'Industrialist': {
    initialPhase: 'start',
    phases: {
      'start': {
        story: "You stand in your penthouse office, looking down on the city you helped build. Your steel and cement empire is more profitable than ever. But an international news report has just exposed the illegal levels of pollution from your factories. Share prices are tumbling. Activists, led by a persistent citizen named Ananya, are protesting outside. To make matters worse, your own son confronts you: 'Dad, is it true? Are we the bad guys?' The question, mixed with the financial crisis, forces you to a crossroads.",
        choices: [
          { text: 'Launch a massive PR campaign to "greenwash" your image.', consequence: 'You buy time with slick ads about sustainability, while changing nothing. Profits might recover, but you risk an even bigger scandal if the truth comes out.', apply: m => ({ ...m, pollution: m.pollution + 5, happiness: m.happiness - 3, resources: m.resources + 5 }), nextPhase: 'greenwash' },
          { text: 'Invest heavily in cutting-edge green technology.', consequence: 'This will be hugely expensive, tanking short-term profits and angering shareholders. But it could make your company a true leader in a new, sustainable industry.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 15), climateStability: m.climateStability + 10, resources: m.resources - 10 }), nextPhase: 'greenTech' },
          { text: 'Use your political influence to crush the protests and silence the media.', consequence: 'It\'s a brutal, effective short-term solution. The protests stop, and the news cycle moves on. But you\'ve made dangerous enemies and pushed the city further into a health crisis.', apply: m => ({ ...m, resources: m.resources + 8, pollution: m.pollution + 10, happiness: m.happiness - 15 }), nextPhase: 'crushDissent' },
        ],
      },
       'greenwash': {
          story: "The greenwashing campaign is a surprising success. The public seems to have a short memory. Now, Mayor Khan is offering massive tax breaks for a new factory in a pristine coastal area, home to fragile mangrove ecosystems. It's a golden opportunity for expansion, but it would be a blatant contradiction of your new 'green' image.",
          choices: [
              { text: 'Accept the offer and build the factory, but do it secretly through a subsidiary.', consequence: 'Profits skyrocket, but the environmental damage is immense. The secrecy makes it a ticking time bomb.', apply: m => ({ ...m, resources: m.resources + 20, pollution: m.pollution + 15, biodiversity: m.biodiversity - 10 }), nextPhase: 'end' },
              { text: 'Publicly decline the offer, citing your commitment to the environment.', consequence: 'Your green credentials soar, and your brand becomes trusted. But you miss out on a massive financial opportunity, and a rival industrialist might take it.', apply: m => ({ ...m, happiness: m.happiness + 5, resources: m.resources - 5, biodiversity: m.biodiversity + 2 }), nextPhase: 'end' },
          ]
      },
      'greenTech': {
          story: "The transition is painful. You had to lay off thousands from old plants, causing public anger. But your new green cement is starting to attract attention from a visionary scientist, Dr. Meera Rao. She proposes a partnership to develop a revolutionary carbon-negative building material. It's a long shot, but it could change the world. However, it would require you to share patents and control, something you've never done.",
          choices: [
              { text: 'Form an open partnership with the Scientist.', consequence: 'Together, you create a world-changing technology. Your company becomes a symbol of hope, not greed.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 20), climateStability: m.climateStability + 15, resources: m.resources + 5 }), nextPhase: 'end' },
              { text: 'Try to acquire her research and develop it in-house.', consequence: 'You maintain full control and stand to make trillions. But the Scientist refuses, and the technology gets locked in a legal battle for years.', apply: m => ({ ...m, resources: m.resources - 3, happiness: m.happiness - 2 }), nextPhase: 'end' },
          ]
      },
      'crushDissent': {
          story: "You've silenced your critics, but the city is paying the price. Healthcare costs have skyrocketed. The citizen activist, Ananya, has gone underground and started organizing acts of sabotage against your factories. The damages are minor for now, but their movement is growing. Your head of security suggests a harsh crackdown to make an example of them.",
          choices: [
              { text: 'Authorize the crackdown.', consequence: 'The sabotage stops, but you have blood on your hands. The city becomes a police state, and your son looks at you with fear.', apply: m => ({ ...m, pollution: m.pollution + 5, happiness: m.happiness - 20 }), nextPhase: 'end' },
              { text: 'Secretly meet with the leader, Ananya, and offer a compromise.', consequence: 'It\'s a sign of weakness, but it might prevent further violence. A dialogue could lead to unforeseen solutions, or it could be a trap.', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: m.pollution - 5 }), nextPhase: 'end' },
          ]
      },
      'end': {
        story: "You've made your choice. The path you've taken has shaped your future, and influenced the world around you in small, but significant ways. The story continues...",
        choices: []
      }
    }
  },
  'Mayor': {
    initialPhase: 'start',
    phases: {
      'start': {
        story: "As Mayor, you stand amidst the wreckage of your city. A devastating cyclone has just torn through, leaving thousands homeless. Relief camps are overflowing, and the media is merciless. You must rebuild, but how? The powerful industrialist, Mr. Kapoor, is pushing to fast-track new factories to create jobs. Meanwhile, environmentalists, led by Carlos Mendes, are pleading with you to restore the coastal mangroves that could have lessened the storm's impact. Your city's future rests on your next decision.",
        choices: [
          { text: 'Prioritize industrial rebuilding for quick jobs and economic recovery.', consequence: 'Jobs return and people get back on their feet, but the city remains vulnerable to the next storm, and pollution worsens.', apply: m => ({ ...m, resources: m.resources + 10, pollution: m.pollution + 10, happiness: m.happiness + 3, climateStability: m.climateStability - 5 }), nextPhase: 'industrialRebuild' },
          { text: 'Invest in green infrastructure: rebuild homes sustainably and restore mangroves.', consequence: 'It\'s expensive and slow, angering the unemployed. But it makes the city resilient for the future and improves quality of life.', apply: m => ({ ...m, resources: m.resources - 10, happiness: m.happiness + 7, climateStability: m.climateStability + 5, biodiversity: m.biodiversity + 5 }), nextPhase: 'greenRebuild' },
          { text: 'Attempt a balance: some industry, some green projects.', consequence: 'You spread resources thin, making progress on all fronts slow. You risk pleasing no one and being seen as an indecisive leader.', apply: m => ({ ...m, resources: m.resources - 2, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2), climateStability: m.climateStability + 1 }), nextPhase: 'balancedRebuild' },
        ],
      },
      'industrialRebuild': {
        story: "The city's economy is roaring back to life, but at a cost. The air is thick with smog and another, even stronger, cyclone is forecast to hit. A scientist from the national university, Dr. Rao, warns you that the new industrial zone is directly in the storm's predicted path. Evacuating would mean admitting your strategy was flawed and would cause panic.",
        choices: [
          { text: 'Issue a mandatory evacuation order based on the scientist\'s warning.', consequence: 'You save thousands of lives, but the economic damage is catastrophic. Your political career is likely over.', apply: m => ({ ...m, population: m.population - 20, resources: m.resources - 15, happiness: m.happiness - 10 }), nextPhase: 'end' },
          { text: 'Downplay the risk and focus on reinforcing the existing structures.', consequence: 'You avoid panic and an economic shutdown. If the storm misses or is weaker than predicted, you are a hero. If not, the consequences are unthinkable.', apply: m => ({ ...m, happiness: m.happiness + 2 }), nextPhase: 'gambleStorm' },
        ]
      },
      'gambleStorm': {
          story: "The storm hits with unimaginable fury. The new factories are torn to shreds, and the death toll is staggering. You are disgraced, a pariah. In the aftermath, a surprising figure emerges to help lead the recovery: a citizen activist named Ananya, who had been protesting the factories all along.",
          choices: [
              { text: 'Publicly apologize and support Ananya\'s leadership.', consequence: 'It is a humbling act, but it helps the city heal. You step down, your legacy forever tarnished, but you have done one last right thing.', apply: m => ({ ...m, happiness: m.happiness + 20, population: m.population - 50, resources: m.resources - 20 }), nextPhase: 'end' },
              { text: 'Flee the city in shame.', consequence: 'You escape the consequences of your actions, but the city descends into chaos without leadership.', apply: m => ({ ...m, happiness: m.happiness - 50, population: m.population - 50, resources: m.resources - 20 }), nextPhase: 'end' },
          ]
      },
      'greenRebuild': {
          story: "Five years later... your city is a global model for sustainability. The restored mangroves are thriving. However, the 'slow' economy has led to high unemployment among the youth. A student activist, Ravi, is gaining popularity by arguing that your green policies have stifled opportunity and created a 'paradise for the rich'.",
          choices: [
              { text: 'Launch a "Green Jobs" initiative, funding startups in sustainable tech.', consequence: 'You create new opportunities for the youth, proving that sustainability and economy can coexist. It requires a new wave of investment and taxes.', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness + 5, climateStability: m.climateStability + 2 }), nextPhase: 'end' },
              { text: 'Ignore the criticism, believing your long-term vision is correct.', consequence: 'You maintain your course, but a generational divide appears in your city. The youth feel left behind, creating social unrest.', apply: m => ({ ...m, happiness: m.happiness - 7, population: m.population + 2 }), nextPhase: 'end' },
          ]
      },
      'balancedRebuild': {
          story: "Three years later... Your city is a city of compromises. It's not a polluted wasteland, nor is it a green paradise. Now, a Global Leader is proposing a worldwide carbon tax treaty. Signing it would force your city's remaining industries, including Mr. Kapoor's, to clean up or shut down. Refusing would isolate your city from a growing global consensus.",
          choices: [
              { text: 'Sign the treaty and embrace a fully green economy.', consequence: 'You face immediate economic backlash but position your city for a sustainable future. It\'s a bold, risky move.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 10), resources: m.resources - 5, climateStability: m.climateStability + 8 }), nextPhase: 'end' },
              { text: 'Refuse to sign, protecting your local industries.', consequence: 'You are hailed as a local hero by some, but your city becomes known as a \'pollution haven\'. You attract dirty industries, but your citizens\' health suffers.', apply: m => ({ ...m, pollution: m.pollution + 12, resources: m.resources + 8, happiness: m.happiness - 6 }), nextPhase: 'end' },
          ]
      },
      'end': {
        story: "You've made your choice. The path you've taken has shaped your future, and influenced the world around you in small, but significant ways. The story continues...",
        choices: []
      }
    }
  },
  'Scientist': {
    initialPhase: 'start',
    phases: {
      'start': {
        story: "Late one night in the lab, you finally see it. A breakthrough. Your team has developed a method for carbon capture that is cheaper and more efficient than anything in existence. It could change everything. But the corporation that part-funds your lab, owned by Mr. Kapoor, wants to buy the patent and monopolize it. At the same time, the environmentalist Carlos Mendes is pleading with you to release it open-source for the good of humanity. The weight of the world is on your discovery.",
        choices: [
          { text: 'Sell the patent to Mr. Kapoor\'s corporation.', consequence: 'The technology is rolled out quickly, but it\'s expensive and only available to rich nations. You become wealthy but are called a traitor by the scientific community.', apply: m => ({ ...m, resources: m.resources + 5, climateStability: m.climateStability + 5, happiness: m.happiness - 2, pollution: Math.max(0, m.pollution - 5) }), nextPhase: 'sellOut' },
          { text: 'Release the technology open-source.', consequence: 'It becomes available to everyone, fostering global collaboration. But development is slow, and many poorer nations lack the resources to implement it. Mr. Kapoor sues you.', apply: m => ({ ...m, climateStability: m.climateStability + 10, happiness: m.happiness + 5, resources: m.resources - 3 }), nextPhase: 'openSource' },
          { text: 'Keep the research secret while you continue to refine it.', consequence: 'You hope to make it even better and cheaper before release, but you risk the technology never seeing the light of day if your funding is cut or something happens to you.', apply:m => ({ ...m, happiness: m.happiness - 1 }), nextPhase: 'refineSecretly' },
        ],
      },
      'sellOut': {
          story: "Five years later... You live a life of incredible luxury, funded by the royalties from your patent. Mr. Kapoor's 'AtmosClean' devices are on factories worldwide, but the cost is passed on to consumers, deepening global inequality. You are ostracized by your former colleagues. One day, a brilliant young student, Ravi, who you once mentored, contacts you. He has an idea for a low-cost, decentralized version of your technology, but he needs your help and secret funding.",
          choices: [
              { text: 'Secretly fund and mentor him.', consequence: 'You risk breaching your contract with Kapoor\'s company, which could lead to financial ruin and prison. But it\'s a chance to redeem yourself.', apply: m => ({ ...m, climateStability: m.climateStability + 8, happiness: m.happiness + 4 }), nextPhase: 'end' },
              { text: 'Ignore him to protect your new life.', consequence: 'You secure your own comfort, but you turn your back on your own ideals and a chance to right your wrongs.', apply: m => ({ ...m, happiness: m.happiness - 5 }), nextPhase: 'end' },
          ]
      },
      'openSource': {
          story: "The open-source community is vibrant, but chaotic. Your technology is being adapted in ways you never imagined, some brilliant, some dangerous. A group of farmers led by a woman named Lakshmi has adapted your tech to pull water from the air, but it's destabilizing the local climate. Meanwhile, Mr. Kapoor's lawsuit is draining your time and money. You are losing control of your creation.",
          choices: [
              { text: 'Intervene and try to establish a governing body for the technology.', consequence: 'You spend your time fighting legal battles and ethical debates, becoming more of a politician than a scientist. The purity of open-source is compromised.', apply: m => ({ ...m, happiness: m.happiness - 3, climateStability: m.climateStability - 2 }), nextPhase: 'end' },
              { text: 'Let it evolve, believing in the wisdom of the crowd.', consequence: 'You stick to your ideals. Some amazing innovations emerge, but some disasters occur too. You have unleashed a powerful, uncontrollable force upon the world.', apply: m => ({ ...m, climateStability: m.climateStability + 12, biodiversity: m.biodiversity - 5 }), nextPhase: 'end' },
          ]
      },
      'refineSecretly': {
          story: "After another year of secret work, your technology is now twice as efficient and half as expensive. But your lab is being shut down due to 'budget cuts'—a move you know was orchestrated by Mr. Kapoor. You have one night to get all your research out before the lab is sealed and your work is lost forever.",
          choices: [
              { text: 'Leak all the data online, anonymously.', consequence: 'The technology is out there, free for all. But it is un-tested at this new level, and you have no control over how it is used. You become a ghost, forever looking over your shoulder.', apply: m => ({ ...m, climateStability: m.climateStability + 20, happiness: m.happiness + 10 }), nextPhase: 'end' },
              { text: 'Destroy the research to prevent it from being stolen by Kapoor.', consequence: 'You protect your life\'s work from being misused, but humanity loses a vital tool. The secret dies with your project.', apply: m => ({ ...m, happiness: m.happiness - 15 }), nextPhase: 'end' },
          ]
      },
      'end': {
        story: "You've made your choice. The path you've taken has shaped your future, and influenced the world around you in small, but significant ways. The story continues...",
        choices: []
      }
    }
  },
  'Environmentalist': {
    initialPhase: 'start',
    phases: {
      'start': {
        story: "You stand at the edge of a vast, untouched rainforest, the air alive with the sounds of a million creatures. But the bulldozers are coming. A government, heavily influenced by the industrialist Mr. Kapoor, has just granted logging rights to this pristine land, home to uncontacted indigenous tribes. Your NGO is the only thing standing in the way. Your team is exhausted, your funding is critically low, and the weight of this forest's survival rests on your shoulders.",
        choices: [
          { text: 'Launch a high-profile, aggressive global protest campaign.', consequence: 'You get massive media attention and donations, but it pushes the government and corporation into a defensive corner, making them less likely to negotiate.', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: Math.max(0, m.pollution-2), biodiversity: m.biodiversity + 3 }), nextPhase: 'protest' },
          { text: 'Use your limited funds for direct action: blockading logging roads.', consequence: 'It\'s a direct, physical intervention that can delay the logging. But it\'s dangerous, and your activists risk arrest and violence.', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, resources: m.resources - 2 }), nextPhase: 'directAction' },
          { text: 'Engage in quiet, back-channel negotiations with the corporation.', consequence: 'You might be able to save a portion of the forest by compromising, but your base will accuse you of selling out. It feels cynical, but it might be pragmatic.', apply: m => ({ ...m, biodiversity: m.biodiversity + 2, happiness: m.happiness - 1 }), nextPhase: 'negotiate' },
        ],
      },
      'protest': {
          story: "The campaign is a massive success. #SaveTheLungsOfEarth is trending worldwide. A Global Leader, President Elena Torres, publicly condemns the logging. The government is furious at the international pressure and threatens to expel your NGO from the country, leaving the forest completely unprotected.",
          choices: [
              { text: 'Leverage the global pressure and demand a full reversal of the logging rights.', consequence: 'It\'s a high-stakes gamble. You could win big, or you could be kicked out, leaving the forest and its people with no protection at all.', apply: m => ({ ...m, biodiversity: m.biodiversity + 10, happiness: m.happiness + 5 }), nextPhase: 'end' },
              { text: 'Use the moment to negotiate from a position of strength.', consequence: 'You might secure a better deal than you could have before, but some of your more radical supporters will see any compromise as a betrayal.', apply: m => ({ ...m, biodiversity: m.biodiversity + 7, happiness: m.happiness + 2 }), nextPhase: 'end' },
          ]
      },
      'directAction': {
          story: "The blockade is holding, but tensions are dangerously high. A young student activist, Ravi, has joined your cause and has become a charismatic leader on the front lines. The logging company has hired private security who are becoming increasingly aggressive. There's a real risk of bloodshed.",
          choices: [
              { text: 'Pull back to de-escalate the situation.', consequence: 'You avoid violence, but the logging resumes the moment you leave. You\'ve lost the ground you fought so hard to hold.', apply: m => ({ ...m, biodiversity: m.biodiversity - 10, happiness: m.happiness - 5 }), nextPhase: 'end' },
              { text: 'Hold your ground, hoping the media attention will prevent violence.', consequence: 'You put your activists, including Ravi, in grave danger. If it works, you are heroes. If it goes wrong, the tragedy could galvanize the world or shatter your movement.', apply: m => ({ ...m, biodiversity: m.biodiversity + 8, happiness: m.happiness - 2 }), nextPhase: 'end' },
          ]
      },
      'negotiate': {
          story: "Your secret negotiations with Mr. Kapoor yield a surprising result. He agrees to preserve 50% of the forest and co-fund a bio-research lab managed by your NGO and the scientist Dr. Rao. It's a huge win, but the deal requires your public endorsement of his company as a 'reformed' entity. The rest of the forest will still be logged.",
          choices: [
              { text: 'Accept the deal and publicly endorse the company.', consequence: 'You save half the forest, a tangible victory. But you are forever tied to a greenwashing campaign, and you lose the trust of many allies.', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, pollution: m.pollution + 5, resources: m.resources + 5 }), nextPhase: 'end' },
              { text: 'Reject the deal, unwilling to compromise your principles.', consequence: 'You maintain your moral purity, but the deal is off the table. The company proceeds to log the entire forest, and you are left with nothing but your integrity.', apply: m => ({ ...m, biodiversity: m.biodiversity - 10, happiness: m.happiness - 4 }), nextPhase: 'end' },
          ]
      },
      'end': {
        story: "You've made your choice. The path you've taken has shaped your future, and influenced the world around you in small, but significant ways. The story continues...",
        choices: []
      }
    }
  },
  'National / Global Leader': {
    initialPhase: 'start',
    phases: {
      'start': {
        story: "You stand before your nation, not as a President, but as a crisis manager. A historic heatwave has just killed thousands in your capital city. Citizens are protesting in the streets, their grief turning to fury. Neighboring nations are closing their borders, fearing a wave of climate refugees from your country. The world is watching. Your legacy, and the fate of millions, will be defined by what you do next.",
        choices: [
          { text: 'Declare a national climate emergency and push for ambitious global treaties.', consequence: 'You take a bold moral lead, inspiring global action. But powerful industries revolt, the economy slows, and you are accused of sacrificing national interests.', apply: m => ({...m, climateStability: m.climateStability + 15, happiness: m.happiness + 10, resources: m.resources - 5, pollution: Math.max(0, m.pollution - 10) }), nextPhase: 'treaty' },
          { text: 'Focus on national adaptation: build sea walls, secure resources, and close borders.', consequence: 'You prioritize your own nation\'s survival, a popular move domestically. But you are condemned internationally, and the global refugee crisis worsens, leading to instability.', apply: m => ({...m, happiness: m.happiness - 10, resources: m.resources + 5, climateStability: m.climateStability - 5 }), nextPhase: 'fortress' },
          { text: 'Use the crisis to militarize and secure resources abroad.', consequence: 'You project strength and secure vital resources like water and rare minerals from weaker nations. Your nation prospers in the short-term, but you risk sparking resource wars.', apply: m => ({...m, resources: m.resources + 10, happiness: m.happiness - 15, pollution: m.pollution + 10, climateStability: m.climateStability - 8 }), nextPhase: 'militarize' },
        ],
      },
      'treaty': {
          story: "Your commitment to the global treaties has made you a climate hero, but your economy is struggling. The Industrialist, Mr. Kapoor, whose businesses are hit hard by the new carbon taxes, is funding your political opponents and stoking public anger about job losses. You have a choice: stay the course or compromise.",
          choices: [
              { text: 'Stay the course, believing the green transition will eventually create new jobs.', consequence: 'It\'s a test of political will. If you can weather the storm, you may lead your nation into a new era of sustainable prosperity. If you fail, you will be a cautionary tale.', apply: m => ({ ...m, climateStability: m.climateStability + 5, resources: m.resources - 3, happiness: m.happiness - 4 }), nextPhase: 'end' },
              { text: 'Offer subsidies and tax breaks to industries that "try" to go green.', consequence: 'This is a compromise that eases the economic pain and quiets your opposition. But it also creates loopholes that allow for rampant greenwashing, weakening the impact of your policies.', apply: m => ({ ...m, climateStability: m.climateStability - 3, resources: m.resources + 2, happiness: m.happiness + 2 }), nextPhase: 'end' },
          ]
      },
      'fortress': {
          story: "Your 'Fortress Nation' policy has worked, in a grim sort of way. Your nation is stable, while the world outside descends into chaos. Now, a brilliant scientist, Dr. Meera Rao, seeks asylum, offering a revolutionary technology for atmospheric carbon capture. Granting her asylum would be a violation of your own strict border policies and would anger Mr. Kapoor's corporation, which claims ownership of her research.",
          choices: [
              { text: 'Grant her asylum and classify her technology as a national asset.', consequence: 'You gain a massive technological advantage, allowing you to potentially reverse climate change for your own benefit. But you set a dangerous precedent of hoarding life-saving tech.', apply: m => ({ ...m, climateStability: m.climateStability + 10 }), nextPhase: 'end' },
              { text: 'Deny her asylum to maintain your border policy.', consequence: 'You uphold your law, but you lose a chance to secure a technology that could guarantee your nation\'s long-term survival. Dr. Rao is captured by corporate agents.', apply: m => ({ ...m, happiness: m.happiness - 5 }), nextPhase: 'end' },
          ]
      },
      'militarize': {
          story: "Your resource grabs have been successful, but they have united the world against you. A coalition of nations, urged on by the environmentalist Carlos Mendes, has imposed crippling sanctions. Your people have resources, but they are isolated and paranoid. The world is on the brink of a major war.",
          choices: [
              { text: 'De-escalate, offering to share resources in exchange for lifting sanctions.', consequence: 'It is a humbling climb-down, but it could avert a global war and begin a new era of cooperation. Your military leadership will see it as a betrayal.', apply: m => ({ ...m, resources: m.resources - 8, happiness: m.happiness + 10, climateStability: m.climateStability + 5 }), nextPhase: 'end' },
              { text: 'Launch a pre-emptive strike to break the coalition.', consequence: 'You plunge the world into a devastating war, a conflict from which the planet may never recover, regardless of who wins.', apply: m => ({ ...m, resources: m.resources - 20, happiness: m.happiness - 50, pollution: m.pollution + 40, biodiversity: m.biodiversity - 30 }), nextPhase: 'end' },
          ]
      },
      'end': {
        story: "You've made your choice. The path you've taken has shaped your future, and influenced the world around you in small, but significant ways. The story continues...",
        choices: []
      }
    }
  }
};


export const METRIC_DETAILS = {
  population: { Icon: Users, label: 'Population' },
  pollution: { Icon: CloudFog, label: 'Pollution' },
  resources: { Icon: Package, label: 'Resources' },
  happiness: { Icon: Smile, label: 'Happiness' },
  biodiversity: { Icon: Leaf, label: 'Biodiversity' },
  waterSupply: { Icon: Droplets, label: 'Water Supply' },
  climateStability: { Icon: Thermometer, label: 'Climate Stability' },
  healthcareCost: { Icon: HeartPulse, label: 'Healthcare Cost' },
};
