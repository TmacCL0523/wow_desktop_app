import type { Specialization } from '../professions';

export const deathknightSpecializations: Specialization[] = [
  {
    id: 'blood',
    name: '鲜血',
    icon: '🩸',
    image: 'classes-death-knight-blood.jpg',
    role: 'tank',
    stats: { crit: 15, haste: 20, versatility: 35, mastery: 30 },
    talents: [
      { id: 'dkb1', name: '灵界打击', icon: '⚔️', description: '吸取敌人生命并治疗自己' },
      { id: 'dkb2', name: '符文打击', icon: '🗡️', description: '消耗符文能量造成伤害' },
      { id: 'dkb3', name: '骨盾', icon: '🛡️', description: '获得吸收伤害的护盾' },
    ],
    bisEquipment: [],
  },
  {
    id: 'frost',
    name: '冰霜',
    icon: '❄️',
    image: 'classes-death-knight-frost.jpg',
    role: 'melee',
    stats: { crit: 30, haste: 28, versatility: 20, mastery: 22 },
    talents: [
      { id: 'dkf1', name: '湮灭', icon: '💥', description: '造成冰霜伤害' },
      { id: 'dkf2', name: '冰链术', icon: '🔗', description: '冻结敌人并减速' },
      { id: 'dkf3', name: '冰霜打击', icon: '❄️', description: '快速攻击造成冰霜伤害' },
    ],
    bisEquipment: [],
  },
  {
    id: 'unholy',
    name: '邪恶',
    icon: '☠️',
    image: 'classes-death-knight-unholy.jpg',
    role: 'melee',
    stats: { crit: 28, haste: 25, versatility: 23, mastery: 24 },
    talents: [
      { id: 'dku1', name: '天灾打击', icon: '💀', description: '召唤天灾力量攻击敌人' },
      { id: 'dku2', name: '召唤石像鬼', icon: '🗿', description: '召唤石像鬼协助战斗' },
      { id: 'dku3', name: '脓疮打击', icon: '🩸', description: '造成疾病伤害' },
    ],
    bisEquipment: [],
  },
];
