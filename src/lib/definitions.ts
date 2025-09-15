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
} from 'lucide-react';

export type RoleName =
  | 'Citizen'
  | 'Student'
  | 'Mayor'
  | 'Environmentalist'
  | 'Industrialist'
  | 'Farmer'
  | 'Scientist';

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
  { name: 'Citizen', description: 'Participate in public actions like planting trees and recycling.', Icon: User, avatar: 'citizen-avatar' },
  { name: 'Student', description: 'Influence through educational campaigns and social media.', Icon: GraduationCap, avatar: 'student-avatar' },
  { name: 'Mayor', description: 'Make city-level policy decisions on zoning, taxes, and green spaces.', Icon: Building, avatar: 'mayor-avatar' },
  { name: 'Environmentalist', description: 'Advocate for and implement conservation projects.', Icon: HandHelping, avatar: 'environmentalist-avatar' },
  { name: 'Industrialist', description: 'Build factories, manage production, and invest in new tech.', Icon: Factory, avatar: 'industrialist-avatar' },
  { name: 'Farmer', description: 'Manage food production and land use.', Icon: Tractor, avatar: 'farmer-avatar' },
  { name: 'Scientist', description: 'Research eco-friendly technologies to unlock a better future.', Icon: FlaskConical, avatar: 'scientist-avatar' },
];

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
  {
    name: 'Build Green Spaces',
    description: 'Increases citizen happiness and reduces pollution.',
    role: 'Mayor',
    apply: (m) => ({ ...m, happiness: m.happiness + 5, pollution: Math.max(0, m.pollution - 5) }),
  },
  {
    name: 'Invest in Heavy Industry',
    description: 'Boosts resources but increases pollution significantly.',
    role: 'Mayor',
    apply: (m) => ({ ...m, resources: m.resources + 10, pollution: m.pollution + 10 }),
  },
  {
    name: 'Launch Recycling Program',
    description: 'Reduces pollution and slightly increases resources.',
    role: 'Mayor',
    apply: (m) => ({ ...m, pollution: Math.max(0, m.pollution - 7), resources: m.resources + 3 }),
  },
  {
    name: 'Subsidize Clean Energy',
    description: 'Lowers pollution and improves climate stability over time.',
    role: 'Mayor',
    apply: (m) => ({ ...m, pollution: Math.max(0, m.pollution - 10), climateStability: m.climateStability + 5 }),
  },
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
