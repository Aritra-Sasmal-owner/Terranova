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
  { name: 'Citizen', description: 'Ananya, 34, returns home after work to find her daughter coughing again. The city’s air is thick with smog, garbage piles near the street corner, and the river once clear now reeks. That night, during a blackout, her daughter asks, “Mama, why don’t we see the stars anymore?” Ananya feels something stir inside her.', Icon: User, avatar: 'citizen-avatar' },
  { name: 'Student', description: 'Ravi, 19, studies computer science while his family farms back home. One summer, a flood destroys his family’s crops. In the college cafeteria, he watches food being wasted daily and feels the sting of injustice. Torn between studies and action, he wonders how to bridge his two worlds.', Icon: GraduationCap, avatar: 'student-avatar' },
  { name: 'Mayor', description: 'Cyclones flood Mayor Ayesha’s coastal city. Slums drown, factories collapse, citizens rage. Elections loom, advisors demand industry revival, but activists beg to save mangroves. Driving through devastation, Ayesha realizes her choices may decide the city’s survival.', Icon: Building, avatar: 'mayor-avatar' },
  { name: 'Environmentalist', description: 'Carlos, 41, leads a rainforest NGO. A government has approved mass logging in indigenous lands. Activists look to him for leadership, but he is exhausted from years of sacrifice. Bulldozers approach the forest edge.', Icon: HandHelping, avatar: 'environmentalist-avatar' },
  { name: 'Industrialist', description: 'Mr. Kapoor, 52, sits in his glass tower as smog hides the horizon. Factories roar, investors cheer profits, but rivers run black. His son asks, “Dad, why do people say your company is killing the city?” For the first time, Kapoor cannot sleep.', Icon: Factory, avatar: 'industrialist-avatar' },
  { name: 'Farmer', description: 'Lakshmi, 45, wakes to cracked soil and withering crops. The rains no longer come as they did in her childhood. Debt grows, and her family’s survival depends on her decisions. A contractor offers to clear nearby forest land for farming.', Icon: Tractor, avatar: 'farmer-avatar' },
  { name: 'Scientist', description: 'Dr. Meera Rao, 38, discovers a breakthrough carbon-capture method. Corporations offer billions to buy and control it, while activists beg her to release it freely. Governments pressure her to act fast as climate disasters worsen. She stands at the crossroads of science and power.', Icon: FlaskConical, avatar: 'scientist-avatar' },
];

export const ENDGAME_ROLE: Role = { name: 'National / Global Leader', description: 'President Elena Torres, 55, faces a national crisis: a deadly heatwave has killed thousands. Citizens protest, industries demand protection, and neighboring countries close borders against climate refugees. Elena must decide the future path of her nation.', Icon: Globe, avatar: 'leader-avatar' };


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
  { name: 'Organize a community cleanup', description: 'Neighbors join, the street improves, children smile — but Ananya feels exhausted balancing work, family, and activism.', role: 'Citizen', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 5), happiness: m.happiness + 3, resources: m.resources -1 }) },
  { name: 'Speak up in local meetings', description: 'Small policy wins (better waste collection, solar lamps) appear, but she risks being ignored or mocked.', role: 'Citizen', apply: m => ({ ...m, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2) }) },
  { name: 'Ignore the issue', description: 'Life is easier for her, but garbage mountains grow, mosquitoes spread, and her daughter’s health worsens.', role: 'Citizen', apply: m => ({ ...m, pollution: m.pollution + 3, happiness: m.happiness - 2, healthcareCost: m.healthcareCost + 2 }) },

  // Student Actions
  { name: 'Create a campus zero-waste movement', description: 'Inspires peers, reduces waste, creates a ripple of awareness, but he risks ridicule and less time for studies.', role: 'Student', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 2), happiness: m.happiness + 4, resources: m.resources + 1 }) },
  { name: 'Develop a farmer’s app', description: 'Farmers gain weather alerts and crop advice, helping his family — but his grades slip, delaying career opportunities.', role: 'Student', apply: m => ({ ...m, resources: m.resources + 3, happiness: m.happiness + 1 }) },
  { name: 'Stay focused on studies', description: 'Secures his career path, but guilt gnaws at him as his family struggles.', role: 'Student', apply: m => ({ ...m, happiness: m.happiness - 1 }) },

  // Farmer Actions
  { name: 'Clear forest for more farmland', description: 'Short-term food security, but soil erodes and water vanishes, worsening future droughts.', role: 'Farmer', apply: m => ({ ...m, resources: m.resources + 10, biodiversity: m.biodiversity - 15, waterSupply: m.waterSupply - 10, climateStability: m.climateStability - 5 }) },
  { name: 'Adopt water-saving methods', description: 'Expensive to start, but her farm becomes more resilient, inspiring nearby farmers.', role: 'Farmer', apply: m => ({ ...m, waterSupply: m.waterSupply + 10, resources: m.resources - 2, happiness: m.happiness + 2 }) },
  { name: 'Join a farming collective', description: 'Shares resources with neighbors, stabilizing lives — but requires patience and trust.', role: 'Farmer', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness + 3 }) },

  // Industrialist Actions
  { name: 'Double down on profits', description: 'Share prices soar, workers fed, but global outrage grows and health crises worsen.', role: 'Industrialist', apply: m => ({ ...m, resources: m.resources + 15, pollution: m.pollution + 20, happiness: m.happiness - 10, healthcareCost: m.healthcareCost + 10 }) },
  { name: 'Invest in green tech', description: 'Loses short-term profit, but gains long-term trust, creating sustainable growth.', role: 'Industrialist', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 10), climateStability: m.climateStability + 7, resources: m.resources - 5, happiness: m.happiness + 5 }) },
  { name: 'Greenwash with ads', description: 'Buys time with fake campaigns, but risks exposure and collapse later.', role: 'Industrialist', apply: m => ({ ...m, pollution: m.pollution + 5, happiness: m.happiness - 3 }) },

  // Mayor Actions
  { name: 'Prioritize industries', description: 'Jobs return quickly, but pollution rises and the city remains fragile to future storms.', role: 'Mayor', apply: m => ({ ...m, resources: m.resources + 10, pollution: m.pollution + 10, happiness: m.happiness + 3, climateStability: m.climateStability - 5 }) },
  { name: 'Rebuild eco-housing & defenses', description: 'Expensive, but resilient housing saves lives in the long run.', role: 'Mayor', apply: m => ({ ...m, resources: m.resources - 10, happiness: m.happiness + 7, climateStability: m.climateStability + 5, biodiversity: m.biodiversity + 5 }) },
  { name: 'Balance both slowly', description: 'Spreads resources thin; short-term unrest, but potential stability if people remain patient.', role: 'Mayor', apply: m => ({ ...m, resources: m.resources - 2, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution-2), climateStability: m.climateStability + 1 }) },

  // Scientist Actions
  { name: 'Open-source the tech', description: 'Benefits all nations, but risks slow implementation and exploitation.', role: 'Scientist', apply: m => ({ ...m, climateStability: m.climateStability + 10, happiness: m.happiness + 5 }) },
  { name: 'Sell to corporations', description: 'Fast adoption, but rich nations benefit first, leaving poorer regions behind.', role: 'Scientist', apply: m => ({ ...m, resources: m.resources + 5, climateStability: m.climateStability + 5, happiness: m.happiness - 2 }) },
  { name: 'Abandon the research', description: 'Protects her sanity, but humanity loses a chance at hope.', role: 'Scientist', apply: m => ({ ...m, happiness: m.happiness - 5 }) },

  // Environmentalist Actions
  { name: 'Launch global protests', description: 'Raises visibility, but risks violence and imprisonment.', role: 'Environmentalist', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: Math.max(0, m.pollution-2) }) },
  { name: 'Negotiate with leaders', description: 'May save part of the forest, but accused of compromise by fellow activists.', role: 'Environmentalist', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, climateStability: m.climateStability + 2, happiness: m.happiness + 1 }) },
  { name: 'Focus on one area', description: 'Protects a smaller region successfully, but the rest of the forest falls.', role: 'Environmentalist', apply: m => ({ ...m, biodiversity: m.biodiversity + 10, happiness: m.happiness + 2 }) },
  
  // Global Leader Actions
  { name: 'Sign global climate treaties', description: 'Gains allies, secures long-term survival, but angers industries and risks economic slowdown.', role: 'National / Global Leader', apply: m => ({...m, climateStability: m.climateStability + 15, happiness: m.happiness + 10, resources: m.resources - 5})},
  { name: 'Turn inward', description: 'Guards borders, prioritizes domestic economy, but isolates the nation and increases refugee suffering.', role: 'National / Global Leader', apply: m => ({...m, happiness: m.happiness - 10, resources: m.resources + 5})},
  { name: 'Militarize resources', description: 'Secures short-term power, but sparks global conflicts and distrust.', role: 'National / Global Leader', apply: m => ({...m, resources: m.resources + 10, happiness: m.happiness - 15, pollution: m.pollution + 10})}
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
