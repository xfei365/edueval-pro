import React, { useState } from 'react';
import { Search, Filter, MoreVertical, TrendingUp, UserCheck } from 'lucide-react';
import { MOCK_TEACHERS } from '../mockData';
import { cn } from '../lib/utils';

export const TeacherList: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">教师库</h2>
          <p className="text-gray-500">管理并查看所有关联教师的成长轨迹</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="搜索教师姓名、科目..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1E40AF] outline-none w-64"
            />
          </div>
          <button className="p-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
          <button className="bg-[#1E40AF] text-white px-4 py-2 rounded-xl font-medium hover:bg-[#1e3a8a] transition-colors">
            添加教师
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-bottom border-gray-200">
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">姓名</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">性别</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">所属学校</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">授课科目</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">平均分</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">状态</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_TEACHERS.map((teacher) => (
              <tr key={teacher.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#1E40AF] font-bold">
                      {teacher.name[0]}
                    </div>
                    <button className="font-semibold text-gray-900 hover:text-[#1E40AF] transition-colors">
                      {teacher.name}
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{teacher.gender}</td>
                <td className="px-6 py-4 text-gray-600">{teacher.school}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                    {teacher.subject}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "font-bold",
                      teacher.avgScore >= 90 ? "text-emerald-600" : "text-amber-600"
                    )}>
                      {teacher.avgScore}
                    </span>
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-emerald-600">
                    <UserCheck className="w-4 h-4" />
                    <span className="text-xs font-medium">已认证</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
