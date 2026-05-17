import React, { useState } from 'react';
import { Upload, FileText, Trash2, Search, Filter } from 'lucide-react';
import { MOCK_RULES } from '../mockData';
import { cn } from '../lib/utils';

export const RuleUpload: React.FC = () => {
  const [rules, setRules] = useState(MOCK_RULES);
  const [isDragging, setIsDragging] = useState(false);

  const handleDelete = (id: string) => {
    setRules(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">评审规则管理</h2>
          <p className="text-gray-500">上传并管理用于 AI 评审的各类教学标准与细则</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Section */}
        <div className="lg:col-span-1">
          <div 
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); }}
            className={cn(
              "border-2 border-dashed rounded-3xl p-8 text-center transition-all h-full flex flex-col items-center justify-center",
              isDragging ? "border-[#1E40AF] bg-blue-50" : "border-gray-200 hover:border-[#1E40AF] hover:bg-gray-50"
            )}
          >
            <div className="p-4 bg-blue-50 rounded-2xl mb-4">
              <Upload className="w-8 h-8 text-[#1E40AF]" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">上传新规则</h3>
            <p className="text-sm text-gray-500 mb-6">支持 PDF, DOCX, TXT 格式</p>
            <button className="bg-[#1E40AF] text-white px-6 py-2 rounded-xl font-semibold hover:bg-[#1e3a8a] transition-colors">
              选择文件
            </button>
          </div>
        </div>

        {/* List Section */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="搜索规则名称..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#1E40AF] outline-none"
              />
            </div>
            <button className="p-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="space-y-3">
            {rules.map((rule) => (
              <div key={rule.id} className="bg-white p-5 rounded-2xl border border-gray-200 flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="p-3 bg-gray-100 rounded-xl text-gray-600">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{rule.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">{rule.description}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">格式: {rule.fileType}</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">上传日期: {rule.uploadDate}</span>
                  </div>
                </div>
                <button 
                  onClick={() => handleDelete(rule.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
