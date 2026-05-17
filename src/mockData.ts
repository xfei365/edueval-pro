import { Teacher, EvaluationResult, EvaluationRule } from './types';

export const MOCK_TEACHERS: Teacher[] = [
  { id: '1', name: '张伟', gender: '男', school: '第一中学', subject: '数学', avgScore: 92.5 },
  { id: '2', name: '李芳', gender: '女', school: '实验小学', subject: '语文', avgScore: 88.0 },
  { id: '3', name: '王强', gender: '男', school: '第三中学', subject: '物理', avgScore: 95.2 },
  { id: '4', name: '赵敏', gender: '女', school: '外语学校', subject: '英语', avgScore: 91.8 },
  { id: '5', name: '刘洋', gender: '男', school: '第二中学', subject: '化学', avgScore: 89.5 },
];

export const MOCK_RULES: EvaluationRule[] = [
  { id: 'r1', name: '中小学通用教学评审标准 v2.0', description: '适用于大多数基础教育课程', uploadDate: '2024-01-15', fileType: 'PDF' },
  { id: 'r2', name: '高中理科实验课专项评审细则', description: '侧重于实验操作与安全规范', uploadDate: '2024-02-10', fileType: 'DOCX' },
  { id: 'r3', name: '艺术类课程互动性评价指标', description: '关注课堂氛围与创意表达', uploadDate: '2024-02-28', fileType: 'PPTX' },
];

export const MOCK_EVALUATION: EvaluationResult = {
  id: 'eval_101',
  teacherId: '1',
  ruleId: 'r1',
  date: '2024-03-06',
  totalScore: 92,
  metrics: [
    { id: 'm1', name: '教学内容', score: 28, maxScore: 30, comment: '内容详实，逻辑清晰。' },
    { id: 'm2', name: '教学方法', score: 23, maxScore: 25, comment: '互动性强，善于引导学生思考。' },
    { id: 'm3', name: '教学态度', score: 19, maxScore: 20, comment: '充满热情，极具感染力。' },
    { id: 'm4', name: '课堂管理', score: 12, maxScore: 15, comment: '秩序良好，但对个别走神同学关注不足。' },
    { id: 'm5', name: '教学效果', score: 10, maxScore: 10, comment: '目标达成度高。' },
  ],
  report: `
# 教学评审报告 - 张伟老师

## 总体评价
本次公开课表现优异，充分展示了张老师深厚的数学功底和卓越的课堂掌控力。

## 核心优势
1. **逻辑严密**：知识点衔接自然，推导过程清晰易懂。
2. **互动频繁**：采用了启发式教学，学生参与度极高。

## 改进建议
- 在课堂后半段可以增加一些更具挑战性的拓展题目。
- 建议加强对后排学生的眼神交流。

---
*评审员：AI 智能评审专家*
  `
};

export const MOCK_HISTORY: EvaluationResult[] = [
  MOCK_EVALUATION,
  {
    ...MOCK_EVALUATION,
    id: 'eval_102',
    teacherId: '2',
    ruleId: 'r1',
    date: '2024-03-05',
    totalScore: 88,
  },
  {
    ...MOCK_EVALUATION,
    id: 'eval_103',
    teacherId: '3',
    ruleId: 'r2',
    date: '2024-03-04',
    totalScore: 95,
  },
  {
    ...MOCK_EVALUATION,
    id: 'eval_104',
    teacherId: '4',
    ruleId: 'r3',
    date: '2024-03-01',
    totalScore: 91,
  },
];
