import type { Specialization } from '../professions';

export const rogueSpecializations: Specialization[] = [
  {
    id: 'assassination',
    name: '刺杀',
    icon: '💀',
    image: 'classes-rogue-assassination.jpg',
    role: 'melee',
    stats: { crit: 35, haste: 25, versatility: 20, mastery: 20 },
    talents: [
      { id: 'rog1', name: '背刺', icon: '🔪', description: '从背后攻击' },
      { id: 'rog2', name: '致命毒药', icon: '☠️', description: '涂抹毒药' },
      { id: 'rog3', name: '冷血', icon: '❄️', description: '增加暴击' },
    ],
    bisEquipment: [],
  },
  {
    id: 'outlaw',
    name: '狂徒',
    icon: '⚔️',
    image: 'classes-rogue-outlaw.jpg',
    role: 'melee',
    stats: { crit: 30, haste: 28, versatility: 22, mastery: 20 },
    talents: [
      { id: 'rog4', name: '斩击', icon: '⚔️', description: '快速攻击' },
      { id: 'rog5', name: '即兴表演', icon: '🤹', description: '随机技能' },
      { id: 'rog6', name: '神枪手', icon: '🔫', description: '火枪射击' },
    ],
    bisEquipment: [],
  },
  {
    id: 'subtlety',
    name: '敏锐',
    icon: '🌑',
    image: 'classes-rogue-subtlety.jpg',
    role: 'melee',
    stats: { crit: 28, haste: 22, versatility: 25, mastery: 25 },
    talents: [
      { id: 'rog7', name: '暗影步', icon: '🌑', description: '瞬间移动' },
      { id: 'rog8', name: '致命暗影', icon: '🌑', description: '暗影攻击' },
      { id: 'rog9', name: '消失', icon: '💨', description: '隐形' },
    ],
    bisEquipment: [],
  },
];
