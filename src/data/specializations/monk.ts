import type { Specialization } from '../professions';

export const monkSpecializations: Specialization[] = [
  {
    id: 'brewmaster',
    name: '酒仙',
    icon: '🍺',
    image: 'classes-monk-brewmaster.jpg',
    role: 'tank',
    stats: { crit: 18, haste: 24, versatility: 30, mastery: 28 },
    talents: [
      { id: 'monk1', name: '醉酿投', icon: '🍶', description: '投掷酒桶' },
      { id: 'monk2', name: '活血酒', icon: '🩸', description: '恢复生命' },
      { id: 'monk3', name: '铁骨酒', icon: '💪', description: '增加护甲' },
    ],
    bisEquipment: [],
  },
  {
    id: 'mistweaver',
    name: '织雾',
    icon: '💧',
    image: 'classes-monk-mistweaver.jpg',
    role: 'healer',
    stats: { crit: 24, haste: 26, versatility: 26, mastery: 24 },
    talents: [
      { id: 'monk4', name: '治疗之雾', icon: '🌫️', description: '持续治疗' },
      { id: 'monk5', name: '复苏之雾', icon: '💫', description: '快速治疗' },
      { id: 'monk6', name: '氤氲之雾', icon: '🌊', description: '群体治疗' },
    ],
    bisEquipment: [],
  },
  {
    id: 'windwalker',
    name: '踏风',
    icon: '💨',
    image: 'classes-monk-windwalker.jpg',
    role: 'melee',
    stats: { crit: 28, haste: 28, versatility: 22, mastery: 22 },
    talents: [
      { id: 'monk7', name: '猛虎掌', icon: '🐅', description: '快速攻击' },
      { id: 'monk8', name: '幻灭踢', icon: '💥', description: '强力踢击' },
      { id: 'monk9', name: '旭日东升踢', icon: '☀️', description: '终极技能' },
    ],
    bisEquipment: [],
  },
];
