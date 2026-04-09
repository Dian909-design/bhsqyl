import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  ChevronRight, 
  Filter, 
  Info, 
  BookOpen, 
  Megaphone, 
  ShieldAlert, 
  Mail, 
  X,
  PlusCircle,
  Clock,
  ExternalLink,
  ChevronDown,
  Phone
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function Notifications() {
  const { isElderlyMode } = useApp();
  const [activeTab, setActiveTab] = useState<'all' | 'notice' | 'science' | 'publicity'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const newsItems = [
    { 
      id: 1, 
      type: 'notice', 
      title: '应急处置方案', 
      desc: '为进一步完善社区应急救援体系，专业指导、科学处置，守护每一刻平安。', 
      date: '2026-03-31', 
      tag: '最新',
      tagColor: 'bg-red-50 text-red-600',
      icon: <ShieldAlert className="w-6 h-6" />,
      iconColor: 'bg-red-50 text-red-500'
    },
    { 
      id: 2, 
      type: 'notice', 
      title: '本周六：社区心肺复苏(CPR)公益培训报名开启', 
      desc: '为了提高居民自救互救能力，社区特邀红十字会老师进行现场教学。', 
      date: '2026-03-30', 
      tag: '活动',
      tagColor: 'bg-blue-50 text-blue-600',
      icon: <Megaphone className="w-6 h-6" />,
      iconColor: 'bg-blue-50 text-blue-500'
    },
    { 
      id: 3, 
      type: 'publicity', 
      title: '2026年度碧湖社区居民基本医疗保险参保指南', 
      desc: '请尚未参保的居民及时关注本指南，并在规定时间内完成线上或线下缴费。', 
      date: '2026-03-28', 
      tag: '公告',
      tagColor: 'bg-orange-50 text-orange-600',
      icon: <Mail className="w-6 h-6" />,
      iconColor: 'bg-orange-50 text-orange-500'
    },
    { 
      id: 4, 
      type: 'science', 
      title: '春季过敏性鼻炎预防与治疗建议', 
      desc: '随着气温回升，花粉浓度增加，建议过敏体质居民减少户外活动，勤开窗通风。', 
      date: '2026-03-25', 
      tag: '科普',
      tagColor: 'bg-emerald-50 text-emerald-600',
      icon: <BookOpen className="w-6 h-6" />,
      iconColor: 'bg-emerald-50 text-emerald-500'
    },
    { 
      id: 5, 
      type: 'science', 
      title: '夏季防暑指南：碧湖卫生院专家科普', 
      desc: '预防中暑的关键在于及时补充水分，避免在烈日下长时间曝晒。', 
      date: '2026-03-20', 
      tag: '科普',
      tagColor: 'bg-emerald-50 text-emerald-600',
      icon: <Info className="w-6 h-6" />,
      iconColor: 'bg-emerald-50 text-emerald-500'
    },
  ];

  const filteredNews = newsItems.filter(item => {
    if (activeTab === 'all') return true;
    return item.type === activeTab;
  }).filter(item => item.title.includes(searchQuery) || item.desc.includes(searchQuery));

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
    if (!isSubscribed) {
      toast.success('已订阅推送：新公告将实时通过短信提醒');
    } else {
      toast.info('已取消订阅');
    }
  };

  return (
    <div className={`min-h-screen bg-[#F8FAFC] pb-24 ${isElderlyMode ? 'text-xl' : 'text-base'}`}>
      
      {/* Search Header */}
      <section className="bg-white border-b border-slate-100 py-8 px-6 sticky top-[132px] md:top-[160px] z-20 shadow-sm">
        <div className="container mx-auto flex flex-col md:flex-row gap-4 items-center">
          <div className="flex items-center gap-3 mr-auto mb-4 md:mb-0">
            <div className="w-10 h-10 bg-emergency/10 rounded-xl flex items-center justify-center text-emergency animate-pulse">
              <Bell className="w-6 h-6" />
            </div>
            <h1 className={`font-black text-main-text tracking-tight ${isElderlyMode ? 'text-3xl' : 'text-2xl'}`}>急救资讯</h1>
          </div>
          
          <div className="relative flex-1 w-full max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
            <Input 
              placeholder="搜索公告标题或内容..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`pl-12 h-14 bg-slate-50 border-slate-100 rounded-[20px] focus-visible:ring-primary shadow-sm ${isElderlyMode ? 'text-xl' : 'text-sm'}`}
            />
            <Button variant="ghost" className="absolute right-2 top-1/2 -translate-y-1/2 h-10 rounded-xl px-4 text-slate-400 font-bold hover:text-primary transition-all">
              <Filter className="w-5 h-5 mr-2" /> 筛选
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Navigation Sidebar */}
          <div className="lg:col-span-3 space-y-8 sticky top-[230px] z-10">
            <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 space-y-2">
              {[
                { label: '全部公告', value: 'all', icon: <Megaphone className="w-5 h-5" /> },
                { label: '通知', value: 'notice', icon: <Bell className="w-5 h-5" /> },
                { label: '科普', value: 'science', icon: <BookOpen className="w-5 h-5" /> },
                { label: '公示', value: 'publicity', icon: <ShieldAlert className="w-5 h-5" /> },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setActiveTab(item.value as any)}
                  className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-black text-left transition-all ${
                    activeTab === item.value 
                    ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-primary'
                  }`}
                >
                  {item.icon}
                  <span className="flex-1">{item.label}</span>
                  {activeTab === item.value && <ChevronRight className="w-4 h-4 opacity-70" />}
                </button>
              ))}
            </div>

            {/* Subscribe Card */}
            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 text-center relative overflow-hidden group">
              <div className="relative z-10">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-primary mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Mail className="w-8 h-8" />
                </div>
                <h3 className="font-black text-main-text text-lg mb-2">订阅推送</h3>
                <p className="text-weak-text text-xs font-medium mb-8 leading-relaxed">开启后，紧急预警将通过短信第一时间通知到您。</p>
                <Button 
                  onClick={handleSubscribe}
                  className={`w-full h-12 rounded-xl font-black shadow-lg transition-all ${
                    isSubscribed 
                    ? 'bg-slate-100 text-slate-400 hover:bg-slate-200 shadow-none' 
                    : 'bg-emergency hover:bg-emergency/90 text-white shadow-emergency/20'
                  }`}
                >
                  {isSubscribed ? '关闭推送' : '立即开启'}
                </Button>
              </div>
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full translate-x-12 -translate-y-12 blur-2xl" />
            </div>
          </div>

          {/* Right Content Area */}
          <div className="lg:col-span-9 space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredNews.length > 0 ? (
                filteredNews.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onClick={() => {
                      if (item.title === '应急处置方案') {
                        navigate('/emergency-response');
                      }
                    }}
                    className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:border-primary/20 transition-all group cursor-pointer"
                  >
                    <div className="flex items-start gap-8">
                      <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center shrink-0 ${item.iconColor} group-hover:scale-110 transition-transform`}>
                        {item.icon}
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <span className={`px-4 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${item.tagColor}`}>
                              {item.tag}
                            </span>
                            <h2 className={`font-black text-main-text group-hover:text-primary transition-colors ${isElderlyMode ? 'text-2xl' : 'text-xl'}`}>
                              {item.title}
                            </h2>
                          </div>
                          <div className="flex items-center gap-2 text-weak-text text-xs font-bold tabular-nums">
                            <Clock className="w-3.5 h-3.5" />
                            {item.date}
                          </div>
                        </div>
                        <p className={`text-sec-text leading-relaxed font-medium line-clamp-2 ${isElderlyMode ? 'text-xl' : 'text-sm'}`}>
                          {item.desc}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                          <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest">
                              <Info className="w-4 h-4" /> 2,450 阅读
                            </div>
                            <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest">
                              <PlusCircle className="w-4 h-4" /> 分享
                            </div>
                          </div>
                          <Button variant="ghost" className="text-primary font-black group/btn p-0 hover:bg-transparent">
                            阅读详情 <ChevronRight className="ml-1 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="bg-white rounded-[32px] p-20 text-center border border-slate-100">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mx-auto mb-8">
                    <Search className="w-10 h-10" />
                  </div>
                  <h3 className="font-black text-main-text text-2xl mb-2">未找到匹配资讯</h3>
                  <p className="text-weak-text font-medium">请尝试调整您的搜索词或筛选条件</p>
                  <Button variant="outline" onClick={() => {setSearchQuery(''); setActiveTab('all');}} className="mt-8 rounded-xl border-slate-200 font-black h-12 px-10">
                    清空��件
                  </Button>
                </div>
              )}
            </AnimatePresence>
            
            {/* Pagination Placeholder */}
            {filteredNews.length > 0 && (
              <div className="flex justify-center pt-8">
                <Button variant="outline" className="rounded-2xl border-slate-200 font-black h-14 px-12 group hover:border-primary hover:text-primary transition-all">
                  加载更多记录 <ChevronDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Emergency Contact Bar */}
      <section className="container mx-auto px-6 mt-20">
        <div className="bg-emergency rounded-[40px] p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-emergency/20 relative overflow-hidden group">
          <div className="relative z-10">
            <h2 className="text-white font-black text-2xl mb-2 flex items-center gap-3">
              <ShieldAlert className="w-8 h-8" strokeWidth={3} /> 碧湖新城应急指挥中心
            </h2>
            <p className="text-white/80 font-medium">如果您对以上公告内容有任何疑问，或需要紧急协助，请直接联系我们。</p>
          </div>
          <div className="flex gap-4 relative z-10 w-full md:w-auto">
            <Button className="flex-1 md:flex-none h-16 rounded-[24px] bg-white text-emergency font-black px-10 hover:bg-slate-100 hover:scale-[1.02] transition-all">
              <Phone className="w-6 h-6 mr-2" /> 24h 热线电话
            </Button>
          </div>
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-white/5 rounded-full blur-[80px]" />
        </div>
      </section>

    </div>
  );
}
