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
  | 'Mayor'
  | 'Environmentalist'
  | 'Industrialist'
  | 'Farmer'
  | 'Scientist'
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
        story: "Ananya, a 34-year-old office worker, lives in a crowded city with her husband and 7-year-old daughter. Their two-bedroom apartment is close to the metro, but the air is thick with smog, and traffic horns never stop. Every morning, Ananya wakes early, makes breakfast, and rushes her daughter to school. On the way, she notices the garbage piling up in corners of her neighborhood and the river nearby turning darker every season. Her daughter often coughs at night, and doctors hint at rising cases of asthma among children in the city. One evening, a power outage hits their area. In the dark, she steps outside and sees the stars faintly through the smog. Her daughter asks, “Why don’t we see stars anymore, Mama?” That innocent question pierces her.",
        choices: [
          { text: 'Organize a community cleanup', consequence: 'Neighbors join, the street improves, children smile—but you feel exhausted balancing work, family, and activism.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 5), happiness: m.happiness + 3, resources: m.resources - 1 }), nextPhase: 'cleanupOutcome' },
          { text: 'Speak up in local meetings', consequence: 'Small policy wins (better waste collection, solar lamps) appear, but you risk being ignored or mocked.', apply: m => ({ ...m, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2) }), nextPhase: 'meetingOutcome' },
          { text: 'Ignore the issue and focus on family', consequence: 'Life is easier for you, but garbage mountains grow, mosquitoes spread, and your daughter’s health worsens.', apply: m => ({ ...m, pollution: m.pollution + 3, happiness: m.happiness - 2, healthcareCost: m.healthcareCost + 2 }), nextPhase: 'ignoreOutcome' },
        ]
      },
      'cleanupOutcome': {
        story: "The community cleanup was a huge success, bringing neighbors together and making the streets visibly cleaner. But a week later, the trash starts piling up again. You realize the problem isn't just about cleaning; it's about where the waste comes from. A local factory is known for its careless disposal practices, and its trucks are the main culprits. The initial energy from the cleanup is fading, and people are looking to you for what's next.",
        choices: [
          { text: 'Organize a peaceful protest at the factory gates', consequence: 'The protest gains media attention, pressuring the industrialist and mayor, but you are branded a troublemaker by some.', apply: m => ({...m, happiness: m.happiness + 5, pollution: m.pollution - 3 }), nextPhase: 'protestTwist'},
          { text: 'Start a social media campaign to expose the factory', consequence: 'The campaign goes viral, creating public pressure. However, the factory owner launches a counter-campaign, accusing you of spreading misinformation.', apply: m => ({...m, happiness: m.happiness + 3, pollution: m.pollution - 2 }), nextPhase: 'socialMediaWar' },
          { text: 'Lobby the Mayor for stricter waste regulations', consequence: 'It\'s a slow, bureaucratic process, but if successful, it could create lasting change. However, the factory has powerful political connections.', apply: m => ({...m, resources: m.resources - 1 }), nextPhase: 'lobbyMayor'}
        ]
      },
       'protestTwist': {
        story: "The protest gets a surprising amount of attention, and the Mayor agrees to meet with you. However, the factory owner, a powerful Industrialist, also requests a meeting. He offers to fund a new park for the community—a tempting offer—but on the condition that you stop the protests. It feels like a bribe, but the park would genuinely benefit the children.",
        choices: [
          { text: 'Accept the deal and take the park', consequence: 'The community gets a beautiful park, but the factory\'s pollution continues, just more discreetly. You lose credibility with the more radical activists.', apply: m => ({ ...m, happiness: m.happiness + 10, pollution: m.pollution + 2, biodiversity: m.biodiversity + 5 }), nextPhase: 'end' },
          { text: 'Reject the deal and continue protesting', consequence: 'Your integrity is maintained, and the pressure on the factory increases. But you make a powerful enemy, and the community loses out on the park.', apply: m => ({ ...m, happiness: m.happiness - 3, pollution: Math.max(0, m.pollution - 5) }), nextPhase: 'end' },
        ]
      },
      'socialMediaWar': {
        story: "Your social media campaign gains traction, but the factory owner is a powerful Industrialist who retaliates with a smear campaign against you. Fake news stories circulate, claiming you're funded by foreign competitors. Some of your neighbors start to doubt you. The online battle is taking a toll on your mental health.",
        choices: [
          { text: 'Double down with evidence and data', consequence: 'You partner with a student journalist to publish a well-researched exposé with leaked documents. It\'s risky but could vindicate you.', apply: m => ({...m, happiness: m.happiness - 2, pollution: Math.max(0, m.pollution-4)}), nextPhase: 'end'},
          { text: 'Retreat from social media and focus on grassroots organizing', consequence: 'You log off, deciding to build trust door-to-door. It\'s slower, but more personal and less toxic.', apply: m => ({...m, happiness: m.happiness + 2, pollution: Math.max(0, m.pollution - 2)}), nextPhase: 'end'}
        ]
      },
      'lobbyMayor': {
        story: "You spend weeks navigating bureaucracy, finally getting a hearing with a junior aide to the Mayor. The aide is sympathetic but explains the city's budget is tied up. However, she mentions a new 'Green City' grant from a national Environmentalist group that the city could apply for, but it would require significant community participation to even be considered.",
        choices: [
          { text: 'Lead the effort to win the grant', consequence: 'This is a huge undertaking, requiring you to become an expert on grant writing and community mobilization. It’s a full-time unpaid job.', apply: m => ({...m, resources: m.resources + 5, happiness: m.happiness + 5}), nextPhase: 'end'},
          { text: 'Decide it is too much and give up', consequence: 'You feel defeated by the scale of the problem and the bureaucratic hurdles. The grant opportunity passes, and the pollution continues.', apply: m => ({...m, happiness: m.happiness - 5}), nextPhase: 'end'}
        ]
      },
      'meetingOutcome': {
        story: "Your persistence at the local meetings paid off. The city council has allocated a small budget for better waste management. However, a new, much larger issue arises. A developer, in collusion with the Industrialist, proposes to build a luxury high-rise on the last remaining green space in your district. Your small platform is your only weapon.",
        choices: [
          { text: 'Use your new influence to rally opposition', consequence: 'You become the face of the "Save the Park" movement. It\'s a tough fight, but you might just save the lung of your community.', apply: m => ({...m, biodiversity: m.biodiversity + 5, happiness: m.happiness + 2}), nextPhase: 'end'},
          { text: 'Negotiate for a "green" building with a smaller park', consequence: 'You strike a compromise. The building will have a smaller footprint and green roofs, but most of the park is still lost. Some call you a sellout, others a pragmatist.', apply: m => ({...m, biodiversity: Math.max(0,m.biodiversity - 2), happiness: m.happiness + 1, resources: m.resources + 5}), nextPhase: 'end'},
          { text: 'Step back, feeling outmatched', consequence: 'The project goes ahead as planned, and the park is paved over. You feel defeated, and the concrete jungle closes in.', apply: m => ({...m, biodiversity: m.biodiversity - 10, happiness: m.happiness - 5, pollution: m.pollution + 4}), nextPhase: 'end'},
        ]
      },
      'ignoreOutcome': {
        story: "You tried to focus on your own life, but the world outside your door kept getting worse. Your daughter’s asthma has become severe. The doctor’s latest advice was blunt: 'If you can, you should move.' The guilt is overwhelming. You look at your daughter, struggling for breath in the smoggy air, and realize you can't ignore the problem any longer. Your inaction has had a direct cost.",
        choices: [
          { text: 'Sell your apartment and move to a cleaner town', consequence: 'Your family\'s health improves immediately, but you have abandoned your community. The city\'s decline accelerates as more people like you leave.', apply: m => ({...m, happiness: m.happiness + 10, population: m.population - 4 }), nextPhase: 'end'},
          { text: 'Channel your guilt into fierce activism', consequence: 'You transform your anger into a relentless campaign for clean air, becoming a powerful, albeit polarizing, voice. Your family life suffers under the strain.', apply: m => ({...m, pollution: Math.max(0, m.pollution - 8), happiness: m.happiness - 4}), nextPhase: 'end'},
          { text: 'Sue the city and the biggest polluting factories', consequence: 'This is a David vs. Goliath legal battle. It will drain your savings and take years, but a victory could set a historic precedent for corporate accountability.', apply: m => ({...m, resources: m.resources - 10, pollution: m.pollution - 2}), nextPhase: 'end'},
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
            story: "Ravi, 19, studies computer science in a suburban college. His family is middle-class farmers, struggling with erratic monsoons. He is the first in his family to go to college, carrying their hopes. He spends mornings in crowded classrooms and evenings freelancing online to send money home. He notices that his college cafeteria wastes food daily, while at home his parents worry about failed crops. During summer, his village floods after heavy rains. His family loses stored grain, and his younger brother falls ill. Ravi feels helpless, stuck between two worlds.",
            choices: [
                { text: 'Create a campus zero-waste movement', consequence: 'Inspire peers and reduce waste, but risk ridicule and have less time for studies.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 2), happiness: m.happiness + 4, resources: m.resources + 1 }), nextPhase: 'wasteMovement' },
                { text: 'Develop a simple app for farmers', consequence: 'Farmers gain weather alerts, helping your family—but your grades slip.', apply: m => ({ ...m, resources: m.resources + 3, happiness: m.happiness + 1, climateStability: m.climateStability + 2 }), nextPhase: 'appDevelopment' },
                { text: 'Focus on studies to get a high-paying job', consequence: 'You secure your career path, but guilt gnaws at you as your family struggles.', apply: m => ({ ...m, happiness: m.happiness - 3 }), nextPhase: 'ignoreAndStudy' },
            ]
        },
        'wasteMovement': {
            story: "The zero-waste initiative is a surprising hit. You've managed to get the cafeteria to compost and donate surplus food. But now, you've attracted the attention of a national Environmentalist group. They want you to lead a state-wide student strike for climate action. This is a much bigger stage, with bigger risks. Your exams are just around the corner.",
            choices: [
                { text: 'Lead the strike', consequence: 'You become a prominent youth activist, influencing policy, but you fail a crucial exam, jeopardizing your scholarship.', apply: m => ({ ...m, happiness: m.happiness + 8, pollution: m.pollution - 4, climateStability: m.climateStability + 3 }), nextPhase: 'end' },
                { text: 'Decline, but help organize from the background', consequence: 'The strike is less impactful without your leadership, but you manage to pass your exams. You feel a mix of relief and regret.', apply: m => ({ ...m, happiness: m.happiness + 2, pollution: m.pollution - 2 }), nextPhase: 'end' },
                { text: 'Step away to focus on your studies', consequence: 'You prioritize your future and your family\'s hopes. The climate movement moves on without you, and you can\'t help but wonder what could have been.', apply: m => ({ ...m, happiness: m.happiness - 2 }), nextPhase: 'end' },
            ]
        },
        'appDevelopment': {
            story: "The farmer's app, 'CropGuard', is a modest success in your village. But a Scientist, Dr. Meera Rao, hears about it. Her lab has developed advanced AI for predicting crop diseases, but they don't know how to make it user-friendly. She offers you a chance to integrate her AI into your app, a project that would take at least a year of intense work and require you to take a semester off.",
            choices: [
                { text: 'Accept the collaboration and take a year off', consequence: 'You create a revolutionary tool for farmers worldwide, boosting food security. But you fall behind in your studies and your parents are deeply worried.', apply: m => ({ ...m, resources: m.resources + 20, climateStability: m.climateStability + 10, biodiversity: m.biodiversity + 5 }), nextPhase: 'end' },
                { text: 'Try to do it part-time, without taking a break', consequence: 'The project moves slowly, and the resulting app is buggy. It\'s a noble effort, but the impact is limited. Your health suffers from the burnout.', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness - 4, healthcareCost: m.healthcareCost + 3 }), nextPhase: 'end' },
                { text: 'Politely decline, citing your studies', consequence: 'You graduate on time with honors, but the opportunity to make a global impact slips through your fingers. Dr. Rao\'s AI remains confined to the lab.', apply: m => ({ ...m, resources: m.resources - 2 }), nextPhase: 'end' },
            ]
        },
        'ignoreAndStudy': {
            story: "You graduate at the top of your class and land a coveted job with a major tech corporation, run by the famous Industrialist, Mr. Kapoor. Your salary is more than your parents have ever dreamed of. However, your first project is to develop software that optimizes resource extraction for Kapoor's most polluting factories. Your job is to make destruction more efficient.",
            choices: [
                { text: 'Do the job and enjoy the rewards', consequence: 'You provide for your family, lifting them out of poverty. But you are directly contributing to the planet\'s decline.', apply: m => ({ ...m, resources: m.resources + 10, pollution: m.pollution + 15, happiness: m.happiness - 5 }), nextPhase: 'end' },
                { text: 'Sabotage the project from the inside', consequence: 'You secretly leak information to an Environmentalist NGO, slowing the project down. It\'s a high-risk game; if you\'re caught, you\'ll lose everything.', apply: m => ({ ...m, pollution: m.pollution - 5, resources: m.resources - 3 }), nextPhase: 'end' },
                { text: 'Resign in protest', consequence: 'You take a moral stand, but you are now unemployed, with a black mark on your resume. Your family is back to square one.', apply: m => ({ ...m, happiness: m.happiness - 8, resources: m.resources - 5 }), nextPhase: 'end' },
            ]
        },
      'end': {
        story: "You've made your choice. The path you've taken has shaped your future, and influenced the world around you in small, but significant ways. The story continues...",
        choices: []
      }
    }
  },
  'Farmer': {
    initialPhase: 'start',
    phases: {
      'start': {
        story: "Lakshmi, 45, owns 3 acres of farmland in a drought-prone region. She grows rice and pulses, just enough to feed her family and sell in the local market. Every failed harvest pushes her deeper into debt. One year, a severe drought kills most of her crops. That same season, a contractor for the Industrialist, Mr. Kapoor, begins clearing a nearby forest, promising 'progress.' Lakshmi realizes nature is linked to her survival more deeply than she thought.",
        choices: [
          { text: 'Sell your land to the contractor and move to the city', consequence: 'You get a one-time payment that clears your debt, but you lose your way of life. Your family becomes part of the city\'s swelling, struggling population.', apply: m => ({ ...m, population: m.population + 4, biodiversity: m.biodiversity - 5, happiness: m.happiness - 3 }), nextPhase: 'cityLife' },
          { text: 'Switch to drought-resistant crops and invest in water-saving tech', consequence: 'It\'s a huge financial risk, requiring another loan. If it fails, you lose everything. If it works, you could become a model for the region.', apply: m => ({ ...m, resources: m.resources - 4, waterSupply: m.waterSupply + 10 }), nextPhase: 'techGamble' },
          { text: 'Organize local farmers to protest the deforestation', consequence: 'You fight to protect the source of your region\'s water, but you are opposing a powerful Industrialist and a Mayor who wants development.', apply: m => ({ ...m, happiness: m.happiness + 2, biodiversity: m.biodiversity + 1 }), nextPhase: 'protest' },
        ],
      },
      'cityLife': {
          story: "The city is a concrete maze. Your money is running out faster than you expected. Your sons can't find steady work. You hear that the land you sold is now the site of a new, heavily polluting factory. The smog in the city is worse than ever, and your grandchildren are developing coughs you recognize all too well.",
          choices: [
              { text: 'Join other displaced farmers in a lawsuit against the Industrialist', consequence: 'The legal battle is long and draining, but it could bring justice and compensation for thousands.', apply: m => ({ ...m, happiness: m.happiness - 2, resources: m.resources - 5 }), nextPhase: 'end' },
              { text: 'Find work in the very factory built on your old land', consequence: 'The irony is bitter, but the pay is steady. You become a cog in the machine that destroyed your past.', apply: m => ({ ...m, resources: m.resources + 3, pollution: m.pollution + 2 }), nextPhase: 'end' },
          ]
      },
      'techGamble': {
          story: "It was a difficult year, but the gamble paid off. While other farms withered, yours survived. Now, you have a surplus for the first time in years. The Mayor has taken notice and wants to subsidize your methods across the region, but this would involve partnering with Mr. Kapoor's corporation to supply the technology, giving him even more influence.",
          choices: [
              { text: 'Accept the Mayor\'s offer and partner with the corporation', consequence: 'Your methods spread, improving regional food security. But you feel uneasy about empowering the Industrialist who is also clearing forests.', apply: m => ({ ...m, resources: m.resources + 15, waterSupply: m.waterSupply + 10, pollution: m.pollution + 3 }), nextPhase: 'end' },
              { text: 'Decline the partnership and try to teach other farmers yourself', consequence: 'Your impact is smaller and slower, but it\'s grassroots and free from corporate control. It\'s a more sustainable, but less scalable, form of change.', apply: m => ({ ...m, resources: m.resources + 5, waterSupply: m.waterSupply + 4, happiness: m.happiness + 3 }), nextPhase: 'end' },
          ]
      },
      'protest': {
          story: "The protests are met with force. The Mayor, under pressure from the Industrialist, declares your gatherings illegal. One of your sons is arrested. You are now faced with a terrible choice: continue the fight for the forest and risk your son's future, or give up to secure his release.",
          choices: [
              { text: 'Give up the fight to get your son back', consequence: 'Your son is released, but your heart is heavy as you watch the bulldozers return. The forest, and your community\'s spirit, is broken.', apply: m => ({ ...m, happiness: m.happiness - 10, biodiversity: m.biodiversity - 15 }), nextPhase: 'end' },
              { text: 'Double down, using your son\'s arrest to attract national attention', consequence: 'An Environmentalist NGO gets involved, turning your local struggle into a national issue. You might save the forest, but your son could face serious charges.', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: m.pollution - 5, biodiversity: m.biodiversity + 10 }), nextPhase: 'end' },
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
        story: "Mr. Kapoor, 52, runs a steel and cement empire. His company employs thousands and powers the construction boom. An international news outlet exposes his company’s pollution. Share prices tumble, and activists protest outside his office. His teenage son confronts him: 'Dad, why do you say you build the future if people can’t breathe in it?' The question, mixed with the financial crisis, forces him to a crossroads.",
        choices: [
          { text: 'Launch a massive PR campaign to "greenwash" your image', consequence: 'You buy time with slick ads about sustainability, while changing nothing. Profits might recover, but you risk an even bigger scandal if the truth comes out.', apply: m => ({ ...m, pollution: m.pollution + 5, happiness: m.happiness - 3, resources: m.resources + 5 }), nextPhase: 'greenwash' },
          { text: 'Invest heavily in cutting-edge green technology', consequence: 'This will be hugely expensive, tanking short-term profits and angering shareholders. But it could make your company a true leader in a new, sustainable industry.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 15), climateStability: m.climateStability + 10, resources: m.resources - 10 }), nextPhase: 'greenTech' },
          { text: 'Use your political influence to crush the protests and silence the media', consequence: 'It\'s a brutal, effective short-term solution. The protests stop, and the news cycle moves on. But you\'ve made dangerous enemies and pushed the city further into a health crisis.', apply: m => ({ ...m, resources: m.resources + 8, pollution: m.pollution + 10, happiness: m.happiness - 15 }), nextPhase: 'crushDissent' },
        ],
      },
       'greenwash': {
          story: "The greenwashing campaign is a surprising success. The public seems to have a short memory. Now, the Mayor is offering massive tax breaks for a new factory in a pristine coastal area, home to fragile mangrove ecosystems. It's a golden opportunity for expansion, but it would be a blatant contradiction of your new 'green' image.",
          choices: [
              { text: 'Accept the offer and build the factory, but do it secretly', consequence: 'Profits skyrocket, but the environmental damage is immense. The secrecy makes it a ticking time bomb.', apply: m => ({ ...m, resources: m.resources + 20, pollution: m.pollution + 15, biodiversity: m.biodiversity - 10 }), nextPhase: 'end' },
              { text: 'Publicly decline the offer, citing your commitment to the environment', consequence: 'Your green credentials soar, and your brand becomes trusted. But you miss out on a massive financial opportunity, and a rival industrialist might take it.', apply: m => ({ ...m, happiness: m.happiness + 5, resources: m.resources - 5, biodiversity: m.biodiversity + 2 }), nextPhase: 'end' },
          ]
      },
      'greenTech': {
          story: "The transition is painful. You had to lay off workers from old plants, causing public anger. But your new green cement is starting to attract attention from a visionary Scientist. She proposes a partnership to develop a revolutionary carbon-negative building material. It's a long shot, but it could change the world. However, it would require you to share patents and control, something you've never done.",
          choices: [
              { text: 'Form an open partnership with the Scientist', consequence: 'Together, you create a world-changing technology. Your company becomes a symbol of hope, not greed.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 20), climateStability: m.climateStability + 15, resources: m.resources + 5 }), nextPhase: 'end' },
              { text: 'Try to acquire her research and develop it in-house', consequence: 'You maintain full control and stand to make trillions. But the Scientist refuses, and the technology gets locked in a legal battle for years.', apply: m => ({ ...m, resources: m.resources - 3, happiness: m.happiness - 2 }), nextPhase: 'end' },
          ]
      },
      'crushDissent': {
          story: "You've silenced your critics, but the city is paying the price. Healthcare costs have skyrocketed due to respiratory illnesses. A group of radicalized citizens, led by a woman named Ananya, has started sabotaging your factories. The damages are minor for now, but their movement is growing. Your head of security suggests a crackdown.",
          choices: [
              { text: 'Authorize a harsh crackdown to make an example of them', consequence: 'The sabotage stops, but you have blood on your hands. The city becomes a police state, and your son looks at you with fear.', apply: m => ({ ...m, pollution: m.pollution + 5, happiness: m.happiness - 20 }), nextPhase: 'end' },
              { text: 'Secretly meet with the leader, Ananya, and offer a compromise', consequence: 'It\'s a sign of weakness, but it might prevent further violence. A dialogue could lead to unforeseen solutions, or it could be a trap.', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: m.pollution - 5 }), nextPhase: 'end' },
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
        story: "Mayor Ayesha Khan, 44, governs a fast-growing coastal city. A devastating cyclone destroys thousands of homes. Relief camps overflow, and citizens cry for leadership. She must rebuild, but how? The Industrialist, Mr. Kapoor, wants to fast-track new factories for jobs. Environmentalists are pleading to restore the coastal mangroves that could have lessened the storm's impact.",
        choices: [
          { text: 'Prioritize industrial rebuilding for quick jobs and economic recovery', consequence: 'Jobs return and people get back on their feet, but the city remains vulnerable to the next storm, and pollution worsens.', apply: m => ({ ...m, resources: m.resources + 10, pollution: m.pollution + 10, happiness: m.happiness + 3, climateStability: m.climateStability - 5 }), nextPhase: 'industrialRebuild' },
          { text: 'Invest in green infrastructure: rebuild homes sustainably and restore mangroves', consequence: 'It\'s expensive and slow, angering the unemployed. But it makes the city resilient for the future and improves quality of life.', apply: m => ({ ...m, resources: m.resources - 10, happiness: m.happiness + 7, climateStability: m.climateStability + 5, biodiversity: m.biodiversity + 5 }), nextPhase: 'greenRebuild' },
          { text: 'Attempt a balance: some industry, some green projects', consequence: 'You spread resources thin, making progress on all fronts slow. You risk pleasing no one and being seen as an indecisive leader.', apply: m => ({ ...m, resources: m.resources - 2, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2), climateStability: m.climateStability + 1 }), nextPhase: 'balancedRebuild' },
        ],
      },
      'industrialRebuild': {
        story: "The city's economy is roaring back to life, but at a cost. The air is thick with smog and another, even stronger, cyclone is forecast to hit. A scientist from the national university warns you that the new industrial zone is directly in the storm's predicted path. Evacuating would mean admitting your strategy was flawed and would cause panic.",
        choices: [
          { text: 'Issue a mandatory evacuation order based on the scientist\'s warning', consequence: 'You save thousands of lives, but the economic damage is catastrophic. Your political career is likely over.', apply: m => ({ ...m, population: m.population - 20, resources: m.resources - 15, happiness: m.happiness - 10 }), nextPhase: 'end' },
          { text: 'Downplay the risk and focus on reinforcing the existing structures', consequence: 'You avoid panic and an economic shutdown. If the storm misses or is weaker than predicted, you are a hero. If not, the consequences are unthinkable.', apply: m => ({ ...m, happiness: m.happiness + 2 }), nextPhase: 'gambleStorm' },
        ]
      },
      'gambleStorm': {
          story: "The storm hits with unimaginable fury. The new factories are torn to shreds, and the death toll is staggering. You are disgraced, a pariah. In the aftermath, a surprising figure emerges to help lead the recovery: a citizen activist named Ananya, who had been protesting the factories all along.",
          choices: [
              { text: 'Publicly apologize and support Ananya\'s leadership', consequence: 'It is a humbling act, but it helps the city heal. You step down, your legacy forever tarnished, but you have done one last right thing.', apply: m => ({ ...m, happiness: m.happiness + 20, population: m.population - 50, resources: m.resources - 20 }), nextPhase: 'end' },
              { text: 'Flee the city in shame', consequence: 'You escape the consequences of your actions, but the city descends into chaos without leadership.', apply: m => ({ ...m, happiness: m.happiness - 50, population: m.population - 50, resources: m.resources - 20 }), nextPhase: 'end' },
          ]
      },
      'greenRebuild': {
          story: "Years later, your city is a global model for sustainability. The restored mangroves are thriving, and the eco-housing has withstood several storms. However, the city's 'slow' economy has led to high unemployment among the youth. A student activist, Ravi, is gaining popularity by arguing that your green policies have stifled opportunity.",
          choices: [
              { text: 'Launch a "Green Jobs" initiative, funding startups in sustainable tech', consequence: 'You create new opportunities for the youth, proving that sustainability and economy can coexist. It requires a new wave of investment and taxes.', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness + 5, climateStability: m.climateStability + 2 }), nextPhase: 'end' },
              { text: 'Ignore the criticism, believing your long-term vision is correct', consequence: 'You maintain your course, but a generational divide appears in your city. The youth feel left behind, creating social unrest.', apply: m => ({ ...m, happiness: m.happiness - 7, population: m.population + 2 }), nextPhase: 'end' },
          ]
      },
      'balancedRebuild': {
          story: "Your balanced approach has led to a city that is... okay. It's not a polluted wasteland, nor is it a green paradise. It's a city of compromises. Now, a Global Leader is proposing a worldwide carbon tax treaty. Signing it would force your city's remaining industries to clean up or shut down. Refusing would isolate your city from a growing global consensus.",
          choices: [
              { text: 'Sign the treaty and embrace a fully green economy', consequence: 'You face immediate economic backlash but position your city for a sustainable future. It\'s a bold, risky move.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 10), resources: m.resources - 5, climateStability: m.climateStability + 8 }), nextPhase: 'end' },
              { text: 'Refuse to sign, protecting your local industries', consequence: 'You are hailed as a local hero by some, but your city becomes known as a \'pollution haven\'. You attract dirty industries, but your citizens\' health suffers.', apply: m => ({ ...m, pollution: m.pollution + 12, resources: m.resources + 8, happiness: m.happiness - 6 }), nextPhase: 'end' },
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
        story: "Dr. Meera Rao, 38, a climate scientist, works in a lab funded by both universities and corporations. Her team discovers a breakthrough in carbon capture technology. It's revolutionary. But the corporation that part-funds her lab, run by Mr. Kapoor, wants to buy the patent and monopolize it. At the same time, an Environmentalist, Carlos Mendes, pleads with her to release it open-source for the good of humanity.",
        choices: [
          { text: 'Sell the patent to the corporation', consequence: 'The technology is rolled out quickly, but it\'s expensive and only available to rich nations. You become wealthy but are called a traitor by the scientific community.', apply: m => ({ ...m, resources: m.resources + 5, climateStability: m.climateStability + 5, happiness: m.happiness - 2, pollution: Math.max(0, m.pollution - 5) }), nextPhase: 'sellOut' },
          { text: 'Release the technology open-source', consequence: 'It becomes available to everyone, fostering global collaboration. But development is slow, and many poorer nations lack the resources to implement it. Mr. Kapoor sues you.', apply: m => ({ ...m, climateStability: m.climateStability + 10, happiness: m.happiness + 5, resources: m.resources - 3 }), nextPhase: 'openSource' },
          { text: 'Keep the research secret and continue refining it', consequence: 'You hope to make it even better and cheaper before release, but you risk the technology never seeing the light of day if your funding is cut or something happens to you.', apply: m => ({ ...m, happiness: m.happiness - 1 }), nextPhase: 'refineSecretly' },
        ],
      },
      'sellOut': {
          story: "The carbon capture devices are being installed on factories worldwide, but the cost is passed on to consumers. Global inequality is rising. You are living a life of luxury, but you are ostracized. One day, a young student, Ravi, who you once mentored, contacts you. He has an idea for a low-cost version of your technology but needs your help.",
          choices: [
              { text: 'Secretly fund and mentor him', consequence: 'You risk breaching your contract with Kapoor\'s company, which could lead to financial ruin and prison. But it\'s a chance to redeem yourself.', apply: m => ({ ...m, climateStability: m.climateStability + 8, happiness: m.happiness + 4 }), nextPhase: 'end' },
              { text: 'Ignore him to protect your new life', consequence: 'You secure your own comfort, but you turn your back on your own ideals and a chance to right your wrongs.', apply: m => ({ ...m, happiness: m.happiness - 5 }), nextPhase: 'end' },
          ]
      },
      'openSource': {
          story: "The open-source community is vibrant, but progress is chaotic. Your technology is being adapted in ways you never imagined, some brilliant, some dangerous. Mr. Kapoor's lawsuit is draining your time and money. A group of farmers in a drought-stricken region has adapted your tech to pull water from the air, but it's destabilizing the local climate.",
          choices: [
              { text: 'Intervene and try to regulate the use of your technology', consequence: 'You spend your time fighting legal battles and ethical debates, becoming more of a politician than a scientist. The purity of open-source is compromised.', apply: m => ({ ...m, happiness: m.happiness - 3, climateStability: m.climateStability - 2 }), nextPhase: 'end' },
              { text: 'Let it evolve, believing in the wisdom of the crowd', consequence: 'You stick to your ideals. Some amazing innovations emerge, but some disasters occur too. You have unleashed a powerful, uncontrollable force upon the world.', apply: m => ({ ...m, climateStability: m.climateStability + 12, biodiversity: m.biodiversity - 5 }), nextPhase: 'end' },
          ]
      },
      'refineSecretly': {
          story: "After another year of secret work, your technology is now twice as efficient and half as expensive. But your lab is being shut down due to 'budget cuts'—a move you know was orchestrated by Mr. Kapoor. You have one night to get all your research out before the lab is sealed.",
          choices: [
              { text: 'Leak all the data online, anonymously', consequence: 'The technology is out there, free for all. But it is un-tested at this new level, and you have no control over how it is used. You become a ghost, forever looking over your shoulder.', apply: m => ({ ...m, climateStability: m.climateStability + 20, happiness: m.happiness + 10 }), nextPhase: 'end' },
              { text: 'Destroy the research to prevent it from being stolen by Kapoor', consequence: 'You protect your life\'s work from being misused, but humanity loses a vital tool. The secret dies with your project.', apply: m => ({ ...m, happiness: m.happiness - 15 }), nextPhase: 'end' },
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
        story: "Carlos Mendes, 41, leads a global NGO focused on saving rainforests. A government, influenced by Industrialist Mr. Kapoor, grants logging rights in a vast, pristine part of the Amazon, home to uncontacted tribes. His NGO is the only barrier. His team is exhausted, and his funding is running low.",
        choices: [
          { text: 'Launch a high-profile, aggressive global protest campaign', consequence: 'You get massive media attention and donations, but it pushes the government and corporation into a defensive corner, making them less likely to negotiate.', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: Math.max(0, m.pollution-2), biodiversity: m.biodiversity + 3 }), nextPhase: 'protest' },
          { text: 'Use your limited funds for direct action: blockading logging roads', consequence: 'It\'s a direct, physical intervention that can delay the logging. But it\'s dangerous, and your activists risk arrest and violence.', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, resources: m.resources - 2 }), nextPhase: 'directAction' },
          { text: 'Engage in quiet, back-channel negotiations with the corporation', consequence: 'You might be able to save a portion of the forest by compromising, but your base will accuse you of selling out. It feels cynical, but it might be pragmatic.', apply: m => ({ ...m, biodiversity: m.biodiversity + 2, happiness: m.happiness - 1 }), nextPhase: 'negotiate' },
        ],
      },
      'protest': {
          story: "The campaign is a success. #SaveTheLungsOfEarth is trending worldwide. A Global Leader, President Elena Torres, publicly condemns the logging. The government is furious at the international pressure and threatens to expel your NGO from the country.",
          choices: [
              { text: 'Leverage the global pressure and demand a full reversal of the logging rights', consequence: 'It\'s a high-stakes gamble. You could win big, or you could be kicked out, leaving the forest and its people with no protection.', apply: m => ({ ...m, biodiversity: m.biodiversity + 10, happiness: m.happiness + 5 }), nextPhase: 'end' },
              { text: 'Use the moment to negotiate from a position of strength', consequence: 'You might secure a better deal than you could have before, but some of your more radical supporters will see any compromise as a betrayal.', apply: m => ({ ...m, biodiversity: m.biodiversity + 7, happiness: m.happiness + 2 }), nextPhase: 'end' },
          ]
      },
      'directAction': {
          story: "The blockade is holding, but tensions are high. A young student activist, Ravi, has joined your cause and has become a charismatic leader on the front lines. The logging company has hired private security who are becoming increasingly aggressive. There's a real risk of bloodshed.",
          choices: [
              { text: 'Pull back to de-escalate the situation', consequence: 'You avoid violence, but the logging resumes the moment you leave. You\'ve lost the ground you fought so hard to hold.', apply: m => ({ ...m, biodiversity: m.biodiversity - 10, happiness: m.happiness - 5 }), nextPhase: 'end' },
              { text: 'Hold your ground, hoping the media attention will prevent violence', consequence: 'You put your activists, including Ravi, in grave danger. If it works, you are heroes. If it goes wrong, the tragedy could galvanize the world or shatter your movement.', apply: m => ({ ...m, biodiversity: m.biodiversity + 8, happiness: m.happiness - 2 }), nextPhase: 'end' },
          ]
      },
      'negotiate': {
          story: "Your secret negotiations with Mr. Kapoor's company yield a surprising result. He agrees to preserve 50% of the forest and invest in a bio-research lab co-managed by your NGO. It's a huge win, but the deal requires your public endorsement of his company as a 'reformed' entity. The rest of the forest will still be logged.",
          choices: [
              { text: 'Accept the deal and publicly endorse the company', consequence: 'You save half the forest, a tangible victory. But you are forever tied to a greenwashing campaign, and you lose the trust of many allies.', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, pollution: m.pollution + 5, resources: m.resources + 5 }), nextPhase: 'end' },
              { text: 'Reject the deal, unwilling to compromise your principles', consequence: 'You maintain your moral purity, but the deal is off the table. The company proceeds to log the entire forest, and you are left with nothing but your integrity.', apply: m => ({ ...m, biodiversity: m.biodiversity - 10, happiness: m.happiness - 4 }), nextPhase: 'end' },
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
        story: "President Elena Torres, 55, governs a powerful nation. She rose from poverty to power, promising prosperity. Now she faces climate disasters, mass migrations, and pressure from corporations and citizens alike. A heatwave kills thousands in her nation’s capital. Citizens protest in fury. At the same time, neighboring nations close their borders, fearing a wave of climate refugees from your nation.",
        choices: [
          { text: 'Declare a national climate emergency and sign ambitious global treaties', consequence: 'You take a bold moral lead, inspiring global action. But powerful industries revolt, the economy slows, and you are accused of sacrificing national interests.', apply: m => ({...m, climateStability: m.climateStability + 15, happiness: m.happiness + 10, resources: m.resources - 5, pollution: Math.max(0, m.pollution - 10) }), nextPhase: 'treaty' },
          { text: 'Focus on national adaptation: build sea walls, secure resources, and close borders', consequence: 'You prioritize your own nation\'s survival, a popular move domestically. But you are condemned internationally, and the global refugee crisis worsens, leading to instability.', apply: m => ({...m, happiness: m.happiness - 10, resources: m.resources + 5, climateStability: m.climateStability - 5 }), nextPhase: 'fortress' },
          { text: 'Use the crisis to militarize and secure resources abroad', consequence: 'You project strength and secure vital resources like water and rare minerals from weaker nations. Your nation prospers in the short-term, but you risk sparking resource wars.', apply: m => ({...m, resources: m.resources + 10, happiness: m.happiness - 15, pollution: m.pollution + 10, climateStability: m.climateStability - 8 }), nextPhase: 'militarize' },
        ],
      },
      'treaty': {
          story: "Your commitment to the global treaties has made you a climate hero, but your economy is struggling. The Industrialist, Mr. Kapoor, whose businesses are hit hard by the new carbon taxes, is funding your political opponents and stoking public anger about job losses. You have a choice: stay the course or compromise.",
          choices: [
              { text: 'Stay the course, believing the green transition will eventually create new jobs', consequence: 'It\'s a test of political will. If you can weather the storm, you may lead your nation into a new era of sustainable prosperity. If you fail, you will be a cautionary tale.', apply: m => ({ ...m, climateStability: m.climateStability + 5, resources: m.resources - 3, happiness: m.happiness - 4 }), nextPhase: 'end' },
              { text: 'Offer subsidies and tax breaks to industries that "try" to go green', consequence: 'This is a compromise that eases the economic pain and quiets your opposition. But it also creates loopholes that allow for rampant greenwashing, weakening the impact of your policies.', apply: m => ({ ...m, climateStability: m.climateStability - 3, resources: m.resources + 2, happiness: m.happiness + 2 }), nextPhase: 'end' },
          ]
      },
      'fortress': {
          story: "Your 'Fortress Nation' policy has worked, in a grim sort of way. Your nation is stable, while the world outside descends into chaos. Now, a brilliant scientist, Dr. Meera Rao, seeks asylum, offering a revolutionary technology for atmospheric carbon capture. Granting her asylum would be a violation of your own strict border policies and would anger the corporation she fled from.",
          choices: [
              { text: 'Grant her asylum and classify her technology as a national asset', consequence: 'You gain a massive technological advantage, allowing you to potentially reverse climate change for your own benefit. But you set a dangerous precedent of hoarding life-saving tech.', apply: m => ({ ...m, climateStability: m.climateStability + 10 }), nextPhase: 'end' },
              { text: 'Deny her asylum to maintain your border policy', consequence: 'You uphold your law, but you lose a chance to secure a technology that could guarantee your nation\'s long-term survival. Dr. Rao is captured by corporate agents.', apply: m => ({ ...m, happiness: m.happiness - 5 }), nextPhase: 'end' },
          ]
      },
      'militarize': {
          story: "Your resource grabs have been successful, but they have united the world against you. A coalition of nations, urged on by the environmentalist Carlos Mendes, has imposed crippling sanctions. Your people have resources, but they are isolated and paranoid. The world is on the brink of a major war.",
          choices: [
              { text: 'De-escalate, offering to share resources in exchange for lifting sanctions', consequence: 'It is a humbling climb-down, but it could avert a global war and begin a new era of cooperation. Your military leadership will see it as a betrayal.', apply: m => ({ ...m, resources: m.resources - 8, happiness: m.happiness + 10, climateStability: m.climateStability + 5 }), nextPhase: 'end' },
              { text: 'Launch a pre-emptive strike to break the coalition', consequence: 'You plunge the world into a devastating war, a conflict from which the planet may never recover, regardless of who wins.', apply: m => ({ ...m, resources: m.resources - 20, happiness: m.happiness - 50, pollution: m.pollution + 40, biodiversity: m.biodiversity - 30 }), nextPhase: 'end' },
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
