import type { Specialization } from '../professions';

export const warlockSpecializations: Specialization[] = [
  {
    id: 'affliction',
    name: '痛苦',
    icon: '🩸',
    image: 'classes-warlock-affliction.jpg',
    role: 'ranged',
    stats: { crit: 26, haste: 26, versatility: 24, mastery: 24 },
    talents: [
      { id: 'war1', name: '腐蚀术', icon: '☠️', description: '持续腐蚀' },
      { id: 'war2', name: '痛苦无常', icon: '💀', description: '痛苦诅咒' },
      { id: 'war3', name: '吸取灵魂', icon: '👻', description: '吸取生命' },
    ],
    bisEquipment: [],
  },
  {
    id: 'demonology',
    name: '恶魔学识',
    icon: '👹',
    image: 'classes-warlock-demonology.jpg',
    role: 'ranged',
    stats: { crit: 24, haste: 28, versatility: 24, mastery: 24 },
    talents: [
      { id: 'war4', name: '召唤恶魔', icon: '👿', description: '召唤恶魔' },
      { id: 'war5', name: '恶魔变形', icon: '😈', description: '变成恶魔' },
      { id: 'war6', name: '地狱火', icon: '🔥', description: '召唤地狱火' },
    ],
    bisEquipment: [],
  },
  {
    id: 'destruction',
    name: '毁灭',
    icon: '🔥',
    image: 'classes-warlock-destruction.jpg',
    role: 'ranged',
    stats: { crit: 32, haste: 26, versatility: 20, mastery: 22 },
    talents: [
      { id: 'war7', name: '暗影箭', icon: '🌑', description: '暗影攻击' },
      { id: 'war8', name: '燃烧', icon: '🔥', description: '燃烧敌人' },
      { id: 'war9', name: '混乱箭', icon: '💥', description: '混乱伤害' },
    ],
    bisEquipment: [],
  },
];
