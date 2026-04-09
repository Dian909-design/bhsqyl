import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  ChevronRight, 
  Search, 
  ShieldAlert, 
  Phone, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  AlertTriangle, 
  Info,
  Calendar,
  Zap,
  Radio,
  Wifi,
  Megaphone,
  Users,
  ChevronDown
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

export default function EmergencyResponse() {
  const { isElderlyMode } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const plans = [
    { 
      id: 1, 
      type: '公共卫生', 
      format: 'PDF', 
      title: '碧湖新城社区突发公共卫生事件应急预案 (2025版)', 
      size: '2.4 MB', 
      date: '2025-01-10',
      icon: <FileText className="w-6 h-6" />,
      color: 'text-red-500 bg-red-50'
    },
    { 
      id: 2, 
      type: '防灾减灾', 
      format: 'PDF', 
      title: '碧湖新城高层住宅火灾疏散应急指引', 
      size: '1.8 MB', 
      date: '2025-01-12',
      icon: <FileText className="w-6 h-6" />,
      color: 'text-orange-500 bg-orange-50'
    },
    { 
      id: 3, 
      type: '极端天气', 
      format: 'PDF', 
      title: '碧湖社区应对极端天气应急联动方案', 
      size: '3.2 MB', 
      date: '2025-01-15',
      icon: <FileText className="w-6 h-6" />,
      color: 'text-blue-500 bg-blue-50'
    },
    { 
      id: 4, 
      type: '专向指挥', 
      format: 'PDF', 
      title: '社区养老服务中心突发事件应急处置手册', 
      size: '1.2 MB', 
      date: '2025-01-18',
      icon: <FileText className="w-6 h-6" />,
      color: 'text-purple-500 bg-purple-50'
    },
    { 
      id: 5, 
      type: '活动保障', 
      format: 'DOCX', 
      title: '大型活动现场医疗保障与应急救援方案模板', 
      size: '456 KB', 
      date: '2025-01-22',
      icon: <FileText className="w-6 h-6" />,
      color: 'text-emerald-500 bg-emerald-50'
    },
  ];

  const levels = [
    { level: 'I 级 (特别重大)', color: 'bg-[#FB2C36]', desc: '省、市级指挥机构介入，社区全面响应。', shadow: 'shadow-red-500/20' },
    { level: 'II 级 (重大)', color: 'bg-[#FF7A00]', desc: '区级指挥机构介入，社区全面疏散。', shadow: 'shadow-orange-500/20' },
    { level: 'III 级 (较大)', color: 'bg-[#FFB800]', desc: '社区工作站全面负责，物业快速联动。', shadow: 'shadow-yellow-500/20' },
    { level: 'IV 级 (一般)', color: 'bg-[#2C7DA0]', desc: '社区网格员现场处置，常态化渠道通报。', shadow: 'shadow-blue-500/20' },
  ];

  const handleDownload = (title: string) => {
    toast.success(`正在开始下载：${title}`, {
      description: '文件将保存至您的下载文件夹',
    });
  };

  return (
    <div className={`min-h-screen bg-[#F8FAFC] pb-24 ${isElderlyMode ? 'text-xl' : 'text-base'}`}>
      
      {/* Header Search Section */}
      <section className="bg-white border-b border-slate-100 py-12 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#E63946] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-red-500/20">
                <ShieldAlert className="w-8 h-8" strokeWidth={3} />
              </div>
              <div>
                <h1 className={`font-black text-main-text tracking-tight ${isElderlyMode ? 'text-4xl' : 'text-3xl'}`}>应急处置方案</h1>
                <p className={`text-weak-text mt-1 font-medium ${isElderlyMode ? 'text-xl' : 'text-sm'}`}>专业指导，科学处置，守护每一刻平安</p>
              </div>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
              <Input 
                placeholder="搜索应急方案或关键字..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`pl-12 h-14 bg-slate-50 border-slate-100 rounded-[20px] focus-visible:ring-[#E63946] shadow-sm ${isElderlyMode ? 'text-xl' : 'text-sm'}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Plan List */}
      <section className="container mx-auto max-w-4xl px-6 mt-12">
        <div className="flex items-center gap-3 mb-8 px-2">
          <FileText className="w-6 h-6 text-[#E63946]" strokeWidth={3} />
          <h2 className="font-black text-main-text text-xl">方案下载列表</h2>
        </div>
        <div className="space-y-4">
          {plans.map((plan) => (
            <motion.div 
              whileHover={{ x: 8 }}
              key={plan.id} 
              className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-6">
                <div className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center shrink-0 ${plan.color} group-hover:scale-110 transition-transform`}>
                  {plan.icon}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-slate-100 text-slate-500 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">{plan.type}</span>
                    <span className="bg-blue-50 text-[#2C7DA0] text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">{plan.format}</span>
                  </div>
                  <h3 className={`font-black text-main-text group-hover:text-[#E63946] transition-colors line-clamp-1 ${isElderlyMode ? 'text-2xl' : 'text-lg'}`}>
                    {plan.title}
                  </h3>
                  <p className="text-weak-text text-[10px] font-bold tracking-widest uppercase mt-1">
                    文件大小：{plan.size} | 更新于：{plan.date}
                  </p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                onClick={(e) => { e.stopPropagation(); handleDownload(plan.title); }}
                className="w-12 h-12 rounded-full bg-slate-50 text-slate-300 hover:bg-[#E63946]/10 hover:text-[#E63946] transition-all"
              >
                <Download className="w-5 h-5" />
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Response Levels Explanation - Redesigned to match image better */}
      <section className="container mx-auto max-w-4xl px-6 mt-16">
        <div className="bg-[#101828] rounded-[32px] p-8 shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-white font-black text-2xl mb-10 flex items-center gap-4">
              <Zap className="w-7 h-7 text-[#61BFAD]" strokeWidth={3} /> 应急响应级别说明
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {levels.map((level, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 rounded-[24px] p-6 group hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-10 h-10 ${level.color} rounded-xl flex items-center justify-center text-white font-black shadow-lg ${level.shadow}`}>
                      {idx + 1}
                    </div>
                    <h4 className="text-white font-black text-lg">{level.level}</h4>
                  </div>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed">{level.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <ShieldAlert className="absolute top-1/2 right-[-5%] translate-y-[-50%] w-[260px] h-[260px] text-white/5 rotate-12 pointer-events-none" />
        </div>
      </section>

      {/* Warning Channels Section */}
      <section className="container mx-auto max-w-4xl px-6 mt-12">
        <div className="bg-[#FFF5F5] rounded-[32px] p-10 border border-[#FFEAEA]">
          <div className="flex items-center gap-4 mb-8">
            <Radio className="w-7 h-7 text-[#E63946]" strokeWidth={3} />
            <h2 className="font-black text-main-text text-2xl">快速预警渠道</h2>
          </div>
          <div className="space-y-6">
            {[
              { label: '社区紧急广播', desc: '覆盖全、调优人口密度区域', icon: <Megaphone className="w-5 h-5 text-white" />, color: 'bg-[#E63946]' },
              { label: '5G 特快通告', desc: '秒级到达手机并振动提醒', icon: <Wifi className="w-5 h-5 text-white" />, color: 'bg-[#2C7DA0]' },
              { label: '网格员敲门行动', desc: '针对老年群体的人工上门', icon: <Users className="w-5 h-5 text-white" />, color: 'bg-[#61BFAD]' },
            ].map((channel, idx) => (
              <div key={idx} className="flex gap-6 items-center bg-white p-5 rounded-[20px] shadow-sm border border-slate-50 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 ${channel.color} rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-black/5`}>
                  {channel.icon}
                </div>
                <div>
                  <h4 className="font-black text-main-text text-lg mb-0.5">{channel.label}</h4>
                  <p className="text-weak-text text-sm font-medium leading-tight">{channel.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Drills Preview Section */}
      <section className="container mx-auto max-w-4xl px-6 mt-12">
        <div className="bg-white rounded-[32px] p-10 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-8">
            <Clock className="w-7 h-7 text-[#61BFAD]" strokeWidth={3} />
            <h2 className="font-black text-main-text text-2xl">应急演练预告</h2>
          </div>
          <Card className="rounded-[24px] border-none bg-slate-50 p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-3 w-full">
                <h3 className="font-black text-main-text text-xl">2026年第二季度综合消防演练</h3>
                <div className="flex items-center justify-between md:justify-start md:gap-8 text-slate-400 font-bold text-xs uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#61BFAD]" /> 2026-05-12
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#61BFAD]" /> 中心广场
                  </div>
                </div>
                <Button className="w-full mt-4 h-12 rounded-xl bg-white text-main-text border border-slate-200 font-black shadow-sm hover:bg-slate-50">
                  回执报名
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Emergency Hotlines Bar */}
      <section className="container mx-auto max-w-4xl px-6 mt-12">
        <div className="bg-[#E63946] rounded-[32px] overflow-hidden shadow-2xl shadow-red-500/20">
          <div className="p-10 border-b border-white/10">
            <h2 className="text-white font-black text-2xl mb-2">应急求助热线</h2>
            <p className="text-white/70 font-medium text-sm">在最紧急的时刻，请优先保证自身及家属安全，随后立即联系社区或物业中心。</p>
          </div>
          <div className="grid grid-cols-1">
            <div className="p-6 border-b border-white/10 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors" onClick={() => window.location.href = 'tel:0571-88888888'}>
              <div className="text-white">
                <p className="text-xs font-black opacity-60 uppercase tracking-widest mb-0.5">社区指挥中心</p>
                <p className="text-xl font-black">0571-88888888</p>
              </div>
              <Phone className="w-6 h-6 text-white/40 group-hover:text-white transition-all" />
            </div>
            <div className="p-6 border-b border-white/10 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors" onClick={() => window.location.href = 'tel:0571-77777777'}>
              <div className="text-white">
                <p className="text-xs font-black opacity-60 uppercase tracking-widest mb-0.5">物业服务部</p>
                <p className="text-xl font-black">0571-77777777</p>
              </div>
              <Phone className="w-6 h-6 text-white/40 group-hover:text-white transition-all" />
            </div>
          </div>
          <div className="p-6 bg-white">
            <Button className="w-full h-16 rounded-[16px] bg-[#E63946] hover:bg-red-700 text-white font-black text-lg shadow-xl shadow-red-500/10 gap-3">
              <Phone className="w-6 h-6 animate-pulse" /> 立即拨打总值班
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
