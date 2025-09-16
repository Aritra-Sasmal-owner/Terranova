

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
import badgesData from './badges.json';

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
  nextChapter: string;
  newRole?: RoleName;
  unlockCondition?: (metrics: CityMetrics) => boolean;
  isAvailable?: boolean; // Processed in component
  lockedText?: string;
  unlockHint?: string;
  badge?: string;
};

export type Chapter = {
  title: string;
  chapter: number;
  situation: string;
  story: string;
  choices: Choice[];
};

export type RoleStory = {
  chapters: Record<string, Chapter>;
};

export type RoleStories = Record<RoleName, RoleStory>;

export type Badge = {
    id: string;
    title: string;
    description: string;
    icon: 'Award' | 'Sprout' | 'Recycle' | 'Lightbulb';
};

export type QuizAnswer = {
    id: string;
    text: string;
};

export type QuizQuestion = {
    id: string;
    question: string;
    answers: QuizAnswer[];
    correctAnswer: string;
    bonus: {
        metric: keyof Omit<CityMetrics, 'population'>;
        value: number;
    };
};

export const BADGE_ICONS: Record<string, LucideIcon> = {
    Award,
    Sprout,
    Recycle,
    Lightbulb,
};

export const BADGES: Badge[] = badgesData.badges;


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
  healthcareCost: 20,
};

export const STORIES: RoleStories = {
  'default': {
      chapters: {
          'start': {
              chapter: 0,
              title: "The Journey Begins",
              situation: "A new story is about to unfold. Your choices will shape the future.",
              story: "Welcome to TerraNova. The fate of this world is in your hands. Choose your path wisely.",
              choices: []
          }
      }
  },
  'Citizen': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "A Mother's Resolve",
        situation: "The city air is thick with smog, and your daughter's persistent cough is a constant reminder of the growing pollution.",
        story: "You return from a long day to find your daughter coughing again, the city's hazy smog obscuring the stars she longs to see. Her innocent question, 'Why can’t we see the stars anymore?', strikes a chord. You realize that a healthy environment is not a luxury, but a basic right. You must act. But how does one person change a city?",
        choices: [
          { text: 'Organize a community cleanup drive.', consequence: 'This fosters community spirit and demonstrates public will. Visible improvements, even small ones, can build momentum for larger policy changes.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 5), happiness: m.happiness + 3, resources: m.resources - 1 }), nextChapter: 'chapter2', badge: 'community-organizer' },
          { text: 'Attend local council meetings to voice concerns.', consequence: 'Engaging with civic processes is slow but fundamental to democracy. Your persistence can put pollution on the official agenda.', apply: m => ({ ...m, happiness: m.happiness + 1, pollution: Math.max(0, m.pollution - 2) }), nextChapter: 'chapter2' },
          { text: 'Invest in an expensive home air purifier.', consequence: 'This addresses the immediate symptom for your family but ignores the root cause, an example of how individual, market-based solutions can sometimes delay collective action.', apply: m => ({ ...m, pollution: m.pollution + 3, happiness: m.happiness - 2, resources: m.resources - 2 }), nextChapter: 'chapter2' },
        ]
      },
      'chapter2': {
        chapter: 2,
        title: "The Widening Cracks",
        situation: "A city-wide drought grips the region, and contaminated water is causing health issues. Small actions feel insufficient.",
        story: "Your initial actions brought a flicker of hope, but now a severe drought has hit, a clear sign of climate instability. Water is contaminated, and an elderly neighbor, sick and unable to afford clean water, confronts you: 'Good intentions don’t fill a glass.' This highlights the concept of 'environmental justice'—the poorest are often the first and worst affected.",
        choices: [
          { text: 'Organize a protest at the water department.', consequence: 'Public demonstrations can attract media attention, creating political pressure that can be more effective than quiet lobbying.', apply: m => ({ ...m, waterSupply: m.waterSupply + 5, happiness: m.happiness + 2 }), nextChapter: 'chapter3' },
          { text: 'Start a fundraiser for water filters for the community.', consequence: 'This is a form of mutual aid. It provides immediate relief but can also show that community-led solutions are viable and necessary.', apply: m => ({ ...m, waterSupply: m.waterSupply + 2, happiness: m.happiness + 4, resources: m.resources - 2 }), nextChapter: 'chapter3' },
          { text: 'Document pollution sources for the Mayor.', lockedText: 'Submit report (Requires low pollution)', unlockCondition: m => m.pollution < 35, consequence: 'Citizen science is a powerful tool. Your data provides crucial evidence but gets buried in bureaucracy, showing how systemic inertia can resist change.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 3), happiness: m.happiness - 1 }), nextChapter: 'chapter3', badge: 'citizen-scientist' },
        ]
      },
      'chapter3': {
        chapter: 3,
        title: "A Voice for the Voiceless",
        situation: "You've become a recognized activist, but now you must confront the powerful industrialist, Mr. Kapoor, in a public debate.",
        story: "A year later, you're a recognized activist. As climate disasters worsen, your influence grows. You're invited to a town hall to debate the city's future against a powerful industrialist who argues, 'Progress requires sacrifice.' This is a classic 'jobs vs. environment' debate, often a false dichotomy.",
        choices: [
          { text: 'Confront the industrialist with scientific data.', consequence: 'Using evidence-based arguments can sway public opinion and reframe the debate from one of opinion to one of fact.', apply: m => ({ ...m, happiness: m.happiness + 5, pollution: Math.max(0, m.pollution - 2) }), nextChapter: 'chapter4' },
          { text: 'Propose a “Green Business” incentive plan.', consequence: 'This shifts the narrative to one of economic opportunity, arguing that sustainability can be profitable and create new kinds of jobs.', apply: m => ({ ...m, resources: m.resources + 4, climateStability: m.climateStability + 4 }), nextChapter: 'chapter4', badge: 'green-innovator' },
          { text: 'Rally the audience with personal stories of suffering.', consequence: 'Emotional narratives are powerful tools for social change, as they make abstract issues personal and relatable.', apply: m => ({ ...m, happiness: m.happiness + 6 }), nextChapter: 'chapter4' },
        ]
      },
       'chapter4': {
        chapter: 4,
        title: "Legacy of Choice",
        situation: "You are now a respected leader. What final path will you choose to dedicate your life to for the city's future?",
        story: "You are no longer just a resident; you are a voice for the people, a testament to how grassroots movements can create leaders. Staring at the smog-choked skyline, you realize you must make a final choice—not just for yourself, but for the city's future. How will you scale your impact?",
        choices: [
          { text: 'Run for Mayor to change the system from within.', newRole: 'Mayor', consequence: 'Move from advocacy to governance to enact systemic policy changes, facing the challenges of political compromise.', apply: m => ({ ...m, happiness: m.happiness + 10 }), nextChapter: 'end' },
          { text: 'Create a non-profit to empower other communities.', newRole: 'Environmentalist', consequence: 'Focus on building scalable, community-based solutions, recognizing that lasting change often comes from the ground up.', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, climateStability: m.climateStability + 5 }), nextChapter: 'end'},
          { text: 'Become an investigative journalist to expose corruption.', consequence: 'Dedicate yourself to holding power accountable, understanding that a free and active press is a cornerstone of a functional society.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 7), climateStability: m.climateStability + 7 }), nextChapter: 'end'},
        ]
      },
      'end': {
        chapter: 5,
        title: "The Ripple Effect",
        situation: "Your journey as a Citizen is over, but the fight for a better world continues.",
        story: "You look back at the path you’ve walked, from a concerned parent to a leader. Your choices created ripples, demonstrating the 'socio-ecological model' where individual actions influence community, which in turn can influence policy. The fight is never truly over, but a new challenge awaits.",
        choices: []
      }
    }
  },
  'Student': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "The Awakening",
        situation: "The world's problems feel distant until a conversation in the library makes you realize your generation must act.",
        story: "You spend your days in lectures and your evenings online, while the world outside is changing fast. One night, you overhear professors discussing a water crisis: 'If the youth don’t step up, who will?' For the first time, the world’s problems feel like your own.",
        choices: [
          { text: 'Launch a campus campaign against food waste.', consequence: 'Your campaign goes viral, reducing waste but slowing down cafeteria service.', apply: m => ({ ...m, resources: m.resources + 2, happiness: m.happiness + 1 }), nextChapter: 'chapter2', badge: 'waste-warrior' },
          { text: 'Join a local tree-planting group.', consequence: 'You spend weekends planting saplings. It’s tiring, but a quiet pride grows in you.', apply: m => ({ ...m, biodiversity: m.biodiversity + 3, happiness: m.happiness + 2 }), nextChapter: 'chapter2' },
          { text: 'Organize a campus debate on climate change.', consequence: 'The debate is fiery, sparking conversation but also revealing deep divisions.', apply: m => ({ ...m, happiness: m.happiness + 2 }), nextChapter: 'chapter2' },
        ]
      },
       'chapter2': {
        chapter: 2,
        title: "Knowledge into Action",
        situation: "A visit home reveals the real-world consequences of environmental issues, pushing you to use your knowledge for larger change.",
        story: "A drought hits the city, and news of farmer suicides is rampant. You visit your parents and find your father's farm failing. 'Books won’t save us, son. What will you do with your knowledge?' he asks. You return to the city determined to do more.",
        choices: [
          { text: 'Create an app to donate leftover food.', consequence: 'Your app is a success, but it drains your savings.', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness + 4 }), nextChapter: 'chapter3' },
          { text: 'Organize climate-awareness workshops in schools.', consequence: 'You inspire kids, but your grades drop as you struggle to balance everything.', apply: m => ({ ...m, happiness: m.happiness + 3, climateStability: m.climateStability + 2 }), nextChapter: 'chapter3' },
          { text: 'Join a nationwide student protest for renewable energy.', lockedText: "Protest (Requires high happiness)", unlockCondition: m => m.happiness > 55, consequence: 'The protest gets attention, but you narrowly avoid expulsion after many students are arrested.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 4), happiness: m.happiness - 2 }), nextChapter: 'chapter3' },
        ]
      },
       'chapter3': {
        chapter: 3,
        title: "The Generational Divide",
        situation: "You've become a voice for the youth, but now you must face an industrialist on a national stage who believes you should stick to studying.",
        story: "Your reputation has grown, but so has the resistance. You are invited to a TV debate against an industrialist who argues, 'Students should study, not interfere in national policy.'",
        choices: [
          { text: 'Confront him with data and emotion.', consequence: 'The debate goes viral. The youth rally behind you.', apply: m => ({ ...m, happiness: m.happiness + 5 }), nextChapter: 'chapter4' },
          { text: 'Push for green innovation and common ground.', consequence: 'You surprise everyone, and investors take notice of your pragmatic approach.', apply: m => ({ ...m, resources: m.resources + 4, climateStability: m.climateStability + 4 }), nextChapter: 'chapter4' },
          { text: 'Rally the audience with personal stories.', consequence: 'Your story about your father’s farm moves the audience, but critics call you “too emotional.”', apply: m => ({ ...m, happiness: m.happiness + 6 }), nextChapter: 'chapter4' },
        ]
      },
       'chapter4': {
        chapter: 4,
        title: "A Future to Build",
        situation: "You are a leader of your generation. You must now choose the path that will define your life's work.",
        story: "You are no longer just a student; you are a leader. Staring at the smoggy skyline, you must decide what kind of future you will dedicate your life to building.",
        choices: [
          { text: 'Become a community leader at the grassroots.', newRole: 'Environmentalist', consequence: 'Build a network of deeply human, local eco-villages.', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, climateStability: m.climateStability + 5 }), nextChapter: 'end' },
          { text: 'Pursue science to invent breakthrough green tech.', newRole: 'Scientist', consequence: 'Your invention of affordable solar tiles transforms cities, but you face corporate battles.', apply: m => ({ ...m, climateStability: m.climateStability + 15, pollution: Math.max(0, m.pollution - 10) }), nextChapter: 'end' },
          { text: 'Enter politics to push for national reforms.', newRole: 'National / Global Leader', consequence: 'You become a minister. Progress is slow, but the world slowly shifts under your guidance.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 7), climateStability: m.climateStability + 7 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 5,
        title: "The First Step",
        situation: "Your student days are over, but your journey to change the world has just begun.",
        story: "You look back at the world your generation helped shape. Your choices mattered because you started something bigger than yourself. A new challenge awaits.",
        choices: []
      }
    }
  },
  'Farmer': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "The Cracked Earth",
        situation: "Drought has ravaged your land, and a contractor offers to buy it for a new factory, presenting a choice between your heritage and survival.",
        story: "The earth is cracked, the rains have failed, and you are deep in debt. A contractor wants to buy your ancestral land for a factory, offering enough money to clear your debts and move to the city. It's a choice between your family's history and its future.",
        choices: [
          { text: 'Sell the land and move to the city.', consequence: 'Your debt is cleared, but you lose your way of life.', apply: m => ({ ...m, population: m.population + 4, biodiversity: m.biodiversity - 5, happiness: m.happiness - 3 }), nextChapter: 'chapter2_city' },
          { text: 'Invest in drought-resistant crops and tech.', consequence: 'A huge financial risk that could save your farm or ruin you completely.', apply: m => ({ ...m, resources: m.resources - 4, waterSupply: m.waterSupply + 10 }), nextChapter: 'chapter2_tech' },
          { text: 'Organize farmers to protest deforestation.', consequence: 'You fight for your region’s water source, opposing powerful interests.', apply: m => ({ ...m, happiness: m.happiness + 2, biodiversity: m.biodiversity + 1 }), nextChapter: 'chapter2_protest' },
        ]
      },
      'chapter2_city': {
        chapter: 2,
        title: "Concrete Jungle",
        situation: "Years later in the city, the money is gone. You work as a day laborer, and the factory on your old land is a major polluter.",
        story: "Five years later, the city is a concrete maze. The money is gone, and you work as a day laborer. The factory on your old land pollutes the air, and your grandchildren are developing familiar coughs.",
        choices: [
          { text: 'Join a lawsuit against the Industrialist.', consequence: 'A long legal battle for justice and compensation.', apply: m => ({ ...m, happiness: m.happiness - 2, resources: m.resources - 5 }), nextChapter: 'end' },
          { text: 'Find work in the factory on your old land.', consequence: 'The irony is bitter, but the pay is steady. You become a cog in the machine.', apply: m => ({ ...m, resources: m.resources + 3, pollution: m.pollution + 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_tech': {
        chapter: 2,
        title: "The Unlikely Harvest",
        situation: "Your gamble paid off. The Mayor wants to subsidize your methods, but it means partnering with the very industrialist clearing forests.",
        story: "Two years later, your gamble worked. Your farm is thriving. The Mayor wants to subsidize your methods across the region, but it means partnering with Mr. Kapoor's corporation.",
        choices: [
          { text: 'Accept the partnership.', consequence: 'Your methods spread, but you empower the Industrialist.', apply: m => ({ ...m, resources: m.resources + 15, waterSupply: m.waterSupply + 10 }), nextChapter: 'end' },
          { text: 'Decline and teach other farmers yourself.', consequence: 'A slower, smaller impact, but free from corporate control.', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness + 3 }), nextChapter: 'end' },
        ]
      },
      'chapter2_protest': {
        chapter: 2,
        title: "The Price of Defiance",
        situation: "The protests are met with force, and your son is arrested. You must choose between the cause and your family.",
        story: "The protests are met with force, declared illegal by the Mayor. Your son is arrested. Do you continue the fight for the forest, or give up to secure his release?",
        choices: [
          { text: 'Give up the fight for your son.', consequence: 'Your son is released, but the forest and your community’s spirit are broken.', apply: m => ({ ...m, happiness: m.happiness - 10, biodiversity: m.biodiversity - 15 }), nextChapter: 'end' },
          { text: 'Use your son’s arrest to attract national attention.', consequence: 'An NGO gets involved, but your son could face serious charges.', apply: m => ({ ...m, biodiversity: m.biodiversity + 10 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 3,
        title: "Seeds of the Future",
        situation: "Your journey as a farmer has ended, leaving you to ponder the true meaning of survival.",
        story: "The dust has settled. Your farm, or its memory, is a testament to your choices. You ponder a difficult truth: Is it better to adapt to a broken world, or to fight for the world that should be, even if it costs you everything?",
        choices: []
      }
    }
  },
  'Industrialist': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "The Price of Progress",
        situation: "A pollution scandal has exposed your company, tanking share prices and turning public opinion against you. Even your son questions your legacy.",
        story: "You stand in your penthouse, looking down on the city. An exposé on your factories' pollution has just crashed your stock prices. Protesters are outside, and your own son asks, 'Dad, are we the bad guys?' You are at a crossroads.",
        choices: [
          { text: 'Launch a PR campaign to "greenwash" your image.', consequence: 'Buy time with slick ads while changing nothing.', apply: m => ({ ...m, pollution: m.pollution + 5, resources: m.resources + 5 }), nextChapter: 'chapter2_greenwash' },
          { text: 'Invest heavily in cutting-edge green technology.', consequence: 'Hugely expensive, but it could make your company a true leader.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 15), resources: m.resources - 10 }), nextChapter: 'chapter2_greentech' },
          { text: 'Crush the protests and silence the media.', consequence: 'A brutal, effective short-term solution that makes dangerous enemies.', apply: m => ({ ...m, pollution: m.pollution + 10, happiness: m.happiness - 15 }), nextChapter: 'chapter2_crush' },
        ]
      },
      'chapter2_greenwash': {
        chapter: 2,
        title: "The Gilded Cage",
        situation: "Your greenwashing was a success. Now, the Mayor offers tax breaks for a new factory in a pristine coastal area.",
        story: "The greenwashing worked. Now, the Mayor is offering massive tax breaks for a new factory in a fragile mangrove ecosystem. It's a golden opportunity for expansion.",
        choices: [
          { text: 'Accept, but build secretly through a subsidiary.', consequence: 'Profits skyrocket, but the environmental damage is a ticking time bomb.', apply: m => ({ ...m, resources: m.resources + 20, biodiversity: m.biodiversity - 10 }), nextChapter: 'end' },
          { text: 'Publicly decline, citing environmental commitment.', consequence: 'Your brand becomes trusted, but you miss a massive financial opportunity.', apply: m => ({ ...m, happiness: m.happiness + 5, biodiversity: m.biodiversity + 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_greentech': {
        chapter: 2,
        title: "An Unlikely Alliance",
        situation: "Your green transition is painful, but a visionary scientist proposes a partnership to develop a revolutionary carbon-negative material. It requires sharing control.",
        story: "The green transition is painful, with layoffs causing public anger. But your new green cement attracts a scientist, Dr. Rao. She proposes a partnership on a world-changing material, but it would require you to share patents and control.",
        choices: [
          { text: 'Form an open partnership with the Scientist.', consequence: 'Together, you create a world-changing technology. Your company becomes a symbol of hope.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 20), climateStability: m.climateStability + 15 }), nextChapter: 'end' },
          { text: 'Try to acquire her research and develop it in-house.', consequence: 'You maintain control, but the technology gets locked in legal battles for years.', apply: m => ({ ...m, happiness: m.happiness - 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_crush': {
        chapter: 2,
        title: "The Pyrrhic Victory",
        situation: "You've silenced your critics, but the city's health is declining, and an underground sabotage movement is growing.",
        story: "You've silenced your critics, but healthcare costs have skyrocketed. An activist has gone underground, organizing acts of sabotage against your factories. Your head of security suggests a harsh crackdown.",
        choices: [
          { text: 'Authorize the crackdown.', consequence: 'The sabotage stops, but you have blood on your hands. The city becomes a police state.', apply: m => ({ ...m, happiness: m.happiness - 20 }), nextChapter: 'end' },
          { text: 'Secretly meet with the activist leader to compromise.', consequence: 'A sign of weakness, but it might prevent further violence.', apply: m => ({ ...m, pollution: m.pollution - 5, happiness: m.happiness + 5 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 3,
        title: "The Tallest Tower",
        situation: "Your empire is a monument to your ambition, but what is the true cost of the future you have built?",
        story: "Your empire stands as a monument to your ambition. As you look out from your penthouse, you are left with a question that defines your legacy: Is 'progress' truly progress if it leaves a fractured world in its wake?",
        choices: []
      }
    }
  },
  'Mayor': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "Trial by Water",
        situation: "A devastating cyclone has left your city in ruins. You must choose between rapid industrial rebuilding and slower, sustainable green infrastructure.",
        story: "You stand amidst the wreckage of your city after a cyclone. Relief camps are overflowing. You must rebuild, but how? The industrialist pushes for new factories, while environmentalists plead for restoring the coastal mangroves that could have lessened the storm's impact.",
        choices: [
          { text: 'Prioritize industrial rebuilding.', consequence: 'Jobs return quickly, but the city remains vulnerable and polluted.', apply: m => ({ ...m, resources: m.resources + 10, pollution: m.pollution + 10 }), nextChapter: 'chapter2_industrial' },
          { text: 'Invest in green infrastructure.', consequence: 'Slow and expensive, but makes the city resilient for the future.', apply: m => ({ ...m, resources: m.resources - 10, climateStability: m.climateStability + 5 }), nextChapter: 'chapter2_green' },
          { text: 'Attempt a balance of both.', consequence: 'You spread resources thin, pleasing no one and making slow progress.', apply: m => ({ ...m, resources: m.resources - 2, pollution: Math.max(0, m.pollution - 2) }), nextChapter: 'chapter2_balanced' },
        ]
      },
      'chapter2_industrial': {
        chapter: 2,
        title: "The Coming Storm",
        situation: "The economy is booming, but the air is toxic, and an even stronger cyclone is predicted to hit your new industrial zone.",
        story: "The city's economy is roaring, but the air is thick with smog. A scientist warns you that another, even stronger, cyclone is forecast to hit the new industrial zone. Evacuating would be a political disaster.",
        choices: [
          { text: 'Issue a mandatory evacuation order.', consequence: 'You save thousands of lives, but the economic damage is catastrophic. Your political career is likely over.', apply: m => ({ ...m, population: m.population - 20, resources: m.resources - 15 }), nextChapter: 'end' },
          { text: 'Downplay the risk and reinforce structures.', consequence: 'You avoid panic. If the storm misses, you are a hero. If not, the consequences are unthinkable.', apply: m => ({ ...m, happiness: m.happiness + 2 }), nextChapter: 'end_gamble' },
        ]
      },
      'end_gamble': {
        chapter: 3,
        title: "Reckoning",
        situation: "The storm hit. The city is devastated. You are disgraced.",
        story: "The storm hits with unimaginable fury. The new factories are torn to shreds, and the death toll is staggering. You are disgraced. In the aftermath, a surprising figure emerges to help lead the recovery: a citizen activist who had been protesting the factories all along.",
        choices: [
            { text: 'Publicly apologize and support the activist\'s leadership.', consequence: 'A humbling act, but it helps the city heal. You step down, your legacy tarnished, but you have done one last right thing.', apply: m => ({ ...m, happiness: m.happiness + 20, population: m.population - 50 }), nextChapter: 'end' },
            { text: 'Flee the city in shame.', consequence: 'You escape the consequences, but the city descends into chaos.', apply: m => ({ ...m, happiness: m.happiness - 50, population: m.population - 50 }), nextChapter: 'end' },
        ]
      },
      'chapter2_green': {
        chapter: 2,
        title: "The Green Paradox",
        situation: "Your city is a model of sustainability, but high unemployment among the youth has created social unrest.",
        story: "Five years later, your city is a global model for sustainability. However, the 'slow' economy has led to high youth unemployment. A student activist is gaining popularity by arguing your policies have stifled opportunity.",
        choices: [
          { text: 'Launch a "Green Jobs" initiative for startups.', consequence: 'You create new opportunities, proving sustainability and economy can coexist.', apply: m => ({ ...m, resources: m.resources + 5, happiness: m.happiness + 5 }), nextChapter: 'end' },
          { text: 'Ignore the criticism, believing your long-term vision is correct.', consequence: 'You maintain your course, but a generational divide appears in your city.', apply: m => ({ ...m, happiness: m.happiness - 7, population: m.population + 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_balanced': {
        chapter: 2,
        title: "The Global Compact",
        situation: "Your city is one of compromises. Now, you must decide whether to sign a global carbon tax treaty that would hurt your remaining industries.",
        story: "Three years later, your city is a city of compromises. A Global Leader proposes a worldwide carbon tax treaty. Signing it would force your remaining industries to clean up or shut down. Refusing would isolate your city.",
        choices: [
          { text: 'Sign the treaty and embrace a fully green economy.', consequence: 'A bold, risky move with immediate economic backlash but long-term gains.', apply: m => ({ ...m, pollution: Math.max(0, m.pollution - 10), climateStability: m.climateStability + 8 }), nextChapter: 'end' },
          { text: 'Refuse to sign, protecting local industries.', consequence: 'You become a local hero but your city becomes a \'pollution haven\'.', apply: m => ({ ...m, pollution: m.pollution + 12, resources: m.resources + 8 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 3,
        title: "The Art of the Possible",
        situation: "Years of balancing interests have left their mark on you and the city.",
        story: "Years of balancing interests have left their mark. As you look over the skyline—a patchwork of smokestacks and green roofs—you must ask yourself: Is leadership the art of compromise, or is compromise just a slower way to fail?",
        choices: []
      }
    }
  },
  'Scientist': {
    chapters: {
       'chapter1': {
        chapter: 1,
        title: "The Breakthrough",
        situation: "Your lab has developed a revolutionary carbon capture method. A corporation wants to monopolize it, while an environmentalist wants it open-source.",
        story: "Late one night, you see it. A breakthrough. A new, cheaper carbon capture method. The corporation funding you wants to buy the patent and monopolize it. An environmentalist pleads with you to release it open-source for the good of humanity.",
        choices: [
          { text: 'Sell the patent to the corporation.', consequence: 'The tech is rolled out quickly but is expensive. You become wealthy but are called a traitor.', apply: m => ({ ...m, climateStability: m.climateStability + 5, pollution: Math.max(0, m.pollution - 5) }), nextChapter: 'chapter2_sell' },
          { text: 'Release the technology open-source.', consequence: 'It’s available to everyone, but development is slow and you are sued.', apply: m => ({ ...m, climateStability: m.climateStability + 10, happiness: m.happiness + 5 }), nextChapter: 'chapter2_open' },
          { text: 'Keep the research secret to refine it further.', consequence: 'You risk the technology never seeing the light of day.', apply: m => ({ ...m, happiness: m.happiness - 1 }), nextChapter: 'chapter2_secret' },
        ]
      },
      'chapter2_sell': {
        chapter: 2,
        title: "The Gilded Cage",
        situation: "You live in luxury, but your technology deepens global inequality. A former student asks for your secret help to create a low-cost version.",
        story: "Five years later, you live a life of luxury. Your patented devices are on factories worldwide, but the cost deepens global inequality. A brilliant former student asks for your help to create a low-cost, decentralized version.",
        choices: [
          { text: 'Secretly fund and mentor him.', consequence: 'You risk prison and financial ruin, but it’s a chance for redemption.', apply: m => ({ ...m, climateStability: m.climateStability + 8, happiness: m.happiness + 4 }), nextChapter: 'end' },
          { text: 'Ignore him to protect your new life.', consequence: 'You secure your comfort but turn your back on your ideals.', apply: m => ({ ...m, happiness: m.happiness - 5 }), nextChapter: 'end' },
        ]
      },
      'chapter2_open': {
        chapter: 2,
        title: "Pandora's Box",
        situation: "The open-source community is chaotic. Your tech is being adapted in brilliant and dangerous ways, and you're losing control.",
        story: "The open-source community is vibrant but chaotic. Your tech is being adapted in ways you never imagined, some brilliant, some dangerous. A farmer's adaptation is destabilizing a local climate. You are losing control of your creation.",
        choices: [
          { text: 'Try to establish a governing body for the technology.', consequence: 'You become more politician than scientist, and the purity of open-source is compromised.', apply: m => ({ ...m, happiness: m.happiness - 3 }), nextChapter: 'end' },
          { text: 'Let it evolve, believing in the wisdom of the crowd.', consequence: 'You stick to your ideals. Some amazing innovations emerge, but some disasters occur too.', apply: m => ({ ...m, climateStability: m.climateStability + 12, biodiversity: m.biodiversity - 5 }), nextChapter: 'end' },
        ]
      },
      'chapter2_secret': {
        chapter: 2,
        title: "The Eleventh Hour",
        situation: "Your tech is now twice as good, but your lab is being shut down. You have one night to get your research out before it's lost forever.",
        story: "After another year of secret work, your tech is twice as efficient. But your lab is being shut down due to 'budget cuts' orchestrated by the corporation. You have one night to get your research out.",
        choices: [
          { text: 'Leak all the data online, anonymously.', consequence: 'The technology is free for all, but untested at this new level. You become a ghost.', apply: m => ({ ...m, climateStability: m.climateStability + 20, happiness: m.happiness + 10 }), nextChapter: 'end' },
          { text: 'Destroy the research to prevent it from being stolen.', consequence: 'You protect your work from misuse, but humanity loses a vital tool.', apply: m => ({ ...m, happiness: m.happiness - 15 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 3,
        title: "The Creator's Dilemma",
        situation: "Your discovery has changed the world, for better or worse.",
        story: "Your discovery has changed the world. Now, you must reflect: Does a brilliant idea belong to its creator, or to the world it has the power to save?",
        choices: []
      }
    }
  },
  'Environmentalist': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "The Last Stand",
        situation: "You are the only thing standing between a pristine rainforest, home to uncontacted tribes, and the bulldozers of industry.",
        story: "You stand at the edge of a vast, untouched rainforest. The bulldozers are coming. A government, influenced by an industrialist, has granted logging rights. Your NGO is the only thing in the way. Your team is exhausted, your funding low.",
        choices: [
          { text: 'Launch a high-profile global protest campaign.', consequence: 'Gets massive media attention but makes the government less likely to negotiate.', apply: m => ({ ...m, biodiversity: m.biodiversity + 3, happiness: m.happiness + 5 }), nextChapter: 'chapter2_protest' },
          { text: 'Use limited funds for direct action: blockading roads.', consequence: 'A direct, physical intervention, but your activists risk arrest and violence.', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, resources: m.resources - 2 }), nextChapter: 'chapter2_action' },
          { text: 'Engage in quiet negotiations with the corporation.', consequence: 'You might save a portion of the forest by compromising, but your base will accuse you of selling out.', apply: m => ({ ...m, biodiversity: m.biodiversity + 2, happiness: m.happiness - 1 }), nextChapter: 'chapter2_negotiate' },
        ]
      },
      'chapter2_protest': {
        chapter: 2,
        title: "The World is Watching",
        situation: "Your protest is a global success. The government is furious and threatens to expel your NGO, leaving the forest unprotected.",
        story: "The campaign is a massive success, trending worldwide. A Global Leader condemns the logging. The government is furious and threatens to expel your NGO from the country.",
        choices: [
          { text: 'Demand a full reversal of logging rights.', consequence: 'A high-stakes gamble. You could win big, or be kicked out, leaving the forest with no protection.', apply: m => ({ ...m, biodiversity: m.biodiversity + 10, happiness: m.happiness + 5 }), nextChapter: 'end' },
          { text: 'Use the moment to negotiate from a position of strength.', consequence: 'You might secure a better deal, but some supporters will see any compromise as betrayal.', apply: m => ({ ...m, biodiversity: m.biodiversity + 7, happiness: m.happiness + 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_action': {
        chapter: 2,
        title: "The Thin Green Line",
        situation: "The blockade is holding, but tensions are dangerously high. The logging company has hired aggressive private security.",
        story: "The blockade is holding, but tensions are high. A young student activist has joined you. The logging company has hired private security who are becoming increasingly aggressive. There's a real risk of bloodshed.",
        choices: [
          { text: 'Pull back to de-escalate.', consequence: 'You avoid violence, but the logging resumes the moment you leave.', apply: m => ({ ...m, biodiversity: m.biodiversity - 10, happiness: m.happiness - 5 }), nextChapter: 'end' },
          { text: 'Hold your ground, hoping media attention prevents violence.', consequence: 'You put your activists in grave danger. If it works, you are heroes. If not, the tragedy could shatter your movement.', apply: m => ({ ...m, biodiversity: m.biodiversity + 8, happiness: m.happiness - 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_negotiate': {
        chapter: 2,
        title: "The Devil's Bargain",
        situation: "Negotiations yield a surprise: you can save 50% of the forest, but you must publicly endorse the company as 'reformed'.",
        story: "Secret negotiations yield a surprising result. The industrialist agrees to preserve 50% of the forest and co-fund a bio-research lab. But the deal requires your public endorsement of his company as 'reformed'. The rest of the forest will still be logged.",
        choices: [
          { text: 'Accept the deal and endorse the company.', consequence: 'You save half the forest, a tangible victory, but are tied to a greenwashing campaign.', apply: m => ({ ...m, biodiversity: m.biodiversity + 5, pollution: m.pollution + 5 }), nextChapter: 'end' },
          { text: 'Reject the deal, unwilling to compromise principles.', consequence: 'You maintain moral purity, but the entire forest is logged. You are left with nothing but integrity.', apply: m => ({ ...m, biodiversity: m.biodiversity - 10, happiness: m.happiness - 4 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 3,
        title: "The Color of Compromise",
        situation: "The forest is saved—or half of it is. Your hands are not entirely clean.",
        story: "The forest is saved—or half of it is. Your hands are not entirely clean; they are stained with compromise or shadowed by risks taken. This leaves you with a heavy question: To save a world in crisis, is it more important to have pure hands, or a result you can live with?",
        choices: []
      }
    }
  },
  'National / Global Leader': {
    chapters: {
      'chapter1': {
        chapter: 1,
        title: "The Heat of the Moment",
        situation: "A historic heatwave has killed thousands, sparking riots. Neighboring nations are closing their borders. The world is watching.",
        story: "You stand before your nation as a crisis manager. A deadly heatwave has killed thousands. Citizens are protesting, their grief turning to fury. Neighboring nations are closing borders, fearing climate refugees. Your legacy will be defined now.",
        choices: [
          { text: 'Declare a climate emergency and push for global treaties.', consequence: 'You take a moral lead but risk economic slowdown and political backlash.', apply: m => ({...m, climateStability: m.climateStability + 15, pollution: Math.max(0, m.pollution - 10) }), nextChapter: 'chapter2_treaty' },
          { text: 'Focus on national adaptation: build sea walls, close borders.', consequence: 'A popular move domestically, but you are condemned internationally.', apply: m => ({...m, resources: m.resources + 5, climateStability: m.climateStability - 5 }), nextChapter: 'chapter2_fortress' },
          { text: 'Use the crisis to militarize and secure resources abroad.', consequence: 'Your nation prospers in the short-term, but you risk sparking resource wars.', apply: m => ({...m, resources: m.resources + 10, happiness: m.happiness - 15 }), nextChapter: 'chapter2_militarize' },
        ]
      },
      'chapter2_treaty': {
        chapter: 2,
        title: "The Green New Burden",
        situation: "You are a climate hero, but your economy is struggling. Powerful industries are funding your political opponents.",
        story: "Your commitment to global treaties has made you a climate hero, but your economy is struggling. An industrialist, hit hard by carbon taxes, is funding your opponents and stoking public anger about job losses.",
        choices: [
          { text: 'Stay the course, believing the green transition will create new jobs.', consequence: 'A test of political will. If you succeed, you lead your nation to sustainable prosperity. If you fail, you are a cautionary tale.', apply: m => ({ ...m, climateStability: m.climateStability + 5, resources: m.resources - 3 }), nextChapter: 'end' },
          { text: 'Offer subsidies to industries that "try" to go green.', consequence: 'A compromise that quiets opposition but creates loopholes for greenwashing.', apply: m => ({ ...m, resources: m.resources + 2, happiness: m.happiness + 2 }), nextChapter: 'end' },
        ]
      },
      'chapter2_fortress': {
        chapter: 2,
        title: "The Golden Door",
        situation: "Your 'Fortress Nation' is stable while the world outside is chaotic. A scientist seeks asylum, offering revolutionary technology.",
        story: "Your 'Fortress Nation' policy has worked. Your nation is stable, while the world outside descends into chaos. A brilliant scientist seeks asylum, offering a revolutionary carbon capture technology. Granting her asylum would violate your own strict border policies.",
        choices: [
          { text: 'Grant her asylum and classify her tech as a national asset.', consequence: 'You gain a massive technological advantage but set a dangerous precedent of hoarding life-saving tech.', apply: m => ({ ...m, climateStability: m.climateStability + 10 }), nextChapter: 'end' },
          { text: 'Deny her asylum to maintain your border policy.', consequence: 'You uphold your law but lose a technology that could guarantee your nation’s survival.', apply: m => ({ ...m, happiness: m.happiness - 5 }), nextChapter: 'end' },
        ]
      },
      'chapter2_militarize': {
        chapter: 2,
        title: "The Brink of War",
        situation: "Your resource grabs have united the world against you. Crippling sanctions are imposed, and the world is on the brink of war.",
        story: "Your resource grabs have united the world against you. A coalition of nations has imposed crippling sanctions. Your people are isolated and paranoid. The world is on the brink of a major war.",
        choices: [
          { text: 'De-escalate, offering to share resources for lifting sanctions.', consequence: 'A humbling climb-down, but it could avert a global war.', apply: m => ({ ...m, happiness: m.happiness + 10, climateStability: m.climateStability + 5 }), nextChapter: 'end' },
          { text: 'Launch a pre-emptive strike to break the coalition.', consequence: 'You plunge the world into a devastating war from which the planet may never recover.', apply: m => ({ ...m, resources: m.resources - 20, pollution: m.pollution + 40, biodiversity: m.biodiversity - 30 }), nextChapter: 'end' },
        ]
      },
      'end': {
        chapter: 3,
        title: "A World Remade",
        situation: "You have wielded immense power, and the world is a reflection of your choices.",
        story: "You have wielded immense power, and the world is now a reflection of your choices. The history books will remember your name, but what will they write? Does a leader’s primary duty lie with their own people, or with humanity as a whole?",
        choices: []
      }
    }
  }
};


export const METRIC_DETAILS: Record<keyof Omit<CityMetrics, 'population'>, { Icon: LucideIcon; label: string; range: [number, number]; higherIsBetter: boolean }> = {
  pollution: { Icon: CloudFog, label: 'Pollution', range: [0, 100], higherIsBetter: false },
  resources: { Icon: Package, label: 'Resources', range: [0, 100], higherIsBetter: true },
  happiness: { Icon: Smile, label: 'Happiness', range: [0, 100], higherIsBetter: true },
  biodiversity: { Icon: Leaf, label: 'Biodiversity', range: [0, 100], higherIsBetter: true },
  waterSupply: { Icon: Droplets, label: 'Water Supply', range: [0, 100], higherIsBetter: true },
  climateStability: { Icon: Thermometer, label: 'Climate Stability', range: [0, 100], higherIsBetter: true },
  healthcareCost: { Icon: HeartPulse, label: 'Healthcare Cost', range: [0, 100], higherIsBetter: false },
};
