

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
  Award,
  Sprout,
  Recycle,
  Lightbulb,
} from 'lucide-react';

export type RoleName =
  | 'Citizen'
  | 'Student'
  | 'Farmer'
  | 'Industrialist'
  | 'Mayor'
  | 'Scientist'
  | 'Environmentalist'
  | 'National / Global Leader'
  | 'default';

export type Role = {
  name: RoleName;
  Icon: LucideIcon;
  description: string; // This will be a translation key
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
  text: string; // translation key
  consequence: string; // translation key
  apply: (metrics: CityMetrics) => CityMetrics;
  nextChapter: string;
  newRole?: RoleName;
  unlockCondition?: ((metrics: CityMetrics) => boolean) | string; // string is a translation key for the reason
  isAvailable?: boolean; // Processed in component
  lockedText?: string; // translation key
  badge?: string;
  ecoTipId?: string;
};

export type Chapter = {
  title: string; // translation key
  chapter: number;
  situation: string; // translation key
  story: string; // translation key
  choices: Choice[];
  nextChapter?: string;
};

export type RoleStory = {
  chapters: Record<string, Chapter>;
};

export type RoleStories = Record<RoleName, RoleStory>;

export type Badge = {
    id: string;
    title: string; // translation key
    description: string; // translation key
    icon: 'Award' | 'Sprout' | 'Recycle' | 'Lightbulb';
};

export type QuizAnswer = {
    id: string;
    text: string; // translation key
};

export type QuizQuestion = {
    id: string;
    question: string; // translation key
    answers: QuizAnswer[];
    correctAnswer: string;
    bonus: {
        metric: keyof Omit<CityMetrics, 'population'>;
        value: number;
    };
};

export type PlaceholderImage = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const BADGE_ICONS: Record<string, LucideIcon> = {
    Award,
    Sprout,
    Recycle,
    Lightbulb,
};


export const ROLES: Role[] = [
  { name: 'Citizen', Icon: User, description: 'roles.citizen.description' },
  { name: 'Student', Icon: GraduationCap, description: 'roles.student.description' },
  { name: 'Mayor', Icon: Building, description: 'roles.mayor.description' },
  { name: 'Environmentalist', Icon: HandHelping, description: 'roles.environmentalist.description' },
  { name: 'Industrialist', Icon: Factory, description: 'roles.industrialist.description' },
  { name: 'Farmer', Icon: Tractor, description: 'roles.farmer.description' },
  { name: 'Scientist', Icon: FlaskConical, description: 'roles.scientist.description' },
];

export const ENDGAME_ROLE: Role = { name: 'National / Global Leader', Icon: Globe, description: 'roles.endgame.description' };


export const INITIAL_METRICS: CityMetrics = {
  population: 5000,
  pollution: 40,
  resources: 60,
  happiness: 50,
  biodiversity: 55,
  waterSupply: 70,
  climateStability: 65,
  healthcareCost: 20,
};

// This data is now for structure, the text is in locale files.
export const STORIES: RoleStories = {
  'default': {
      chapters: {
          'start': {
              chapter: 0,
              title: "stories.default.start.title",
              situation: "stories.default.start.situation",
              story: "stories.default.start.story",
              choices: []
          }
      }
  },
  'Citizen': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "stories.citizen.chapter1.title",
        situation: "stories.citizen.chapter1.situation",
        story: "stories.citizen.chapter1.story",
        choices: [
          { text: 'stories.citizen.chapter1.choice1.text', consequence: 'stories.citizen.chapter1.choice1.consequence', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 5), happiness: m.happiness + 3, resources: m.resources - 1 }), nextChapter: 'chapter2', badge: 'community-organizer' },
          { text: 'stories.citizen.chapter1.choice2.text', consequence: 'stories.citizen.chapter1.choice2.consequence', apply: m => ({ ...m, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2) }), nextChapter: 'chapter2' },
          { text: 'stories.citizen.chapter1.choice3.text', consequence: 'stories.citizen.chapter1.choice3.consequence', apply: m => ({ ...m, pollution: m.pollution + 3, happiness: m.happiness - 2, resources: m.resources - 2 }), nextChapter: 'chapter2', ecoTipId: 'shop-wisely' },
        ]
      },
      'chapter2': {
        chapter: 2,
        title: "stories.citizen.chapter2.title",
        situation: "stories.citizen.chapter2.situation",
        story: "stories.citizen.chapter2.story",
        choices: [
          { text: 'stories.citizen.chapter2.choice1.text', consequence: 'stories.citizen.chapter2.choice1.consequence', apply: m => ({ ...m, waterSupply: m.waterSupply + 5, happiness: m.happiness + 2 }), nextChapter: 'chapter3' },
          { text: 'stories.citizen.chapter2.choice2.text', consequence: 'stories.citizen.chapter2.choice2.consequence', apply: m => ({ ...m, waterSupply: m.waterSupply + 2, happiness: m.happiness + 4, resources: m.resources - 2 }), nextChapter: 'chapter3' },
          { text: 'stories.citizen.chapter2.choice3.text', lockedText: 'stories.citizen.chapter2.choice3.lockedText', unlockCondition: (metrics) => metrics.happiness > 55, apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 3), happiness: m.happiness - 1 }), nextChapter: 'chapter3', badge: 'citizen-scientist' },
        ]
      },
      'chapter3': {
        chapter: 3,
        title: "stories.citizen.chapter3.title",
        situation: "stories.citizen.chapter3.situation",
        story: "stories.citizen.chapter3.story",
        choices: [
          { text: 'stories.citizen.chapter3.choice1.text', consequence: 'stories.citizen.chapter3.choice1.consequence', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: Math.max(0, m.pollution - 2) }), nextChapter: 'chapter4' },
          { text: 'stories.citizen.chapter3.choice2.text', consequence: 'stories.citizen.chapter3.choice2.consequence', apply: m => ({ ...m, resources: m.resources + 4, climateStability: m.climateStability + 4 }), nextChapter: 'chapter4', badge: 'green-innovator' },
          { text: 'stories.citizen.chapter3.choice3.text', consequence: 'stories.citizen.chapter3.choice3.consequence', apply: m => ({ ...m, happiness: m.happiness + 6 }), nextChapter: 'chapter4' },
        ]
      },
       'chapter4': {
        chapter: 4,
        title: "stories.citizen.chapter4.title",
        situation: "stories.citizen.chapter4.situation",
        story: "stories.citizen.chapter4.story",
        choices: [
          { text: 'stories.citizen.chapter4.choice1.text', newRole: 'Mayor', consequence: 'stories.citizen.chapter4.choice1.consequence', apply: m => ({ ...m, happiness: m.happiness + 10 }), nextChapter: 'end' },
          { text: 'stories.citizen.chapter4.choice2.text', newRole: 'Environmentalist', consequence: 'stories.citizen.chapter4.choice2.consequence', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, climateStability: m.climateStability + 5 }), nextChapter: 'end'},
          { text: 'stories.citizen.chapter4.choice3.text', consequence: 'stories.citizen.chapter4.choice3.consequence', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 7), climateStability: m.climateStability + 7 }), nextChapter: 'end'},
        ]
      },
      'end': {
        chapter: 5,
        title: "stories.citizen.end.title",
        situation: "stories.citizen.end.situation",
        story: "stories.citizen.end.story",
        choices: []
      }
    }
  },
  'Student': {
    chapters: {
      'prologue': {
        chapter: 0,
        title: "stories.student.prologue.title",
        situation: "stories.student.prologue.situation",
        story: "stories.student.prologue.story",
        choices: [],
        nextChapter: 'chapter1',
      },
      'chapter1': {
        chapter: 1,
        title: "stories.student.chapter1.title",
        situation: "stories.student.chapter1.situation",
        story: "stories.student.chapter1.story",
        choices: [
          { text: 'stories.student.chapter1.choice1.text', consequence: 'stories.student.chapter1.choice1.consequence', apply: m => ({ ...m, happiness: m.happiness + 2 }), nextChapter: 'chapter2' },
          { text: 'stories.student.chapter1.choice2.text', consequence: 'stories.student.chapter1.choice2.consequence', apply: m => ({ ...m, resources: m.resources + 1 }), nextChapter: 'chapter2' },
          { text: 'stories.student.chapter1.choice3.text', consequence: 'stories.student.chapter1.choice3.consequence', apply: m => ({ ...m, happiness: m.happiness - 1, resources: m.resources +1 }), nextChapter: 'chapter2' },
          { text: 'stories.student.chapter1.choice4.text', consequence: 'stories.student.chapter1.choice4.consequence', apply: m => ({ ...m, happiness: m.happiness + 1 }), nextChapter: 'chapter2' }
        ],
      },
      'chapter2': {
        chapter: 2,
        title: "stories.student.chapter2.title",
        situation: "stories.student.chapter2.situation",
        story: "stories.student.chapter2.story",
        choices: [
          { text: 'stories.student.chapter2.choice1.text', consequence: 'stories.student.chapter2.choice1.consequence', apply: m => ({ ...m, pollution: m.pollution + 2 }), nextChapter: 'chapter3' },
          { text: 'stories.student.chapter2.choice2.text', consequence: 'stories.student.chapter2.choice2.consequence', apply: m => ({ ...m, resources: m.resources - 1 }), nextChapter: 'chapter3' },
          { text: 'stories.student.chapter2.choice3.text', consequence: 'stories.student.chapter2.choice3.consequence', apply: m => ({ ...m, biodiversity: m.biodiversity - 1 }), nextChapter: 'chapter3' },
          { text: 'stories.student.chapter2.choice4.text', consequence: 'stories.student.chapter2.choice4.consequence', apply: m => ({ ...m, happiness: m.happiness + 2 }), nextChapter: 'chapter3' }
        ],
      },
      'chapter3': {
        chapter: 3,
        title: "stories.student.chapter3.title",
        situation: "stories.student.chapter3.situation",
        story: "stories.student.chapter3.story",
        choices: [
          { text: 'stories.student.chapter3.choice1.text', consequence: 'stories.student.chapter3.choice1.consequence', apply: m => ({ ...m }), nextChapter: 'chapter4' },
          { text: 'stories.student.chapter3.choice2.text', consequence: 'stories.student.chapter3.choice2.consequence', apply: m => ({ ...m }), nextChapter: 'chapter4' },
          { text: 'stories.student.chapter3.choice3.text', consequence: 'stories.student.chapter3.choice3.consequence', apply: m => ({ ...m }), nextChapter: 'chapter4' },
          { text: 'stories.student.chapter3.choice4.text', consequence: 'stories.student.chapter3.choice4.consequence', apply: m => ({ ...m }), nextChapter: 'chapter4' }
        ],
      },
      'chapter4': {
        chapter: 4,
        title: "stories.student.chapter4.title",
        situation: "stories.student.chapter4.situation",
        story: "stories.student.chapter4.story",
        choices: [
          { text: 'stories.student.chapter4.choice1.text', consequence: 'stories.student.chapter4.choice1.consequence', apply: m => ({ ...m, pollution: m.pollution + 1 }), nextChapter: 'chapter5' },
          { text: 'stories.student.chapter4.choice2.text', consequence: 'stories.student.chapter4.choice2.consequence', apply: m => ({ ...m, happiness: m.happiness + 1 }), nextChapter: 'chapter5' },
          { text: 'stories.student.chapter4.choice3.text', consequence: 'stories.student.chapter4.choice3.consequence', apply: m => ({ ...m }), nextChapter: 'chapter5' },
          { text: 'stories.student.chapter4.choice4.text', consequence: 'stories.student.chapter4.choice4.consequence', apply: m => ({ ...m, resources: m.resources - 1 }), nextChapter: 'chapter5' }
        ],
      },
      'chapter5': {
        chapter: 5,
        title: "stories.student.chapter5.title",
        situation: "stories.student.chapter5.situation",
        story: "stories.student.chapter5.story",
        choices: [
          { text: 'stories.student.chapter5.choice1.text', consequence: 'stories.student.chapter5.choice1.consequence', apply: m => ({ ...m }), nextChapter: 'chapter6' },
          { text: 'stories.student.chapter5.choice2.text', consequence: 'stories.student.chapter5.choice2.consequence', apply: m => ({ ...m }), nextChapter: 'chapter6' },
          { text: 'stories.student.chapter5.choice3.text', consequence: 'stories.student.chapter5.choice3.consequence', apply: m => ({ ...m }), nextChapter: 'chapter6' },
          { text: 'stories.student.chapter5.choice4.text', consequence: 'stories.student.chapter5.choice4.consequence', apply: m => ({ ...m }), nextChapter: 'chapter6' },
          { text: 'stories.student.chapter5.choice5.text', consequence: 'stories.student.chapter5.choice5.consequence', apply: m => ({ ...m }), nextChapter: 'end' }
        ],
      },
      'chapter6': {
        chapter: 6,
        title: "stories.student.chapter6.title",
        situation: "stories.student.chapter6.situation",
        story: "stories.student.chapter6.story",
        choices: [
          { text: 'stories.student.chapter6.choice1.text', consequence: 'stories.student.chapter6.choice1.consequence', apply: m => ({ ...m, happiness: m.happiness - 1 }), nextChapter: 'chapter7' },
          { text: 'stories.student.chapter6.choice2.text', consequence: 'stories.student.chapter6.choice2.consequence', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 1), happiness: m.happiness + 1 }), nextChapter: 'chapter7' },
          { text: 'stories.student.chapter6.choice3.text', consequence: 'stories.student.chapter6.choice3.consequence', apply: m => ({ ...m }), nextChapter: 'chapter7' },
          { text: 'stories.student.chapter6.choice4.text', consequence: 'stories.student.chapter6.choice4.consequence', apply: m => ({ ...m, happiness: m.happiness + 1 }), nextChapter: 'chapter7' },
          { text: 'stories.student.chapter6.choice5.text', consequence: 'stories.student.chapter6.choice5.consequence', apply: m => ({ ...m }), nextChapter: 'chapter7' }
        ],
      },
      'chapter7': {
        chapter: 7,
        title: "stories.student.chapter7.title",
        situation: "stories.student.chapter7.situation",
        story: "stories.student.chapter7.story",
        choices: [
          { text: 'stories.student.chapter7.choice1.text', consequence: 'stories.student.chapter7.choice1.consequence', apply: m => ({ ...m, happiness: m.happiness - 3 }), nextChapter: 'chapter8' },
          { text: 'stories.student.chapter7.choice2.text', consequence: 'stories.student.chapter7.choice2.consequence', apply: m => ({ ...m, happiness: m.happiness + 1 }), nextChapter: 'chapter8' },
          { text: 'stories.student.chapter7.choice3.text', consequence: 'stories.student.chapter7.choice3.consequence', apply: m => ({ ...m }), nextChapter: 'chapter8' },
          { text: 'stories.student.chapter7.choice4.text', consequence: 'stories.student.chapter7.choice4.consequence', apply: m => ({ ...m, resources: m.resources - 2 }), nextChapter: 'chapter8' },
          { text: 'stories.student.chapter7.choice5.text', consequence: 'stories.student.chapter7.choice5.consequence', apply: m => ({ ...m, happiness: m.happiness + 2 }), nextChapter: 'chapter8' }
        ],
      },
      'chapter8': {
        chapter: 8,
        title: "stories.student.chapter8.title",
        situation: "stories.student.chapter8.situation",
        story: "stories.student.chapter8.story",
        choices: [
          { text: 'stories.student.chapter8.choice1.text', consequence: 'stories.student.chapter8.choice1.consequence', apply: m => ({ ...m, pollution: Math.max(0, m.pollution-1)}), nextChapter: 'end' },
          { text: 'stories.student.chapter8.choice2.text', consequence: 'stories.student.chapter8.choice2.consequence', apply: m => ({ ...m }), nextChapter: 'end' },
          { text: 'stories.student.chapter8.choice3.text', consequence: 'stories.student.chapter8.choice3.consequence', apply: m => ({ ...m }), nextChapter: 'end' },
          { text: 'stories.student.chapter8.choice4.text', consequence: 'stories.student.chapter8.choice4.consequence', apply: m => ({ ...m }), nextChapter: 'end' },
          { text: 'stories.student.chapter8.choice5.text', consequence: 'stories.student.chapter8.choice5.consequence', apply: m => ({ ...m, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2) }), nextChapter: 'end' }
        ],
      },
      'end': {
        chapter: 100,
        title: "stories.student.end.title",
        situation: "stories.student.end.situation",
        story: "stories.student.end.story",
        choices: [],
      }
    }
  },
  'Farmer': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "stories.farmer.chapter1.title",
        situation: "stories.farmer.chapter1.situation",
        story: "stories.farmer.chapter1.story",
        choices: [
          { text: 'stories.farmer.chapter1.choice1.text', consequence: 'stories.farmer.chapter1.choice1.consequence', apply: m => ({ ...m, population: m.population + 4, biodiversity: m.biodiversity - 5, happiness: m.happiness - 3 }), nextChapter: 'chapter2_city' },
          { text: 'stories.farmer.chapter1.choice2.text', consequence: 'stories.farmer.chapter1.choice2.consequence', apply: m => ({ ...m, resources: m.resources - 4, waterSupply: m.waterSupply + 10 }), nextChapter: 'chapter2_tech' },
          { text: 'stories.farmer.chapter1.choice3.text', consequence: 'stories.farmer.chapter1.choice3.consequence', apply: m => ({ ...m, happiness: m.happiness + 2, biodiversity: m.biodiversity + 1 }), nextChapter: 'chapter2_protest' },
        ]
      },
      'chapter2_city': {
        chapter: 2,
        title: "stories.farmer.chapter2_city.title",
        situation: "stories.farmer.chapter2_city.situation",
        story: "stories.farmer.chapter2_city.story",
        choices: [
          { text: 'stories.farmer.chapter2_city.choice1.text', consequence: 'stories.farmer.chapter2_city.choice1.consequence', apply: m => ({ ...m, happiness: m.happiness - 2, resources: m.resources - 5 }), nextChapter: 'end' },
          { text: 'stories.farmer.chapter2_city.choice2.text', consequence: 'stories.farmer.chapter2_city.choice2.consequence', apply: m => ({ ...m, resources: m.resources + 3, pollution: m.pollution + 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_tech': {
        chapter: 2,
        title: "stories.farmer.chapter2_tech.title",
        situation: "stories.farmer.chapter2_tech.situation",
        story: "stories.farmer.chapter2_tech.story",
        choices: [
          { text: 'stories.farmer.chapter2_tech.choice1.text', consequence: 'stories.farmer.chapter2_tech.choice1.consequence', apply: m => ({ ...m, resources: m.resources + 15, waterSupply: m.waterSupply + 10 }), nextChapter: 'end' },
          { text: 'stories.farmer.chapter2_tech.choice2.text', consequence: 'stories.farmer.chapter2_tech.choice2.consequence', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness + 3 }), nextChapter: 'end' },
        ]
      },
      'chapter2_protest': {
        chapter: 2,
        title: "stories.farmer.chapter2_protest.title",
        situation: "stories.farmer.chapter2_protest.situation",
        story: "stories.farmer.chapter2_protest.story",
        choices: [
          { text: 'stories.farmer.chapter2_protest.choice1.text', consequence: 'stories.farmer.chapter2_protest.choice1.consequence', apply: m => ({ ...m, happiness: m.happiness - 10, biodiversity: m.biodiversity - 15 }), nextChapter: 'end' },
          { text: 'stories.farmer.chapter2_protest.choice2.text', consequence: 'stories.farmer.chapter2_protest.choice2.consequence', apply: m => ({ ...m, biodiversity: m.biodiversity + 10 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 3,
        title: "stories.farmer.end.title",
        situation: "stories.farmer.end.situation",
        story: "stories.farmer.end.story",
        choices: []
      }
    }
  },
  'Industrialist': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "stories.industrialist.chapter1.title",
        situation: "stories.industrialist.chapter1.situation",
        story: "stories.industrialist.chapter1.story",
        choices: [
          { text: 'stories.industrialist.chapter1.choice1.text', consequence: 'stories.industrialist.chapter1.choice1.consequence', apply: m => ({ ...m, pollution: m.pollution + 5, resources: m.resources + 5 }), nextChapter: 'chapter2_greenwash' },
          { text: 'stories.industrialist.chapter1.choice2.text', consequence: 'stories.industrialist.chapter1.choice2.consequence', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 15), resources: m.resources - 10 }), nextChapter: 'chapter2_greentech' },
          { text: 'stories.industrialist.chapter1.choice3.text', consequence: 'stories.industrialist.chapter1.choice3.consequence', apply: m => ({ ...m, pollution: m.pollution + 10, happiness: m.happiness - 15 }), nextChapter: 'chapter2_crush' },
        ]
      },
      'chapter2_greenwash': {
        chapter: 2,
        title: "stories.industrialist.chapter2_greenwash.title",
        situation: "stories.industrialist.chapter2_greenwash.situation",
        story: "stories.industrialist.chapter2_greenwash.story",
        choices: [
          { text: 'stories.industrialist.chapter2_greenwash.choice1.text', consequence: 'stories.industrialist.chapter2_greenwash.choice1.consequence', apply: m => ({ ...m, resources: m.resources + 20, biodiversity: m.biodiversity - 10 }), nextChapter: 'end' },
          { text: 'stories.industrialist.chapter2_greenwash.choice2.text', consequence: 'stories.industrialist.chapter2_greenwash.choice2.consequence', apply: m => ({ ...m, happiness: m.happiness + 5, biodiversity: m.biodiversity + 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_greentech': {
        chapter: 2,
        title: "stories.industrialist.chapter2_greentech.title",
        situation: "stories.industrialist.chapter2_greentech.situation",
        story: "stories.industrialist.chapter2_greentech.story",
        choices: [
          { text: 'stories.industrialist.chapter2_greentech.choice1.text', consequence: 'stories.industrialist.chapter2_greentech.choice1.consequence', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 20), climateStability: m.climateStability + 15 }), nextChapter: 'end' },
          { text: 'stories.industrialist.chapter2_greentech.choice2.text', consequence: 'stories.industrialist.chapter2_greentech.choice2.consequence', apply: m => ({ ...m, happiness: m.happiness - 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_crush': {
        chapter: 2,
        title: "stories.industrialist.chapter2_crush.title",
        situation: "stories.industrialist.chapter2_crush.situation",
        story: "stories.industrialist.chapter2_crush.story",
        choices: [
          { text: 'stories.industrialist.chapter2_crush.choice1.text', consequence: 'stories.industrialist.chapter2_crush.choice1.consequence', apply: m => ({ ...m, happiness: m.happiness - 20 }), nextChapter: 'end' },
          { text: 'stories.industrialist.chapter2_crush.choice2.text', consequence: 'stories.industrialist.chapter2_crush.choice2.consequence', apply: m => ({ ...m, pollution: m.pollution - 5, happiness: m.happiness + 5 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 3,
        title: "stories.industrialist.end.title",
        situation: "stories.industrialist.end.situation",
        story: "stories.industrialist.end.story",
        choices: []
      }
    }
  },
  'Mayor': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "stories.mayor.chapter1.title",
        situation: "stories.mayor.chapter1.situation",
        story: "stories.mayor.chapter1.story",
        choices: [
          { text: 'stories.mayor.chapter1.choice1.text', consequence: 'stories.mayor.chapter1.choice1.consequence', apply: m => ({ ...m, resources: m.resources + 10, pollution: m.pollution + 10 }), nextChapter: 'chapter2_industrial' },
          { text: 'stories.mayor.chapter1.choice2.text', consequence: 'stories.mayor.chapter1.choice2.consequence', apply: m => ({ ...m, resources: m.resources - 10, climateStability: m.climateStability + 5 }), nextChapter: 'chapter2_green' },
          { text: 'stories.mayor.chapter1.choice3.text', consequence: 'stories.mayor.chapter1.choice3.consequence', apply: m => ({ ...m, resources: m.resources - 2, pollution: Math.max(0, m.pollution - 2) }), nextChapter: 'chapter2_balanced' },
        ]
      },
      'chapter2_industrial': {
        chapter: 2,
        title: "stories.mayor.chapter2_industrial.title",
        situation: "stories.mayor.chapter2_industrial.situation",
        story: "stories.mayor.chapter2_industrial.story",
        choices: [
          { text: 'stories.mayor.chapter2_industrial.choice1.text', consequence: 'stories.mayor.chapter2_industrial.choice1.consequence', apply: m => ({ ...m, population: m.population - 20, resources: m.resources - 15 }), nextChapter: 'end' },
          { text: 'stories.mayor.chapter2_industrial.choice2.text', consequence: 'stories.mayor.chapter2_industrial.choice2.consequence', apply: m => ({ ...m, happiness: m.happiness + 2 }), nextChapter: 'end_gamble' },
        ]
      },
      'end_gamble': {
        chapter: 3,
        title: "stories.mayor.end_gamble.title",
        situation: "stories.mayor.end_gamble.situation",
        story: "stories.mayor.end_gamble.story",
        choices: [
            { text: 'stories.mayor.end_gamble.choice1.text', consequence: 'stories.mayor.end_gamble.choice1.consequence', apply: m => ({ ...m, happiness: m.happiness + 20, population: m.population - 50 }), nextChapter: 'end' },
            { text: 'stories.mayor.end_gamble.choice2.text', consequence: 'stories.mayor.end_gamble.choice2.consequence', apply: m => ({ ...m, happiness: m.happiness - 50, population: m.population - 50 }), nextChapter: 'end' },
        ]
      },
      'chapter2_green': {
        chapter: 2,
        title: "stories.mayor.chapter2_green.title",
        situation: "stories.mayor.chapter2_green.situation",
        story: "stories.mayor.chapter2_green.story",
        choices: [
          { text: 'stories.mayor.chapter2_green.choice1.text', consequence: 'stories.mayor.chapter2_green.choice1.consequence', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness + 5 }), nextChapter: 'end' },
          { text: 'stories.mayor.chapter2_green.choice2.text', consequence: 'stories.mayor.chapter2_green.choice2.consequence', apply: m => ({ ...m, happiness: m.happiness - 7, population: m.population + 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_balanced': {
        chapter: 2,
        title: "stories.mayor.chapter2_balanced.title",
        situation: "stories.mayor.chapter2_balanced.situation",
        story: "stories.mayor.chapter2_balanced.story",
        choices: [
          { text: 'stories.mayor.chapter2_balanced.choice1.text', consequence: 'stories.mayor.chapter2_balanced.choice1.consequence', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 10), climateStability: m.climateStability + 8 }), nextChapter: 'end' },
          { text: 'stories.mayor.chapter2_balanced.choice2.text', consequence: 'stories.mayor.chapter2_balanced.choice2.consequence', apply: m => ({ ...m, pollution: m.pollution + 12, resources: m.resources + 8 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 3,
        title: "stories.mayor.end.title",
        situation: "stories.mayor.end.situation",
        story: "stories.mayor.end.story",
        choices: []
      }
    }
  },
  'Scientist': {
    chapters: {
       'chapter1': {
        chapter: 1,
        title: "stories.scientist.chapter1.title",
        situation: "stories.scientist.chapter1.situation",
        story: "stories.scientist.chapter1.story",
        choices: [
          { text: 'stories.scientist.chapter1.choice1.text', consequence: 'stories.scientist.chapter1.choice1.consequence', apply: m => ({ ...m, climateStability: m.climateStability + 5, pollution: Math.max(0, m.pollution - 5) }), nextChapter: 'chapter2_sell' },
          { text: 'stories.scientist.chapter1.choice2.text', consequence: 'stories.scientist.chapter1.choice2.consequence', apply: m => ({ ...m, climateStability: m.climateStability + 10, happiness: m.happiness + 5 }), nextChapter: 'chapter2_open' },
          { text: 'stories.scientist.chapter1.choice3.text', consequence: 'stories.scientist.chapter1.choice3.consequence', apply: m => ({ ...m, happiness: m.happiness - 1 }), nextChapter: 'chapter2_secret' },
        ]
      },
      'chapter2_sell': {
        chapter: 2,
        title: "stories.scientist.chapter2_sell.title",
        situation: "stories.scientist.chapter2_sell.situation",
        story: "stories.scientist.chapter2_sell.story",
        choices: [
          { text: 'stories.scientist.chapter2_sell.choice1.text', consequence: 'stories.scientist.chapter2_sell.choice1.consequence', apply: m => ({ ...m, climateStability: m.climateStability + 8, happiness: m.happiness + 4 }), nextChapter: 'end' },
          { text: 'stories.scientist.chapter2_sell.choice2.text', consequence: 'stories.scientist.chapter2_sell.choice2.consequence', apply: m => ({ ...m, happiness: m.happiness - 5 }), nextChapter: 'end' },
        ]
      },
      'chapter2_open': {
        chapter: 2,
        title: "stories.scientist.chapter2_open.title",
        situation: "stories.scientist.chapter2_open.situation",
        story: "stories.scientist.chapter2_open.story",
        choices: [
          { text: 'stories.scientist.chapter2_open.choice1.text', consequence: 'stories.scientist.chapter2_open.choice1.consequence', apply: m => ({ ...m, happiness: m.happiness - 3 }), nextChapter: 'end' },
          { text: 'stories.scientist.chapter2_open.choice2.text', consequence: 'stories.scientist.chapter2_open.choice2.consequence', apply: m => ({ ...m, climateStability: m.climateStability + 12, biodiversity: m.biodiversity - 5 }), nextChapter: 'end' },
        ]
      },
      'chapter2_secret': {
        chapter: 2,
        title: "stories.scientist.chapter2_secret.title",
        situation: "stories.scientist.chapter2_secret.situation",
        story: "stories.scientist.chapter2_secret.story",
        choices: [
          { text: 'stories.scientist.chapter2_secret.choice1.text', consequence: 'stories.scientist.chapter2_secret.choice1.consequence', apply: m => ({ ...m, climateStability: m.climateStability + 20, happiness: m.happiness + 10 }), nextChapter: 'end' },
          { text: 'stories.scientist.chapter2_secret.choice2.text', consequence: 'stories.scientist.chapter2_secret.choice2.consequence', apply: m => ({ ...m, happiness: m.happiness - 15 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 3,
        title: "stories.scientist.end.title",
        situation: "stories.scientist.end.situation",
        story: "stories.scientist.end.story",
        choices: []
      }
    }
  },
  'Environmentalist': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "stories.environmentalist.chapter1.title",
        situation: "stories.environmentalist.chapter1.situation",
        story: "stories.environmentalist.chapter1.story",
        choices: [
          { text: 'stories.environmentalist.chapter1.choice1.text', consequence: 'stories.environmentalist.chapter1.choice1.consequence', apply: m => ({ ...m, biodiversity: m.biodiversity + 3, happiness: m.happiness + 5 }), nextChapter: 'chapter2_protest' },
          { text: 'stories.environmentalist.chapter1.choice2.text', consequence: 'stories.environmentalist.chapter1.choice2.consequence', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, resources: m.resources - 2 }), nextChapter: 'chapter2_action' },
          { text: 'stories.environmentalist.chapter1.choice3.text', consequence: 'stories.environmentalist.chapter1.choice3.consequence', apply: m => ({ ...m, biodiversity: m.biodiversity + 2, happiness: m.happiness - 1 }), nextChapter: 'chapter2_negotiate' },
        ]
      },
      'chapter2_protest': {
        chapter: 2,
        title: "stories.environmentalist.chapter2_protest.title",
        situation: "stories.environmentalist.chapter2_protest.situation",
        story: "stories.environmentalist.chapter2_protest.story",
        choices: [
          { text: 'stories.environmentalist.chapter2_protest.choice1.text', consequence: 'stories.environmentalist.chapter2_protest.choice1.consequence', apply: m => ({ ...m, biodiversity: m.biodiversity + 10, happiness: m.happiness + 5 }), nextChapter: 'end' },
          { text: 'stories.environmentalist.chapter2_protest.choice2.text', consequence: 'stories.environmentalist.chapter2_protest.choice2.consequence', apply: m => ({ ...m, biodiversity: m.biodiversity + 7, happiness: m.happiness + 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_action': {
        chapter: 2,
        title: "stories.environmentalist.chapter2_action.title",
        situation: "stories.environmentalist.chapter2_action.situation",
        story: "stories.environmentalist.chapter2_action.story",
        choices: [
          { text: 'stories.environmentalist.chapter2_action.choice1.text', consequence: 'stories.environmentalist.chapter2_action.choice1.consequence', apply: m => ({ ...m, biodiversity: m.biodiversity - 10, happiness: m.happiness - 5 }), nextChapter: 'end' },
          { text: 'stories.environmentalist.chapter2_action.choice2.text', consequence: 'stories.environmentalist.chapter2_action.choice2.consequence', apply: m => ({ ...m, biodiversity: m.biodiversity + 8, happiness: m.happiness - 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_negotiate': {
        chapter: 2,
        title: "stories.environmentalist.chapter2_negotiate.title",
        situation: "stories.environmentalist.chapter2_negotiate.situation",
        story: "stories.environmentalist.chapter2_negotiate.story",
        choices: [
          { text: 'stories.environmentalist.chapter2_negotiate.choice1.text', consequence: 'stories.environmentalist.chapter2_negotiate.choice1.consequence', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, pollution: m.pollution + 5 }), nextChapter: 'end' },
          { text: 'stories.environmentalist.chapter2_negotiate.choice2.text', consequence: 'stories.environmentalist.chapter2_negotiate.choice2.consequence', apply: m => ({ ...m, biodiversity: m.biodiversity - 10, happiness: m.happiness - 4 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 3,
        title: "stories.environmentalist.end.title",
        situation: "stories.environmentalist.end.situation",
        story: "stories.environmentalist.end.story",
        choices: []
      }
    }
  },
  'National / Global Leader': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "stories.leader.chapter1.title",
        situation: "stories.leader.chapter1.situation",
        story: "stories.leader.chapter1.story",
        choices: [
          { text: 'stories.leader.chapter1.choice1.text', consequence: 'stories.leader.chapter1.choice1.consequence', apply: m => ({...m, climateStability: m.climateStability + 15, pollution: Math.max(0, m.pollution - 10) }), nextChapter: 'chapter2_treaty' },
          { text: 'stories.leader.chapter1.choice2.text', consequence: 'stories.leader.chapter1.choice2.consequence', apply: m => ({...m, resources: m.resources + 5, climateStability: m.climateStability - 5 }), nextChapter: 'chapter2_fortress' },
          { text: 'stories.leader.chapter1.choice3.text', consequence: 'stories.leader.chapter1.choice3.consequence', apply: m => ({...m, resources: m.resources + 10, happiness: m.happiness - 15 }), nextChapter: 'chapter2_militarize' },
        ]
      },
      'chapter2_treaty': {
        chapter: 2,
        title: "stories.leader.chapter2_treaty.title",
        situation: "stories.leader.chapter2_treaty.situation",
        story: "stories.leader.chapter2_treaty.story",
        choices: [
          { text: 'stories.leader.chapter2_treaty.choice1.text', consequence: 'stories.leader.chapter2_treaty.choice1.consequence', apply: m => ({ ...m, climateStability: m.climateStability + 5, resources: m.resources - 3 }), nextChapter: 'end' },
          { text: 'stories.leader.chapter2_treaty.choice2.text', consequence: 'stories.leader.chapter2_treaty.choice2.consequence', apply: m => ({ ...m, resources: m.resources + 2, happiness: m.happiness + 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_fortress': {
        chapter: 2,
        title: "stories.leader.chapter2_fortress.title",
        situation: "stories.leader.chapter2_fortress.situation",
        story: "stories.leader.chapter2_fortress.story",
        choices: [
          { text: 'stories.leader.chapter2_fortress.choice1.text', consequence: 'stories.leader.chapter2_fortress.choice1.consequence', apply: m => ({ ...m, climateStability: m.climateStability + 10 }), nextChapter: 'end' },
          { text: 'stories.leader.chapter2_fortress.choice2.text', consequence: 'stories.leader.chapter2_fortress.choice2.consequence', apply: m => ({ ...m, happiness: m.happiness - 5 }), nextChapter: 'end' },
        ]
      },
      'chapter2_militarize': {
        chapter: 2,
        title: "stories.leader.chapter2_militarize.title",
        situation: "stories.leader.chapter2_militarize.situation",
        story: "stories.leader.chapter2_militarize.story",
        choices: [
          { text: 'stories.leader.chapter2_militarize.choice1.text', consequence: 'stories.leader.chapter2_militarize.choice1.consequence', apply: m => ({ ...m, happiness: m.happiness + 10, climateStability: m.climateStability + 5 }), nextChapter: 'end' },
          { text: 'stories.leader.chapter2_militarize.choice2.text', consequence: 'stories.leader.chapter2_militarize.choice2.consequence', apply: m => ({ ...m, resources: m.resources - 20, pollution: m.pollution + 40, biodiversity: m.biodiversity - 30 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 3,
        title: "stories.leader.end.title",
        situation: "stories.leader.end.situation",
        story: "stories.leader.end.story",
        choices: []
      }
    }
  }
};


export const METRIC_DETAILS: Record<keyof Omit<CityMetrics, 'population'>, { Icon: LucideIcon; label: string; range: [number, number]; higherIsBetter: boolean }> = {
  pollution: { Icon: CloudFog, label: 'metrics.pollution.label', range: [0, 100], higherIsBetter: false },
  resources: { Icon: Package, label: 'metrics.resources.label', range: [0, 100], higherIsBetter: true },
  happiness: { Icon: Smile, label: 'metrics.happiness.label', range: [0, 100], higherIsBetter: true },
  biodiversity: { Icon: Leaf, label: 'metrics.biodiversity.label', range: [0, 100], higherIsBetter: true },
  waterSupply: { Icon: Droplets, label: 'metrics.waterSupply.label', range: [0, 100], higherIsBetter: true },
  climateStability: { Icon: Thermometer, label: 'metrics.climateStability.label', range: [0, 100], higherIsBetter: true },
  healthcareCost: { Icon: HeartPulse, label: 'metrics.healthcareCost.label', range: [0, 100], higherIsBetter: false },
};

// Moved to locale files
export const BADGES: Badge[] = [
    {
        "id": "community-organizer",
        "title": "badges.community-organizer.title",
        "description": "badges.community-organizer.description",
        "icon": "Award"
    },
    {
        "id": "citizen-scientist",
        "title": "badges.citizen-scientist.title",
        "description": "badges.citizen-scientist.description",
        "icon": "Sprout"
    },
    {
        "id": "green-innovator",
        "title": "badges.green-innovator.title",
        "description": "badges.green-innovator.description",
        "icon": "Lightbulb"
    },
    {
        "id": "waste-warrior",
        "title": "badges.waste-warrior.title",
        "description": "badges.waste-warrior.description",
        "icon": "Recycle"
    }
]

    