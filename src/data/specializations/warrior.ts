import type { Specialization } from '../professions';

export const warriorSpecializations: Specialization[] = [
  {
    id: 'arms',
    name: '武器',
    icon: '🗡️',
    image: 'classes-warrior-arms.jpg',
    role: 'melee',
    stats: { crit: 28, haste: 22, versatility: 18, mastery: 32 },
    talents: [
      { id: 'war1', name: '致死打击', icon: '💥', description: '造成大量伤害' },
      { id: 'war2', name: '巨人打击', icon: '👊', description: '无视护甲' },
      { id: 'war3', name: '横扫攻击', icon: '🌀', description: '攻击多个目标' },
    ],
    bisEquipment: [],
  },
  {
    id: 'fury',
    name: '狂怒',
    icon: '🔥',
    image: 'classes-warrior-fury.jpg',
    role: 'melee',
    stats: { crit: 35, haste: 28, versatility: 15, mastery: 22 },
    talents: [
      { id: 'war4', name: '嗜血', icon: '🩸', description: '吸取敌人血液' },
      { id: 'war5', name: '旋风斩', icon: '🌀', description: '旋转攻击' },
      { id: 'war6', name: '鲁莽', icon: '😤', description: '进入狂暴状态' },
    ],
    bisEquipment: [],
  },
  {
    id: 'protection',
    name: '防护',
    icon: '🛡️',
    image: 'classes-warrior-protection.jpg',
    role: 'tank',
    stats: { crit: 15, haste: 20, versatility: 35, mastery: 30 },
    talents: [
      { id: 'war7', name: '盾牌格挡', icon: '🛡️', description: '大幅降低伤害' },
      { id: 'war8', name: '嘲讽', icon: '😠', description: '吸引敌人仇恨' },
      { id: 'war9', name: '破釜沉舟', icon: '❤️', description: '恢复生命值' },
    ],
    bisEquipment: [],
  },
];
