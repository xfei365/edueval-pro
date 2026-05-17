import React, { useState } from 'react';
import { Search, Calendar, FileText, ChevronRight, Download, Filter } from 'lucide-react';
import { MOCK_HISTORY, MOCK_TEACHERS, MOCK_RULES } from '../mockData';
import { cn } from '../lib/utils';

interface EvaluationHistoryProps {
  onSelect: (id: string) => void;
}

export const EvaluationHistory: React.FC<EvaluationHistoryProps> = ({ onSelect }) => {
  const [teacherFilter, setTeacherFilter] = useState('');
  const [ruleFilter, setRuleFilter] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  const getTeacherName = (id: string) => MOCK_TEACHERS.find(t => t.id === id)?.name || '未知教师';
  const getRuleName = (id: string) => MOCK_RULES.find(r => r.id === id)?.name || '未知规则';

  const filteredHistory = MOCK_HISTORY.filter(item => {
    const matchesTeacher = !teacherFilter || item.teacherId === teacherFilter;
    const matchesRule = !ruleFilter || item.ruleId === ruleFilter;
    const matchesDate = (!dateRange.start || item.date >= dateRange.start) && 
                        (!dateRange.end || item.date <= dateRange.end);
    return matchesTeacher && matchesRule && matchesDate;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">评审历史</h2>
          <p className="text-gray-500">查询并回顾过往的所有教学评审记录</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-3 space-y-2">
          <label className="text-xs font-bold text-gray-500 uppercase">教师筛选</label>
          <select 
            value={teacherFilter}
            onChange={(e) => setTeacherFilter(e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1E40AF] outline-none text-sm"
          >
            <option value="">全部教师</option>
            {MOCK_TEACHERS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        <div className="md:col-span-3 space-y-2">
          <label className="text-xs font-bold text-gray-500 uppercase">规则筛选</label>
          <select 
            value={ruleFilter}
            onChange={(e) => setRuleFilter(e.target.value)}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1E40AF] outline-none text-sm"
          >
            <option value="">全部规则</option>
            {MOCK_RULES.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </div>
        <div className="md:col-span-4 space-y-2">
          <label className="text-xs font-bold text-gray-500 uppercase">评审时间范围</label>
          <div className="flex items-center gap-2">
            <input 
              type="date" 
              value={dateRange.start}
              onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
              className="flex-1 min-w-0 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1E40AF] outline-none text-xs"
            />
            <span className="text-gray-400">-</span>
            <input 
              type="date" 
              value={dateRange.end}
              onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
              className="flex-1 min-w-0 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1E40AF] outline-none text-xs"
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <button 
            onClick={() => { setTeacherFilter(''); setRuleFilter(''); setDateRange({ start: '', end: '' }); }}
            className="w-full px-4 py-2 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors text-sm whitespace-nowrap"
          >
            重置筛选
          </button>
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">评审日期</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">教师姓名</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">关联规则</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">总分</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredHistory.length > 0 ? filteredHistory.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium">{item.date}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="font-bold text-gray-900">{getTeacherName(item.teacherId)}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-500">{getRuleName(item.ruleId)}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "font-black text-lg",
                    item.totalScore >= 90 ? "text-emerald-600" : "text-[#1E40AF]"
                  )}>
                    {item.totalScore}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => onSelect(item.id)}
                      className="flex items-center gap-1 text-sm font-bold text-[#1E40AF] hover:underline"
                    >
                      查看明细
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-[#1E40AF] hover:bg-blue-50 rounded-lg transition-all">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={5} className="px-6 py-20 text-center text-gray-400">
                  <div className="flex flex-col items-center">
                    <Filter className="w-12 h-12 mb-4 opacity-10" />
                    <p>未找到符合条件的评审记录</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
