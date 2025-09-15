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
  description: string;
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

export type GameAction = {
  name: string;
  description: string;
  role: RoleName;
  apply: (metrics: CityMetrics) => CityMetrics;
};

export const ROLES: Role[] = [
  { name: 'Citizen', description: 'The everyday hero, whose small actions can create powerful social momentum.', Icon: User, avatar: 'citizen-avatar' },
  { name: 'Student', description: 'The voice of tomorrow, bridging old struggles with new technology and ideas.', Icon: GraduationCap, avatar: 'student-avatar' },
  { name: 'Mayor', description: 'The burden of leadership, balancing the city\'s economy, sustainability, and citizen happiness.', Icon: Building, avatar: 'mayor-avatar' },
  { name: 'Environmentalist', description: 'The guardian of nature, acting as a bridge between the public, government, and industry.', Icon: HandHelping, avatar: 'environmentalist-avatar' },
  { name: 'Industrialist', description: 'The titan of industry, whose choices shape the engine of progress for good or ill.', Icon: Factory, avatar: 'industrialist-avatar' },
  { name: 'Farmer', description: 'The keeper of the land, whose struggle against climate change decides whether millions eat or starve.', Icon: Tractor, avatar: 'farmer-avatar' },
  { name: 'Scientist', description: 'The dreamer of tomorrow, whose integrity decides whether their tools save all or only a few.', Icon: FlaskConical, avatar: 'scientist-avatar' },
];

export const ENDGAME_ROLE: Role = { name: 'National / Global Leader', description: 'The shaper of destiny, whose courage or cowardice will write Earth\'s final chapter.', Icon: Globe, avatar: 'leader-avatar' };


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

export const GAME_ACTIONS: GameAction[] = [
  // Citizen Actions
  { name: 'Organize a community cleanup', description: 'Neighbors join, the street improves, children smile—but you feel exhausted balancing work, family, and activism.', role: 'Citizen', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 5), happiness: m.happiness + 3, resources: m.resources - 1 }) },
  { name: 'Speak up in local meetings', description: 'Small policy wins (better waste collection, solar lamps) appear, but you risk being ignored or mocked.', role: 'Citizen', apply: m => ({ ...m, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2) }) },
  { name: 'Ignore the issue', description: 'Life is easier for you, but garbage mountains grow, mosquitoes spread, and your daughter’s health worsens.', role: 'Citizen', apply: m => ({ ...m, pollution: m.pollution + 3, happiness: m.happiness - 2, healthcareCost: m.healthcareCost + 2 }) },

  // Student Actions
  { name: 'Create a campus zero-waste movement', description: 'You inspire peers and reduce waste, but risk ridicule and have less time for studies.', role: 'Student', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 2), happiness: m.happiness + 4, resources: m.resources + 1 }) },
  { name: 'Develop a farmer’s app', description: 'Farmers gain weather alerts, helping your family—but your grades slip.', role: 'Student', apply: m => ({ ...m, resources: m.resources + 3, happiness: m.happiness + 1 }) },
  { name: 'Stay focused on studies', description: 'You secure your career path, but guilt gnaws at you as your family struggles.', role: 'Student', apply: m => ({ ...m, happiness: m.happiness - 1 }) },

  // Farmer Actions
  { name: 'Clear forest for more farmland', description: 'Short-term food security, but soil erodes and water vanishes, worsening future droughts.', role: 'Farmer', apply: m => ({ ...m, resources: m.resources + 10, biodiversity: m.biodiversity - 15, waterSupply: m.waterSupply - 10, climateStability: m.climateStability - 5 }) },
  { name: 'Adopt water-saving methods', description: 'Expensive to start, but your farm becomes more resilient, inspiring others.', role: 'Farmer', apply: m => ({ ...m, waterSupply: m.waterSupply + 10, resources: m.resources - 2, happiness: m.happiness + 2 }) },
  { name: 'Join a farming collective', description: 'Sharing resources stabilizes lives—but requires patience and trust.', role: 'Farmer', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness + 3 }) },

  // Industrialist Actions
  { name: 'Double down on profits', description: 'Share prices soar and workers are fed, but global outrage grows and health crises worsen.', role: 'Industrialist', apply: m => ({ ...m, resources: m.resources + 15, pollution: m.pollution + 20, happiness: m.happiness - 10, healthcareCost: m.healthcareCost + 10 }) },
  { name: 'Invest in green tech', description: 'You lose short-term profit but gain long-term trust, creating sustainable growth.', role: 'Industrialist', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 10), climateStability: m.climateStability + 7, resources: m.resources - 5, happiness: m.happiness + 5 }) },
  { name: 'Greenwash with ads', description: 'You buy time with fake campaigns, but risk exposure and a greater collapse later.', role: 'Industrialist', apply: m => ({ ...m, pollution: m.pollution + 5, happiness: m.happiness - 3 }) },

  // Mayor Actions
  { name: 'Prioritize industries', description: 'Jobs return quickly, but pollution rises and the city remains fragile to future storms.', role: 'Mayor', apply: m => ({ ...m, resources: m.resources + 10, pollution: m.pollution + 10, happiness: m.happiness + 3, climateStability: m.climateStability - 5 }) },
  { name: 'Rebuild eco-housing & defenses', description: 'Expensive and slow, but resilient housing saves lives in the long run.', role: 'Mayor', apply: m => ({ ...m, resources: m.resources - 10, happiness: m.happiness + 7, climateStability: m.climateStability + 5, biodiversity: m.biodiversity + 5 }) },
  { name: 'Balance both slowly', description: 'You spread resources thin, causing short-term unrest but potential long-term stability.', role: 'Mayor', apply: m => ({ ...m, resources: m.resources - 2, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2), climateStability: m.climateStability + 1 }) },

  // Scientist Actions
  { name: 'Open-source the tech', description: 'It benefits all nations, but risks slow implementation and exploitation by others.', role: 'Scientist', apply: m => ({ ...m, climateStability: m.climateStability + 10, happiness: m.happiness + 5 }) },
  { name: 'Sell to corporations', description: 'Fast adoption is guaranteed, but rich nations benefit first, leaving poorer regions behind.', role: 'Scientist', apply: m => ({ ...m, resources: m.resources + 5, climateStability: m.climateStability + 5, happiness: m.happiness - 2 }) },
  { name: 'Abandon the research', description: 'You protect your sanity from the immense pressure, but humanity loses a vital chance at hope.', role: 'Scientist', apply: m => ({ ...m, happiness: m.happiness - 5 }) },

  // Environmentalist Actions
  { name: 'Launch global protests', description: 'You raise global visibility for the cause, but risk violence and imprisonment for your followers.', role: 'Environmentalist', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: Math.max(0, m.pollution-2) }) },
  { name: 'Negotiate with leaders', description: 'You may save part of the forest, but risk being accused of compromise by fellow activists.', role: 'Environmentalist', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, climateStability: m.climateStability + 2, happiness: m.happiness + 1 }) },
  { name: 'Focus on one area', description: 'You protect a smaller region successfully, but are forced to watch as the rest of the forest falls.', role: 'Environmentalist', apply: m => ({ ...m, biodiversity: m.biodiversity + 10, happiness: m.happiness + 2 }) },
  
  // Global Leader Actions
  { name: 'Sign global climate treaties', description: 'You gain allies and secure long-term survival, but anger powerful industries and risk economic slowdown.', role: 'National / Global Leader', apply: m => ({...m, climateStability: m.climateStability + 15, happiness: m.happiness + 10, resources: m.resources - 5})},
  { name: 'Turn inward', description: 'You guard borders and prioritize the domestic economy, but isolate your nation and increase global refugee suffering.', role: 'National / Global Leader', apply: m => ({...m, happiness: m.happiness - 10, resources: m.resources + 5})},
  { name: 'Militarize resources', description: 'You secure short-term power for your nation, but spark dangerous global conflicts and widespread distrust.', role: 'National / Global Leader', apply: m => ({...m, resources: m.resources + 10, happiness: m.happiness - 15, pollution: m.pollution + 10})}
];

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
