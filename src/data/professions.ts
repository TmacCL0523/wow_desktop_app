export interface Specialization {
  id: string;
  name: string;
  icon: string;
  image: string;
  role: 'tank' | 'healer' | 'melee' | 'ranged';
  stats: {
    crit: number;
    haste: number;
    versatility: number;
    mastery: number;
  };
  talents: {
    id: string;
    name: string;
    icon: string;
    description: string;
  }[];
  bisEquipment: {
    id: string;
    name: string;
    slot: string;
    itemLevel: number;
    icon: string;
    quality: 'common' | 'rare' | 'epic' | 'legendary';
  }[];
}

export interface Profession {
  id: string;
  name: string;
  icon: string;
  color: string;
  image: string;
  image2: string;
  specializations: Specialization[];
}

import {
  deathknightSpecializations,
  demonhunterSpecializations,
  druidSpecializations,
  evokerSpecializations,
  hunterSpecializations,
  mageSpecializations,
  monkSpecializations,
  paladinSpecializations,
  priestSpecializations,
  rogueSpecializations,
  shamanSpecializations,
  warlockSpecializations,
  warriorSpecializations,
} from './specializations';

export const professions: Profession[] = [
  {
    id: 'deathknight',
    name: '死亡骑士',
    icon: '💀',
    color: '#C41E3A',
    image: 'class_deathknight',
    image2: 'icon-deathknight',
    specializations: deathknightSpecializations,
  },
  {
    id: 'demonhunter',
    name: '恶魔猎手',
    icon: '😈',
    color: '#A330C9',
    image: 'class_demonhunter',
    image2: 'icon-demonhunter',
    specializations: demonhunterSpecializations,
  },
  {
    id: 'druid',
    name: '德鲁伊',
    icon: '🌿',
    color: '#FF7D0A',
    image: 'class_druid',
    image2: 'icon-druid',
    specializations: druidSpecializations,
  },
  {
    id: 'evoker',
    name: '唤魔师',
    icon: '🐉',
    color: '#33937F',
    image: 'class_evoker',
    image2: 'icon-evoker',
    specializations: evokerSpecializations,
  },
  {
    id: 'hunter',
    name: '猎人',
    icon: '🏹',
    color: '#ABD473',
    image: 'class_hunter',
    image2: 'icon-hunter',
    specializations: hunterSpecializations,
  },
  {
    id: 'mage',
    name: '法师',
    icon: '🧙',
    color: '#69CCF0',
    image: 'class_mage',
    image2: 'icon-mage',
    specializations: mageSpecializations,
  },
  {
    id: 'monk',
    name: '武僧',
    icon: '🥋',
    color: '#00FF96',
    image: 'class_monk',
    image2: 'icon-monk',
    specializations: monkSpecializations,
  },
  {
    id: 'paladin',
    name: '圣骑士',
    icon: '⚜️',
    color: '#F58CBA',
    image: 'class_paladin',
    image2: 'icon-paladin',
    specializations: paladinSpecializations,
  },
  {
    id: 'priest',
    name: '牧师',
    icon: '📿',
    color: '#FFFFFF',
    image: 'class_priest',
    image2: 'icon-priest',
    specializations: priestSpecializations,
  },
  {
    id: 'rogue',
    name: '潜行者',
    icon: '🗡️',
    color: '#FFF569',
    image: 'class_rogue',
    image2: 'icon-rogue',
    specializations: rogueSpecializations,
  },
  {
    id: 'shaman',
    name: '萨满祭司',
    icon: '🌊',
    color: '#0070DE',
    image: 'class_shaman',
    image2: 'icon-shaman',
    specializations: shamanSpecializations,
  },
  {
    id: 'warlock',
    name: '术士',
    icon: '👿',
    color: '#9482C9',
    image: 'class_warlock',
    image2: 'icon-warlock',
    specializations: warlockSpecializations,
  },
  {
    id: 'warrior',
    name: '战士',
    icon: '⚔️',
    color: '#C79C6E',
    image: 'class_warrior',
    image2: 'icon-warrior',
    specializations: warriorSpecializations,
  },
];
