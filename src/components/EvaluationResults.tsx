import React, { useState } from 'react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer 
} from 'recharts';
import ReactMarkdown from 'react-markdown';
import { Save, Download, Share2, Edit3, CheckCircle2 } from 'lucide-react';
import { MOCK_EVALUATION, MOCK_TEACHERS } from '../mockData';
import { cn } from '../lib/utils';

interface EvaluationResultsProps {
  onBack?: () => void;
}

export const EvaluationResults: React.FC<EvaluationResultsProps> = ({ onBack }) => {
  const [metrics, setMetrics] = useState(MOCK_EVALUATION.metrics);
  const [isSaving, setIsSaving] = useState(false);

  const teacher = MOCK_TEACHERS.find(t => t.id === MOCK_EVALUATION.teacherId);

  const chartData = metrics.map(m => ({
    subject: m.name,
    A: m.score,
    full: m.maxScore
  }));

  const handleScoreChange = (id: string, newScore: number) => {
    setMetrics(prev => prev.map(m => 
      m.id === id ? { ...m, score: Math.min(newScore, m.maxScore) } : m
    ));
  };

  const totalScore = metrics.reduce((acc, curr) => acc + curr.score, 0);

  return (
    <div className="space-y-8 pb-12">
      {/* Teacher Info Card */}
      {teacher && (
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm flex flex-col md:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl font-black text-[#1E40AF]">
            {teacher.name[0]}
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
              <h2 className="text-2xl font-bold text-gray-900">{teacher.name} 老师</h2>
              <span className="px-3 py-1 bg-blue-50 text-[#1E40AF] text-xs font-bold rounded-full uppercase tracking-wider">
                {teacher.subject}
              </span>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-sm text-gray-500">
              <div className="flex items-center gap-1.5 font-medium">
                <span className="text-gray-400">所属学校:</span> {teacher.school}
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <span className="text-gray-400">性别:</span> {teacher.gender}
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <span className="text-gray-400">平均得分:</span> <span className="text-emerald-600 font-bold">{teacher.avgScore}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-bold rounded-2xl hover:bg-gray-200 transition-all">
              <Download className="w-5 h-5" />
              下载报告
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left: Scoring Cards */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm sticky top-24">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900">实时评分卡</h3>
              <p className="text-sm text-gray-500">您可以根据实际情况手动微调 AI 评分</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-black text-[#1E40AF]">{totalScore}</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">总分 / 100</div>
            </div>
          </div>

          <div className="space-y-6">
            {metrics.map((metric) => (
              <div key={metric.id} className="space-y-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-700">{metric.name}</span>
                  <div className="flex items-center gap-2">
                    <input 
                      type="number" 
                      value={metric.score}
                      onChange={(e) => handleScoreChange(metric.id, parseInt(e.target.value) || 0)}
                      className="w-16 px-2 py-1 bg-white border border-gray-200 rounded-lg text-center font-bold text-[#1E40AF] focus:ring-2 focus:ring-[#1E40AF] outline-none"
                    />
                    <span className="text-gray-400 font-medium">/ {metric.maxScore}</span>
                  </div>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max={metric.maxScore} 
                  value={metric.score}
                  onChange={(e) => handleScoreChange(metric.id, parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#1E40AF]"
                />
                <textarea 
                  value={metric.comment}
                  className="w-full p-3 text-sm bg-white border border-gray-100 rounded-xl text-gray-600 resize-none focus:ring-1 focus:ring-[#1E40AF] outline-none"
                  rows={2}
                  placeholder="添加评语..."
                />
              </div>
            ))}
          </div>

          <button 
            onClick={() => {
              setIsSaving(true);
              setTimeout(() => setIsSaving(false), 1500);
            }}
            className="w-full mt-8 bg-[#1E40AF] text-white font-bold py-4 rounded-2xl hover:bg-[#1e3a8a] transition-all flex items-center justify-center gap-2"
          >
            {isSaving ? <CheckCircle2 className="w-5 h-5" /> : <Save className="w-5 h-5" />}
            {isSaving ? "已保存" : "保存修改"}
          </button>
        </div>
      </div>

      {/* Right: Visuals & Report */}
      <div className="lg:col-span-7 space-y-8">
        {/* Radar Chart */}
        <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">教学能力雷达图</h3>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><Download className="w-5 h-5 text-gray-500" /></button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors"><Share2 className="w-5 h-5 text-gray-500" /></button>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748B', fontSize: 12, fontWeight: 600 }} />
                <Radar
                  name="评分"
                  dataKey="A"
                  stroke="#1E40AF"
                  fill="#1E40AF"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Markdown Report */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-gray-50 px-8 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-[#1E40AF]" />
              <h3 className="font-bold text-gray-900">智能评审报告预览</h3>
            </div>
          </div>
          <div className="p-8 prose prose-blue max-w-none">
            <div className="markdown-body">
              <ReactMarkdown>{MOCK_EVALUATION.report}</ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};
