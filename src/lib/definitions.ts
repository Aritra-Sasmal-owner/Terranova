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
          { text: 'Ignore the issue', consequence: 'Life is easier for you, but garbage mountains grow, mosquitoes spread, and your daughter’s health worsens.', apply: m => ({ ...m, pollution: m.pollution + 3, happiness: m.happiness - 2, healthcareCost: m.healthcareCost + 2 }), nextPhase: 'ignoreOutcome' },
        ]
      },
      'cleanupOutcome': {
        story: "The cleanup was a success, but the root of the problem remains. The local factory continues to dump waste into the river. The energy from the cleanup is fading, and people are looking to you for the next step.",
        choices: [
          { text: 'Organize a protest at the factory', consequence: 'The protest gains media attention, pressuring the industrialist and mayor, but you are branded a troublemaker.', apply: m => ({...m, happiness: m.happiness + 5, pollution: m.pollution - 1}), nextPhase: 'end'},
          { text: 'Start a recycling initiative', consequence: 'The initiative is a small, but concrete step. It reduces waste and creates a sense of empowerment, but does little to stop the large-scale pollution.', apply: m => ({...m, resources: m.resources + 2, pollution: m.pollution - 1}), nextPhase: 'end' },
          { text: 'Focus on your family', consequence: 'You decide you\'ve done your part. You focus on your own home, but the pollution continues to affect your daughter.', apply: m => ({...m, happiness: m.happiness - 2}), nextPhase: 'end'}
        ]
      },
      'meetingOutcome': {
        story: "Your voice was heard, and small changes are happening. But the wheels of bureaucracy turn slowly. A new mega-project is proposed that threatens a local park. You have a small platform now, what do you do?",
        choices: [
          { text: 'Use your platform to oppose the project', consequence: 'You rally support and manage to save the park, but make powerful enemies in the process.', apply: m => ({...m, biodiversity: m.biodiversity + 5, happiness: m.happiness + 2}), nextPhase: 'end'},
          { text: 'Negotiate for a smaller, greener project', consequence: 'You manage a compromise, a smaller park is saved but the project still goes ahead, a partial victory.', apply: m => ({...m, biodiversity: m.biodiversity + 2, happiness: m.happiness + 1}), nextPhase: 'end'},
          { text: 'Step back and let others lead', consequence: 'The project goes ahead, the park is lost. You feel a sense of defeat, but also relief from the pressure.', apply: m => ({...m, biodiversity: m.biodiversity - 5, happiness: m.happiness - 3}), nextPhase: 'end'},
        ]
      },
      'ignoreOutcome': {
        story: "You tried to ignore it, but the problem has gotten worse. Your daughter's asthma is severe, and the doctor says it's the pollution. You feel a surge of guilt and anger. It's no longer possible to look away.",
        choices: [
          { text: 'Move to a cleaner neighborhood', consequence: 'Your family\'s health improves, but you leave the problem behind for others. The city continues to decline.', apply: m => ({...m, happiness: m.happiness + 5, population: m.population - 4}), nextPhase: 'end'},
          { text: 'Dedicate yourself to activism', consequence: 'You channel your anger into action, becoming a powerful voice for change, but it consumes your life.', apply: m => ({...m, pollution: m.pollution - 5, happiness: m.happiness - 2}), nextPhase: 'end'},
          { text: 'Seek legal action against polluters', consequence: 'The legal battle is long and expensive, but could set a precedent for corporate accountability.', apply: m => ({...m, resources: m.resources - 5, pollution: m.pollution - 2}), nextPhase: 'end'},
        ]
      },
      'end': {
        story: "You've made your choices and faced the consequences. The city has changed, for better or worse. What's next is uncertain, but your actions have left a mark.",
        choices: []
      }
    }
  },
  'Student': {
    initialPhase: 'start',
    phases: {
      'start': {
        story: "Ravi, 19, studies computer science in a suburban college. His family is middle-class farmers, struggling with erratic monsoons. He is the first in his family to go to college, carrying their hopes. Ravi spends mornings in crowded classrooms and evenings freelancing online to send money home. He notices that his college cafeteria wastes food daily, while at home his parents worry about failed crops. He feels a gap between the “tech future” his teachers talk about and the climate reality his family lives in. During summer, his village floods after heavy rains. His family loses stored grain, and his younger brother falls ill. Ravi feels helpless, stuck between two worlds — the academic one and the real one suffering outside.",
        choices: [
          { text: 'Create a campus zero-waste movement', consequence: 'You inspire peers and reduce waste, but risk ridicule and have less time for studies.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 2), happiness: m.happiness + 4, resources: m.resources + 1 }), nextPhase: 'end' },
          { text: 'Develop a farmer’s app', consequence: 'Farmers gain weather alerts, helping your family—but your grades slip.', apply: m => ({ ...m, resources: m.resources + 3, happiness: m.happiness + 1 }), nextPhase: 'end' },
          { text: 'Stay focused on studies', consequence: 'You secure your career path, but guilt gnaws at you as your family struggles.', apply: m => ({ ...m, happiness: m.happiness - 1 }), nextPhase: 'end' },
        ],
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
        story: "Lakshmi, 45, owns 3 acres of farmland in a drought-prone region. She grows rice and pulses, just enough to feed her family and sell in the local market. Her mornings start at sunrise, tending fields with her two sons. She watches the sky constantly, praying for rain. Every failed harvest pushes her deeper into debt to local moneylenders. She remembers her father saying that rains used to be predictable, but now the clouds come late, or not at all. One year, a drought kills most of her crops. She must sell her jewelry to repay loans. That same season, a nearby forest is cut down by a contractor promising “better farmland.” Wildlife flee, soil dries faster, and snakes invade fields. Lakshmi realizes nature is linked to her survival more deeply than she thought.",
        choices: [
          { text: 'Clear forest for more farmland', consequence: 'Short-term food security, but soil erodes and water vanishes, worsening future droughts.', apply: m => ({ ...m, resources: m.resources + 10, biodiversity: m.biodiversity - 15, waterSupply: m.waterSupply - 10, climateStability: m.climateStability - 5 }), nextPhase: 'end' },
          { text: 'Adopt water-saving methods', consequence: 'Expensive to start, but your farm becomes more resilient, inspiring others.', apply: m => ({ ...m, waterSupply: m.waterSupply + 10, resources: m.resources - 2, happiness: m.happiness + 2 }), nextPhase: 'end' },
          { text: 'Join a farming collective', consequence: 'Sharing resources stabilizes lives—but requires patience and trust.', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness + 3 }), nextPhase: 'end' },
        ],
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
        story: "Mr. Kapoor, 52, runs a steel and cement empire. His company employs thousands and powers the construction boom. He lives in a glass tower, away from the smoke of his factories. Each day begins with boardroom meetings where investors demand higher profits. He funds charity schools and hospitals but knows in his heart that his factories blacken rivers and skies. His teenage son once asked him: “Dad, why do you say you build the future if people can’t breathe in it?” The question haunts him. An international news outlet exposes his company’s pollution. Share prices tumble, and activists protest outside his office. Suddenly, profit versus responsibility is no longer a distant debate — it’s personal.",
        choices: [
          { text: 'Double down on profits', consequence: 'Share prices soar and workers are fed, but global outrage grows and health crises worsen.', apply: m => ({ ...m, resources: m.resources + 15, pollution: m.pollution + 20, happiness: m.happiness - 10, healthcareCost: m.healthcareCost + 10 }), nextPhase: 'end' },
          { text: 'Invest in green tech', consequence: 'You lose short-term profit but gain long-term trust, creating sustainable growth.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 10), climateStability: m.climateStability + 7, resources: m.resources - 5, happiness: m.happiness + 5 }), nextPhase: 'end' },
          { text: 'Greenwash with ads', consequence: 'You buy time with fake campaigns, but risk exposure and a greater collapse later.', apply: m => ({ ...m, pollution: m.pollution + 5, happiness: m.happiness - 3 }), nextPhase: 'end' },
        ],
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
        story: "Mayor Ayesha Khan, 44, governs a fast-growing coastal city. Migrants arrive daily, industries demand land, and floods threaten slums. She once dreamed of being an architect, but politics became her way of building the city she imagined. Her office is flooded with petitions: workers ask for jobs, parents demand clean water, activists beg her to save mangroves. Each choice angers someone. With elections near, her rivals spread rumors that she is “anti-development.” A devastating cyclone destroys thousands of homes. Relief camps overflow, and citizens cry for leadership. She must rebuild, but how?",
        choices: [
          { text: 'Prioritize industries', consequence: 'Jobs return quickly, but pollution rises and the city remains fragile to future storms.', apply: m => ({ ...m, resources: m.resources + 10, pollution: m.pollution + 10, happiness: m.happiness + 3, climateStability: m.climateStability - 5 }), nextPhase: 'end' },
          { text: 'Rebuild eco-housing & defenses', consequence: 'Expensive and slow, but resilient housing saves lives in the long run.', apply: m => ({ ...m, resources: m.resources - 10, happiness: m.happiness + 7, climateStability: m.climateStability + 5, biodiversity: m.biodiversity + 5 }), nextPhase: 'end' },
          { text: 'Balance both slowly', consequence: 'You spread resources thin, causing short-term unrest but potential long-term stability.', apply: m => ({ ...m, resources: m.resources - 2, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2), climateStability: m.climateStability + 1 }), nextPhase: 'end' },
        ],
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
        story: "Dr. Meera Rao, 38, a climate scientist, works in a lab funded by both universities and corporations. She spends late nights staring at models predicting rising seas swallowing coastal cities by 2070. Her work is her passion, but politics and funding wars drain her energy. Companies want patents, governments want control, and activists demand immediate solutions. She secretly fears burnout but continues, fueled by the idea that her young niece might inherit a safer Earth. Her team discovers a breakthrough in carbon capture technology — but corporations offer to buy it for billions, planning to monopolize it. She must decide whether to share freely, risking slow adoption, or sell it, ensuring quick rollout but limited access.",
        choices: [
          { text: 'Open-source the tech', consequence: 'It benefits all nations, but risks slow implementation and exploitation by others.', apply: m => ({ ...m, climateStability: m.climateStability + 10, happiness: m.happiness + 5 }), nextPhase: 'end' },
          { text: 'Sell to corporations', consequence: 'Fast adoption is guaranteed, but rich nations benefit first, leaving poorer regions behind.', apply: m => ({ ...m, resources: m.resources + 5, climateStability: m.climateStability + 5, happiness: m.happiness - 2 }), nextPhase: 'end' },
          { text: 'Abandon the research', consequence: 'You protect your sanity from the immense pressure, but humanity loses a vital chance at hope.', apply: m => ({ ...m, happiness: m.happiness - 5 }), nextPhase: 'end' },
        ],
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
        story: "Carlos Mendes, 41, leads a global NGO focused on saving rainforests. His father was a logger, but after witnessing forest destruction, Carlos dedicated his life to protecting nature. He travels constantly, giving speeches, meeting donors, organizing protests. His phone buzzes with both praise and threats. Funding is unstable, and he often wonders if his sacrifices (missed family time, health issues) are worth it. A government grants logging rights to a multinational company, endangering indigenous communities and wildlife. His NGO is the only barrier.",
        choices: [
          { text: 'Launch global protests', consequence: 'You raise global visibility for the cause, but risk violence and imprisonment for your followers.', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: Math.max(0, m.pollution-2) }), nextPhase: 'end' },
          { text: 'Negotiate with leaders', consequence: 'You may save part of the forest, but risk being accused of compromise by fellow activists.', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, climateStability: m.climateStability + 2, happiness: m.happiness + 1 }), nextPhase: 'end' },
          { text: 'Focus on one area', consequence: 'You protect a smaller region successfully, but are forced to watch as the rest of the forest falls.', apply: m => ({ ...m, biodiversity: m.biodiversity + 10, happiness: m.happiness + 2 }), nextPhase: 'end' },
        ],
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
        story: "President Elena Torres, 55, governs a powerful nation. She rose from poverty to power, promising prosperity. Now she faces climate disasters, mass migrations, and pressure from corporations and citizens alike. Her cabinet meetings are filled with conflicts: generals demand military buildup, economists warn of recession, and scientists plead for action. Every choice risks unrest, alliances, or even war. A heatwave kills thousands in her nation’s capital. Citizens protest in fury, demanding accountability. At the same time, neighboring nations close borders, fearing refugees.",
        choices: [
          { text: 'Sign global climate treaties', consequence: 'You gain allies and secure long-term survival, but anger powerful industries and risk economic slowdown.', apply: m => ({...m, climateStability: m.climateStability + 15, happiness: m.happiness + 10, resources: m.resources - 5}), nextPhase: 'end' },
          { text: 'Turn inward', consequence: 'You guard borders and prioritize the domestic economy, but isolate your nation and increase global refugee suffering.', apply: m => ({...m, happiness: m.happiness - 10, resources: m.resources + 5}), nextPhase: 'end' },
          { text: 'Militarize resources', consequence: 'You secure short-term power for your nation, but spark dangerous global conflicts and widespread distrust.', apply: m => ({...m, resources: m.resources + 10, happiness: m.happiness - 15, pollution: m.pollution + 10}), nextPhase: 'end' },
        ],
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
