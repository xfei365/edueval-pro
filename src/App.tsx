import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Login } from './components/Login';
import { TeacherList } from './components/TeacherList';
import { EvaluationForm } from './components/EvaluationForm';
import { EvaluationResults } from './components/EvaluationResults';
import { RuleUpload } from './components/RuleUpload';
import { EvaluationHistory } from './components/EvaluationHistory';
import { Bell, Search, User, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [selectedHistoryId, setSelectedHistoryId] = useState<string | null>(null);

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderContent = () => {
    if (isEvaluating || selectedHistoryId) {
      return <EvaluationResults onBack={() => {
        setIsEvaluating(false);
        setSelectedHistoryId(null);
      }} />;
    }

    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: '累计评审', value: '1,284', color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: '活跃教师', value: '456', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { label: '规则总数', value: '24', color: 'text-purple-600', bg: 'bg-purple-50' },
                { label: '平均得分', value: '88.5', color: 'text-amber-600', bg: 'bg-amber-50' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4", stat.bg, stat.color)}>
                    <LayoutDashboard className="w-5 h-5" />
                  </div>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
                  <h4 className={cn("text-2xl font-black mt-1", stat.color)}>{stat.value}</h4>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm h-64 flex items-center justify-center text-gray-300 border-dashed">
                <p>近期评审趋势图表 (开发中)</p>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm h-64 flex items-center justify-center text-gray-300 border-dashed">
                <p>学科分布比例图表 (开发中)</p>
              </div>
            </div>
          </div>
        );
      case 'evaluate':
        return <EvaluationForm onStart={() => setIsEvaluating(true)} />;
      case 'teachers':
        return <TeacherList />;
      case 'rules':
        return <RuleUpload />;
      case 'history':
        return <EvaluationHistory onSelect={(id) => setSelectedHistoryId(id)} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Search className="w-16 h-16 mb-4 opacity-20" />
            <p className="text-lg font-medium">功能开发中...</p>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] font-sans text-gray-900">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsEvaluating(false);
          setSelectedHistoryId(null);
        }} 
        onLogout={() => setIsAuthenticated(false)} 
      />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
            {(isEvaluating || selectedHistoryId) && (
              <button 
                onClick={() => {
                  setIsEvaluating(false);
                  setSelectedHistoryId(null);
                }}
                className="text-sm font-bold text-[#1E40AF] hover:underline"
              >
                ← 返回
              </button>
            )}
            <h1 className="text-xl font-bold text-gray-900">
              {isEvaluating || selectedHistoryId ? '评审报告详情' : 
               activeTab === 'home' ? '首页概览' : 
               activeTab === 'evaluate' ? '发起评审' : 
               activeTab === 'teachers' ? '教师库' : 
               activeTab === 'rules' ? '规则库' : 
               activeTab === 'history' ? '评审历史' : '设置'}
            </h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 pl-6">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-gray-900">系统管理员</p>
                <p className="text-xs text-gray-500">教务管理处</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-[#1E40AF] flex items-center justify-center text-white shadow-lg shadow-blue-100">
                <User className="w-6 h-6" />
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={isEvaluating ? 'results' : activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
