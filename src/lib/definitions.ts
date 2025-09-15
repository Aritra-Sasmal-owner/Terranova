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
  { name: 'Citizen', description: 'Ananya, a 34-year-old office worker, lives in a crowded city. The air is thick with smog. Her daughter often coughs at night. One evening, her daughter asks, “Why don’t we see stars anymore, Mama?” That innocent question pierces her.', Icon: User, avatar: 'citizen-avatar' },
  { name: 'Student', description: 'Ravi, 19, studies computer science. His family are farmers, struggling with erratic monsoons. During a summer flood, his family loses stored grain. Ravi feels helpless, stuck between the academic world and the real one suffering outside.', Icon: GraduationCap, avatar: 'student-avatar' },
  { name: 'Mayor', description: 'Mayor Ayesha Khan, 44, governs a fast-growing coastal city. A devastating cyclone destroys thousands of homes. Relief camps overflow, and citizens cry for leadership. She must rebuild, but how?', Icon: Building, avatar: 'mayor-avatar' },
  { name: 'Environmentalist', description: 'Carlos Mendes, 41, leads a global NGO focused on saving rainforests. A government grants logging rights to a multinational company, endangering indigenous communities and wildlife. His NGO is the only barrier.', Icon: HandHelping, avatar: 'environmentalist-avatar' },
  { name: 'Industrialist', description: 'Mr. Kapoor, 52, runs a steel and cement empire. An international news outlet exposes his company’s pollution. Share prices tumble, and activists protest. Suddenly, profit versus responsibility is no longer a distant debate — it’s personal.', Icon: Factory, avatar: 'industrialist-avatar' },
  { name: 'Farmer', description: 'Lakshmi, 45, owns 3 acres of farmland in a drought-prone region. One year, a drought kills most of her crops. She must sell her jewelry to repay loans. She realizes nature is linked to her survival more deeply than she thought.', Icon: Tractor, avatar: 'farmer-avatar' },
  { name: 'Scientist', description: 'Dr. Meera Rao, 38, a climate scientist, works in a lab. Her team discovers a breakthrough in carbon capture technology — but corporations offer to buy it for billions, planning to monopolize it. She must decide humanity\'s fate.', Icon: FlaskConical, avatar: 'scientist-avatar' },
];

export const ENDGAME_ROLE: Role = { name: 'National / Global Leader', description: 'President Elena Torres, 55, governs a powerful nation. A heatwave kills thousands in her nation’s capital. Citizens protest in fury, demanding accountability. At the same time, neighboring nations close borders, fearing refugees.', Icon: Globe, avatar: 'leader-avatar' };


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
  { name: 'Join Protests', description: 'Increases pressure on mayors/industrialists, may influence policy.', role: 'Citizen', apply: m => ({ ...m, happiness: m.happiness + 1 }) },
  { name: 'Adopt Renewable Lifestyle', description: 'Small individual effect, but scales with population.', role: 'Citizen', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 1), climateStability: m.climateStability + 0.5 }) },

  // Student Actions
  { name: 'Organize Awareness Campaigns', description: 'Boosts education and eco-consciousness, slightly increasing happiness.', role: 'Student', apply: m => ({ ...m, happiness: m.happiness + 2 }) },
  { name: 'Organize Climate Strike', description: 'Influences mayors and leaders to enact eco-friendly laws, may increase happiness.', role: 'Student', apply: m => ({ ...m, happiness: m.happiness + 3 }) },
  { name: 'Innovative Student Projects', description: 'Tiny, localized boosts to sustainability.', role: 'Student', apply: m => ({ ...m, biodiversity: m.biodiversity + 1, resources: m.resources + 0.5 }) },

  // Farmer Actions
  { name: 'Adopt Smart Irrigation', description: 'Conserves water, improves efficiency.', role: 'Farmer', apply: m => ({ ...m, waterSupply: m.waterSupply + 5 }) },
  { name: 'Use Organic Farming', description: 'Sustainable but slower yield. Improves biodiversity.', role: 'Farmer', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, resources: m.resources -2 }) },
  { name: 'Expand Farmland (Deforestation)', description: 'Food boost, but major ecological cost.', role: 'Farmer', apply: m => ({ ...m, resources: m.resources + 10, biodiversity: m.biodiversity - 10, climateStability: m.climateStability -5 }) },
  { name: 'Use Fertilizers & Pesticides', description: 'Boosts food supply but harms biodiversity and water quality.', role: 'Farmer', apply: m => ({ ...m, resources: m.resources + 8, biodiversity: m.biodiversity - 7, waterSupply: m.waterSupply - 5 }) },

  // Industrialist Actions
  { name: 'Build Solar Power Plant', description: 'Cleaner energy, long-term sustainability.', role: 'Industrialist', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 5), resources: m.resources + 3, climateStability: m.climateStability + 3 }) },
  { name: 'Invest in Clean Technology', description: 'R&D in clean industry.', role: 'Industrialist', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 3), climateStability: m.climateStability + 2 }) },
  { name: 'Improve Waste Management', description: 'Recycle, treat waste, or dump irresponsibly.', role: 'Industrialist', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 8), resources: m.resources + 2 }) },
  { name: 'Build Coal Power Plant', description: 'Cheap, powerful, but heavy pollution.', role: 'Industrialist', apply: m => ({ ...m, resources: m.resources + 10, pollution: m.pollution + 15, climateStability: m.climateStability - 10 }) },

  // Mayor Actions
  { name: 'Build Green Spaces', description: 'Increases citizen happiness and reduces pollution.', role: 'Mayor', apply: (m) => ({ ...m, happiness: m.happiness + 5, pollution: Math.max(0, m.pollution - 5), biodiversity: m.biodiversity + 3 }) },
  { name: 'Develop Public Transport', description: 'Reduces traffic pollution, improves happiness.', role: 'Mayor', apply: (m) => ({ ...m, pollution: Math.max(0, m.pollution - 6), happiness: m.happiness + 4 }) },
  { name: 'Launch Recycling Program', description: 'Reduces pollution and slightly increases resources.', role: 'Mayor', apply: (m) => ({ ...m, pollution: Math.max(0, m.pollution - 7), resources: m.resources + 3 }) },
  { name: 'Subsidize Clean Energy', description: 'Lowers pollution and improves climate stability over time.', role: 'Mayor', apply: (m) => ({ ...m, pollution: Math.max(0, m.pollution - 10), climateStability: m.climateStability + 5 }) },

  // Scientist Actions
  { name: 'Research Renewable Tech', description: 'Unlocks sustainable power options.', role: 'Scientist', apply: m => ({...m, climateStability: m.climateStability + 4, resources: m.resources + 1})},
  { name: 'Develop Medical Advancements', description: 'Reduces disease impact from pollution.', role: 'Scientist', apply: m => ({...m, healthcareCost: Math.max(0, m.healthcareCost-5), happiness: m.happiness + 2})},
  { name: 'Warn of Climate Disasters', description: 'Improves planning and response, boosting happiness.', role: 'Scientist', apply: m => ({ ...m, happiness: m.happiness + 3 }) },

  // Environmentalist Actions
  { name: 'Launch Global Campaign', description: 'Push for forest protection, ocean cleanup.', role: 'Environmentalist', apply: m => ({...m, biodiversity: m.biodiversity + 4, happiness: m.happiness + 2})},
  { name: 'Lobby Governments', description: 'Push mayors/industrialists for sustainable policies.', role: 'Environmentalist', apply: m => ({...m, happiness: m.happiness + 1, climateStability: m.climateStability + 1 })},
  { name: 'Fund Local Projects', description: 'Funds wildlife sanctuaries and water management.', role: 'Environmentalist', apply: m => ({ ...m, biodiversity: m.biodiversity + 3, waterSupply: m.waterSupply + 3 }) },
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
