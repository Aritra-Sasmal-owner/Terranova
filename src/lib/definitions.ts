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
  { name: 'Citizen', description: 'Participate in public actions like planting trees and recycling. Small individual effect, but scales with population.', Icon: User, avatar: 'citizen-avatar' },
  { name: 'Student', description: 'Influence through educational campaigns and social media. Builds long-term social change.', Icon: GraduationCap, avatar: 'student-avatar' },
  { name: 'Mayor', description: 'Make city-level policy decisions on zoning, taxes, and green spaces. Balances economy vs. sustainability vs. citizen happiness.', Icon: Building, avatar: 'mayor-avatar' },
  { name: 'Environmentalist', description: 'Advocate for and implement conservation projects. Acts as a bridge role between public, government, and industry.', Icon: HandHelping, avatar: 'environmentalist-avatar' },
  { name: 'Industrialist', description: 'Build factories, manage production, and invest in new tech. Massive influence on pollution, economy, and climate.', Icon: Factory, avatar: 'industrialist-avatar' },
  { name: 'Farmer', description: 'Manage food production and land use. Directly tied to food supply, biodiversity, and water stability.', Icon: Tractor, avatar: 'farmer-avatar' },
  { name: 'Scientist', description: 'Research eco-friendly technologies to unlock a better future. Slower short-term impact but huge long-term systemic benefits.', Icon: FlaskConical, avatar: 'scientist-avatar' },
];

export const ENDGAME_ROLE: Role = { name: 'National / Global Leader', description: 'Directly shape the global trajectory by setting national policies and international treaties. Your success or failure defines the world’s fate.', Icon: Globe, avatar: 'leader-avatar' };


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
  { name: 'Recycle Waste', description: 'Decreases local pollution, boosts resource recovery.', role: 'Citizen', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 2), resources: m.resources + 1 }) },
  { name: 'Plant Trees', description: 'Improves air quality, increases biodiversity.', role: 'Citizen', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 1), biodiversity: m.biodiversity + 1 }) },

  // Student Actions
  { name: 'Organize Awareness Campaigns', description: 'Boosts education and eco-consciousness, slightly increasing happiness.', role: 'Student', apply: m => ({ ...m, happiness: m.happiness + 2 }) },
  { name: 'Organize Climate Strike', description: 'Influences mayors and leaders to enact eco-friendly laws, may increase happiness.', role: 'Student', apply: m => ({ ...m, happiness: m.happiness + 3 }) },

  // Farmer Actions
  { name: 'Adopt Smart Irrigation', description: 'Conserves water, improves efficiency.', role: 'Farmer', apply: m => ({ ...m, waterSupply: m.waterSupply + 5 }) },
  { name: 'Use Organic Farming', description: 'Sustainable but slower yield. Improves biodiversity.', role: 'Farmer', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, resources: m.resources -2 }) },
  { name: 'Expand Farmland (Deforestation)', description: 'Food boost, but major ecological cost.', role: 'Farmer', apply: m => ({ ...m, resources: m.resources + 10, biodiversity: m.biodiversity - 10, climateStability: m.climateStability -5 }) },

  // Industrialist Actions
  { name: 'Build Solar Power Plant', description: 'Cleaner energy, long-term sustainability.', role: 'Industrialist', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 5), resources: m.resources + 3 }) },
  { name: 'Invest in Clean Technology', description: 'R&D in clean industry.', role: 'Industrialist', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 3), climateStability: m.climateStability + 2 }) },
  { name: 'Improve Waste Management', description: 'Recycle, treat waste, or dump irresponsibly.', role: 'Industrialist', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 8) }) },
  
  // Mayor Actions
  { name: 'Build Green Spaces', description: 'Increases citizen happiness and reduces pollution.', role: 'Mayor', apply: (m) => ({ ...m, happiness: m.happiness + 5, pollution: Math.max(0, m.pollution - 5), biodiversity: m.biodiversity + 3 }) },
  { name: 'Invest in Heavy Industry', description: 'Boosts resources but increases pollution significantly.', role: 'Mayor', apply: (m) => ({ ...m, resources: m.resources + 10, pollution: m.pollution + 10 }) },
  { name: 'Launch Recycling Program', description: 'Reduces pollution and slightly increases resources.', role: 'Mayor', apply: (m) => ({ ...m, pollution: Math.max(0, m.pollution - 7), resources: m.resources + 3 }) },
  { name: 'Subsidize Clean Energy', description: 'Lowers pollution and improves climate stability over time.', role: 'Mayor', apply: (m) => ({ ...m, pollution: Math.max(0, m.pollution - 10), climateStability: m.climateStability + 5 }) },

  // Scientist Actions
  { name: 'Research Renewable Tech', description: 'Unlocks sustainable power options.', role: 'Scientist', apply: m => ({...m, climateStability: m.climateStability + 3, resources: m.resources + 1})},
  { name: 'Develop Medical Advancements', description: 'Reduces disease impact from pollution.', role: 'Scientist', apply: m => ({...m, healthcareCost: Math.max(0, m.healthcareCost-5)})},

  // Environmentalist Actions
  { name: 'Launch Global Campaign', description: 'Push for forest protection, ocean cleanup.', role: 'Environmentalist', apply: m => ({...m, biodiversity: m.biodiversity + 4, happiness: m.happiness + 2})},
  { name: 'Lobby Governments', description: 'Push mayors/industrialists for sustainable policies.', role: 'Environmentalist', apply: m => ({...m, happiness: m.happiness + 1})},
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

    