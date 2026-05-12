import type { Specialization } from '../professions';

export const paladinSpecializations: Specialization[] = [
  {
    id: 'holy',
    name: '神圣',
    icon: '✨',
    image: 'classes-paladin-holy.jpg',
    role: 'healer',
    stats: { crit: 25, haste: 30, versatility: 22, mastery: 23 },
    talents: [
      { id: 'pal1', name: '圣光闪现', icon: '💡', description: '快速治疗' },
      { id: 'pal2', name: '神圣之光', icon: '🌟', description: '强力治疗' },
      { id: 'pal3', name: '神圣护盾', icon: '🛡️', description: '保护队友' },
    ],
    bisEquipment: [],
  },
  {
    id: 'protection',
    name: '防护',
    icon: '🛡️',
    image: 'classes-paladin-protection.jpg',
    role: 'tank',
    stats: { crit: 18, haste: 22, versatility: 30, mastery: 30 },
    talents: [
      { id: 'pal4', name: '正义之盾', icon: '🛡️', description: '格挡攻击' },
      { id: 'pal5', name: '复仇者之盾', icon: '🛡️', description: '投掷盾牌' },
      { id: 'pal6', name: '神圣复仇者', icon: '⚡', description: '增强技能' },
    ],
    bisEquipment: [],
  },
  {
    id: 'retribution',
    name: '惩戒',
    icon: '⚔️',
    image: 'classes-paladin-retribution.jpg',
    role: 'melee',
    stats: { crit: 30, haste: 25, versatility: 20, mastery: 25 },
    talents: [
      { id: 'pal7', name: '十字军打击', icon: '⚔️', description: '快速攻击' },
      { id: 'pal8', name: '神圣风暴', icon: '🌀', description: 'AOE攻击' },
      { id: 'pal9', name: '灰烬觉醒', icon: '🔥', description: '终极技能' },
    ],
    bisEquipment: [],
  },
];
