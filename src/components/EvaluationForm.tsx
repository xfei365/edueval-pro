import React, { useState, useCallback } from 'react';
import { Upload, X, FileText, Video, Search, CheckCircle2, Loader2, FileCheck } from 'lucide-react';
import { MOCK_TEACHERS, MOCK_RULES } from '../mockData';
import { cn } from '../lib/utils';

interface EvaluationFormProps {
  onStart: () => void;
}

export const EvaluationForm: React.FC<EvaluationFormProps> = ({ onStart }) => {
  const [selectedTeacher, setSelectedTeacher] = useState('');
  const [selectedRule, setSelectedRule] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<{ name: string; type: string; progress: number }[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  // Fuzzy search simulation (just filtering the list for display)
  const [teacherSearch, setTeacherSearch] = useState('');
  const [ruleSearch, setRuleSearch] = useState('');

  const filteredTeachers = MOCK_TEACHERS.filter(t => 
    t.name.toLowerCase().includes(teacherSearch.toLowerCase()) || 
    t.subject.toLowerCase().includes(teacherSearch.toLowerCase())
  );

  const filteredRules = MOCK_RULES.filter(r => 
    r.name.toLowerCase().includes(ruleSearch.toLowerCase())
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  };

  const addFiles = (newFiles: File[]) => {
    const mapped = newFiles.map(f => ({
      name: f.name,
      type: f.type.includes('video') ? 'video' : 'document',
      progress: 0
    }));
    setFiles(prev => [...prev, ...mapped]);
    
    // Simulate upload
    mapped.forEach((_, idx) => {
      let p = 0;
      const interval = setInterval(() => {
        p += Math.random() * 30;
        if (p >= 100) {
          p = 100;
          clearInterval(interval);
        }
        setFiles(current => {
          const updated = [...current];
          const targetIdx = current.length - mapped.length + idx;
          if (updated[targetIdx]) updated[targetIdx].progress = p;
          return updated;
        });
      }, 500);
    });
  };

  const handleStart = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      onStart();
    }, 2000);
  };

  const isFormValid = selectedTeacher && selectedRule && files.length > 0;

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-gray-900">发起新评审</h2>
        <p className="text-gray-500">请关联教师与评审规则，并上传至少一项教学材料</p>
      </div>

      <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-xl shadow-blue-50 space-y-8">
        {/* Selection Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Teacher Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-bold text-gray-700 flex items-center gap-2">
              关联教师 <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select 
                value={selectedTeacher}
                onChange={(e) => setSelectedTeacher(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#1E40AF] outline-none appearance-none cursor-pointer"
              >
                <option value="">搜索并选择教师...</option>
                {MOCK_TEACHERS.map(t => (
                  <option key={t.id} value={t.id}>{t.name} - {t.subject} ({t.school})</option>
                ))}
              </select>
            </div>
          </div>

          {/* Rule Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-bold text-gray-700 flex items-center gap-2">
              关联评审规则 <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <FileCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select 
                value={selectedRule}
                onChange={(e) => setSelectedRule(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#1E40AF] outline-none appearance-none cursor-pointer"
              >
                <option value="">搜索并选择评审规则...</option>
                {MOCK_RULES.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Upload Area */}
        <div className="space-y-3">
          <label className="block text-sm font-bold text-gray-700 flex items-center gap-2">
            教学材料上传 <span className="text-red-500">*</span>
            <span className="text-xs font-normal text-gray-400">(至少上传一个视频或文档)</span>
          </label>
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={cn(
              "border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer",
              isDragging ? "border-[#1E40AF] bg-blue-50" : "border-gray-200 hover:border-[#1E40AF] hover:bg-gray-50"
            )}
          >
            <div className="inline-flex p-5 bg-blue-50 rounded-full mb-4">
              <Upload className="w-10 h-10 text-[#1E40AF]" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">点击或拖拽文件至此处</h3>
            <p className="text-gray-500 text-sm">支持 MP4, MOV 视频及 PDF, DOCX, PPT 课件文档</p>
            <input 
              type="file" 
              multiple 
              className="hidden" 
              id="file-upload"
              onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))}
            />
            <label htmlFor="file-upload" className="mt-6 inline-block bg-white border border-gray-200 px-6 py-2 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
              浏览本地文件
            </label>
          </div>
        </div>

        {/* File List */}
        {files.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-gray-700">已上传材料 ({files.length})</h4>
            <div className="space-y-3">
              {files.map((file, idx) => (
                <div key={idx} className="bg-gray-50 rounded-2xl p-4 flex items-center gap-4 border border-gray-100">
                  <div className={cn(
                    "p-2 rounded-lg",
                    file.type === 'video' ? "bg-purple-100 text-purple-600" : "bg-blue-100 text-blue-600"
                  )}>
                    {file.type === 'video' ? <Video className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-semibold text-gray-900 truncate">{file.name}</span>
                      <span className="text-xs font-bold text-gray-500">{Math.round(file.progress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-[#1E40AF] h-1.5 rounded-full transition-all duration-300" 
                        style={{ width: `${file.progress}%` }}
                      />
                    </div>
                  </div>
                  <button 
                    onClick={() => setFiles(prev => prev.filter((_, i) => i !== idx))}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action */}
        <button 
          onClick={handleStart}
          disabled={!isFormValid || isUploading}
          className="w-full bg-[#1E40AF] hover:bg-[#1e3a8a] text-white font-bold py-5 rounded-2xl shadow-xl shadow-blue-100 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              正在分析教学内容...
            </>
          ) : (
            <>
              <CheckCircle2 className="w-6 h-6" />
              开始智能评审
            </>
          )}
        </button>
      </div>
    </div>
  );
};
