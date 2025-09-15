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
  { name: 'Citizen', Icon: User, avatar: 'citizen-avatar' },
  { name: 'Student', Icon: GraduationCap, avatar: 'student-avatar' },
  { name: 'Mayor', Icon: Building, avatar: 'mayor-avatar' },
  { name: 'Environmentalist', Icon: HandHelping, avatar: 'environmentalist-avatar' },
  { name: 'Industrialist', Icon: Factory, avatar: 'industrialist-avatar' },
  { name: 'Farmer', Icon: Tractor, avatar: 'farmer-avatar' },
  { name: 'Scientist', Icon: FlaskConical, avatar: 'scientist-avatar' },
];

export const ENDGAME_ROLE: Role = { name: 'National / Global Leader', Icon: Globe, avatar: 'leader-avatar' };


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
        story: "Ananya, 34, returns home to find her daughter coughing again. The city’s air is thick with smog, garbage piles near the street corner, and the river once clear now reeks. That night, during a blackout, her daughter asks, “Mama, why don’t we see the stars anymore?” Ananya feels something stir inside her.",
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
        story: "Ravi, 19, studies computer science while his family farms back home. One summer, a flood destroys his family’s crops. In the college cafeteria, he watches food being wasted daily and feels the sting of injustice. Torn between studies and action, he wonders how to bridge his two worlds.",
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
        story: "Lakshmi, 45, wakes to cracked soil and withering crops. The rains no longer come as they did in her childhood. Debt grows, and her family’s survival depends on her decisions. A contractor offers to clear nearby forest land for farming.",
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
        story: "Mr. Kapoor, 52, sits in his glass tower as smog hides the horizon. Factories roar, investors cheer profits, but rivers run black. His son asks, “Dad, why do people say your company is killing the city?” For the first time, Kapoor cannot sleep.",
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
        story: "Cyclones flood Mayor Ayesha’s coastal city. Slums drown, factories collapse, citizens rage. Elections loom, advisors demand industry revival, but activists beg to save mangroves. Driving through devastation, Ayesha realizes her choices may decide the city’s survival.",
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
        story: "Dr. Meera Rao, 38, discovers a breakthrough carbon-capture method. Corporations offer billions to buy and control it, while activists beg her to release it freely. Governments pressure her to act fast as climate disasters worsen. She stands at the crossroads of science and power.",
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
        story: "Carlos, 41, leads a rainforest NGO. A government has approved mass logging in indigenous lands. Activists look to him for leadership, but he is exhausted from years of sacrifice. Bulldozers approach the forest edge.",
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
        story: "President Elena Torres, 55, faces a national crisis: a deadly heatwave has killed thousands. Citizens protest, industries demand protection, and neighboring countries close borders against climate refugees. Elena must decide the future path of her nation.",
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
