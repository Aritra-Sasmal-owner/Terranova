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
  { name: 'Citizen', description: 'Represents the general population, capable of collective action and influencing local policies through grassroots efforts.', Icon: User, avatar: 'citizen-avatar' },
  { name: 'Student', description: 'Drives social change and innovation, using education and technology to address environmental challenges.', Icon: GraduationCap, avatar: 'student-avatar' },
  { name: 'Mayor', description: 'Governs the city, balancing economic growth, citizen welfare, and environmental sustainability through policy and urban planning.', Icon: Building, avatar: 'mayor-avatar' },
  { name: 'Environmentalist', description: 'Advocates for nature, using campaigns, lobbying, and community organization to protect ecosystems and influence policy.', Icon: HandHelping, avatar: 'environmentalist-avatar' },
  { name: 'Industrialist', description: 'Heads major industries, with massive influence over the economy, pollution levels, and technological advancements.', Icon: Factory, avatar: 'industrialist-avatar' },
  { name: 'Farmer', description: 'Manages agricultural land, making critical decisions about food supply, land use, and sustainable farming practices.', Icon: Tractor, avatar: 'farmer-avatar' },
  { name: 'Scientist', description: 'Conducts research to develop new technologies and solutions for climate change, health, and sustainability.', Icon: FlaskConical, avatar: 'scientist-avatar' },
];

export const ENDGAME_ROLE: Role = { name: 'National / Global Leader', description: 'Leads a nation, making high-stakes decisions on international treaties, national policies, and disaster response that shape the world\'s future.', Icon: Globe, avatar: 'leader-avatar' };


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
  { name: 'Organize a community cleanup', description: 'Decrease pollution and increase happiness at the cost of some resources.', role: 'Citizen', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 5), happiness: m.happiness + 3, resources: m.resources - 1 }) },
  { name: 'Speak up in local meetings', description: 'Slightly increase happiness and decrease pollution through policy influence.', role: 'Citizen', apply: m => ({ ...m, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2) }) },
  { name: 'Ignore the issue', description: 'Increased pollution and healthcare costs, with a drop in happiness.', role: 'Citizen', apply: m => ({ ...m, pollution: m.pollution + 3, happiness: m.happiness - 2, healthcareCost: m.healthcareCost + 2 }) },

  // Student Actions
  { name: 'Create a campus zero-waste movement', description: 'Reduce pollution and increase happiness by inspiring peers.', role: 'Student', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 2), happiness: m.happiness + 4, resources: m.resources + 1 }) },
  { name: 'Develop a farmer’s app', description: 'Increase resources and happiness by providing valuable information to farmers.', role: 'Student', apply: m => ({ ...m, resources: m.resources + 3, happiness: m.happiness + 1 }) },
  { name: 'Stay focused on studies', description: 'A minor hit to collective happiness as personal goals are prioritized.', role: 'Student', apply: m => ({ ...m, happiness: m.happiness - 1 }) },

  // Farmer Actions
  { name: 'Clear forest for more farmland', description: 'Boost resources significantly at a high cost to biodiversity, water, and climate.', role: 'Farmer', apply: m => ({ ...m, resources: m.resources + 10, biodiversity: m.biodiversity - 15, waterSupply: m.waterSupply - 10, climateStability: m.climateStability - 5 }) },
  { name: 'Adopt water-saving methods', description: 'Improve water supply and happiness, with a small cost to resources.', role: 'Farmer', apply: m => ({ ...m, waterSupply: m.waterSupply + 10, resources: m.resources - 2, happiness: m.happiness + 2 }) },
  { name: 'Join a farming collective', description: 'Increase resources and happiness by pooling efforts with other farmers.', role: 'Farmer', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness + 3 }) },

  // Industrialist Actions
  { name: 'Double down on profits', description: 'Massive resource gain, but heavy penalties to pollution, happiness, and health.', role: 'Industrialist', apply: m => ({ ...m, resources: m.resources + 15, pollution: m.pollution + 20, happiness: m.happiness - 10, healthcareCost: m.healthcareCost + 10 }) },
  { name: 'Invest in green tech', description: 'Reduce pollution and improve climate and happiness, at a cost to immediate resources.', role: 'Industrialist', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 10), climateStability: m.climateStability + 7, resources: m.resources - 5, happiness: m.happiness + 5 }) },
  { name: 'Greenwash with ads', description: 'Slightly increase pollution and decrease happiness as citizens see through the facade.', role: 'Industrialist', apply: m => ({ ...m, pollution: m.pollution + 5, happiness: m.happiness - 3 }) },

  // Mayor Actions
  { name: 'Prioritize industries', description: 'Boost resources and happiness with jobs, but increase pollution.', role: 'Mayor', apply: m => ({ ...m, resources: m.resources + 10, pollution: m.pollution + 10, happiness: m.happiness + 3, climateStability: m.climateStability - 5 }) },
  { name: 'Rebuild eco-housing & defenses', description: 'Improve happiness, climate, and biodiversity at a significant resource cost.', role: 'Mayor', apply: m => ({ ...m, resources: m.resources - 10, happiness: m.happiness + 7, climateStability: m.climateStability + 5, biodiversity: m.biodiversity + 5 }) },
  { name: 'Balance both slowly', description: 'A balanced approach with minor improvements across the board.', role: 'Mayor', apply: m => ({ ...m, resources: m.resources - 2, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2), climateStability: m.climateStability + 1 }) },

  // Scientist Actions
  { name: 'Open-source the tech', description: 'Greatly improve climate stability and happiness for all.', role: 'Scientist', apply: m => ({ ...m, climateStability: m.climateStability + 10, happiness: m.happiness + 5 }) },
  { name: 'Sell to corporations', description: 'Increase resources and climate stability, but slightly decrease happiness due to inequality.', role: 'Scientist', apply: m => ({ ...m, resources: m.resources + 5, climateStability: m.climateStability + 5, happiness: m.happiness - 2 }) },
  { name: 'Abandon the research', description: 'A significant blow to citizen happiness and hope.', role: 'Scientist', apply: m => ({ ...m, happiness: m.happiness - 5 }) },

  // Environmentalist Actions
  { name: 'Launch global protests', description: 'Increase happiness and slightly reduce pollution through awareness.', role: 'Environmentalist', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: Math.max(0, m.pollution-2) }) },
  { name: 'Negotiate with leaders', description: 'Improve biodiversity, climate, and happiness through diplomacy.', role: 'Environmentalist', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, climateStability: m.climateStability + 2, happiness: m.happiness + 1 }) },
  { name: 'Focus on one area', description: 'A focused effort yields significant biodiversity gains and a small happiness boost.', role: 'Environmentalist', apply: m => ({ ...m, biodiversity: m.biodiversity + 10, happiness: m.happiness + 2 }) },
  
  // Global Leader Actions
  { name: 'Sign global climate treaties', description: 'Greatly improve climate and happiness, at a cost to resources.', role: 'National / Global Leader', apply: m => ({...m, climateStability: m.climateStability + 15, happiness: m.happiness + 10, resources: m.resources - 5})},
  { name: 'Turn inward', description: 'Slightly boost resources but take a hit on happiness due to isolationism.', role: 'National / Global Leader', apply: m => ({...m, happiness: m.happiness - 10, resources: m.resources + 5})},
  { name: 'Militarize resources', description: 'Secure resources at a high cost to happiness and the environment.', role: 'National / Global Leader', apply: m => ({...m, resources: m.resources + 10, happiness: m.happiness - 15, pollution: m.pollution + 10})}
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
