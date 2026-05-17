export interface Teacher {
  id: string;
  name: string;
  gender: '男' | '女';
  school: string;
  subject: string;
  avgScore: number;
  avatar?: string;
}

export interface EvaluationRule {
  id: string;
  name: string;
  description: string;
  uploadDate: string;
  fileType: string;
}

export interface EvaluationMetric {
  id: string;
  name: string;
  score: number;
  maxScore: number;
  comment: string;
}

export interface EvaluationResult {
  id: string;
  teacherId: string;
  ruleId: string;
  date: string;
  totalScore: number;
  metrics: EvaluationMetric[];
  report: string;
}
