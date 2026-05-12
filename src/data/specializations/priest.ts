import type { Specialization } from '../professions';

export const priestSpecializations: Specialization[] = [
  {
    id: 'discipline',
    name: '戒律',
    icon: '🛡️',
    image: 'classes-priest-discipline.jpg',
    role: 'healer',
    stats: { crit: 24, haste: 28, versatility: 24, mastery: 24 },
    talents: [
      { id: 'pri1', name: '真言术盾', icon: '🛡️', description: '保护盾' },
      { id: 'pri2', name: '苦修', icon: '💚', description: '持续治疗' },
      { id: 'pri3', name: '神圣庇护', icon: '🌟', description: '群体护盾' },
    ],
    bisEquipment: [],
  },
  {
    id: 'holy',
    name: '神圣',
    icon: '✨',
    image: 'classes-priest-holy.jpg',
    role: 'healer',
    stats: { crit: 26, haste: 30, versatility: 22, mastery: 22 },
    talents: [
      { id: 'pri4', name: '治疗祷言', icon: '📖', description: '群体治疗' },
      { id: 'pri5', name: '复活术', icon: '💀', description: '复活队友' },
      { id: 'pri6', name: '神圣新星', icon: '💫', description: '治疗并伤害' },
    ],
    bisEquipment: [],
  },
  {
    id: 'shadow',
    name: '暗影',
    icon: '🌑',
    image: 'classes-priest-shadow.jpg',
    role: 'ranged',
    stats: { crit: 30, haste: 25, versatility: 23, mastery: 22 },
    talents: [
      { id: 'pri7', name: '心灵震爆', icon: '💥', description: '心灵攻击' },
      { id: 'pri8', name: '暗影形态', icon: '🌑', description: '变成暗影' },
      { id: 'pri9', name: '虚空爆发', icon: '🌀', description: '虚空能量' },
    ],
    bisEquipment: [],
  },
];
