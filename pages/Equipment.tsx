import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  ChevronRight, 
  Navigation, 
  Zap, 
  Package, 
  Info, 
  CheckCircle2, 
  AlertCircle,
  Filter,
  ArrowRight,
  ShieldCheck,
  MessageSquare,
  PlayCircle,
  Clock,
  RefreshCw
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

// SVG and asset imports from Figma
import svgPaths from "../imports/svg-v4sy7f1h91";
import mapPlaceholder from "figma:asset/ceec7191357ec0f96e6fe1b2ca35d605542eb485.png";

export default function Equipment() {
  const { isElderlyMode } = useApp();
  const [activeFilter, setActiveFilter] = useState<'all' | 'aed' | 'kit'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const equipments = [
    { 
      id: 'A1', 
      name: 'AED 自动体外除颤器 - A1', 
      type: 'aed', 
      location: '社区中心 1楼入口左侧', 
      status: 'normal', 
      distance: '120m', 
      lastCheck: '2026-03-25',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100'
    },
    { 
      id: 'K5', 
      name: '应急急救箱 - K5', 
      type: 'kit', 
      location: '碧湖公园 中心保安亭', 
      status: 'out-of-stock', 
      distance: '350m', 
      lastCheck: '2026-03-28',
      color: 'bg-red-50 text-red-600 border-red-100'
    },
    { 
      id: 'B2', 
      name: 'AED 自动体外除颤器 - B2', 
      type: 'aed', 
      location: '碧湖小学 西门值班室', 
      status: 'normal', 
      distance: '600m', 
      lastCheck: '2026-03-20',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100'
    },
    { 
      id: 'C1', 
      name: 'AED 自动体外除颤器 - C1', 
      type: 'aed', 
      location: '碧湖大厦 1层写字楼大厅', 
      status: 'normal', 
      distance: '850m', 
      lastCheck: '2026-03-22',
      color: 'bg-emerald-50 text-emerald-600 border-emerald-100'
    },
  ];

  const filteredEquipments = equipments.filter(e => {
    if (activeFilter === 'all') return true;
    return e.type === activeFilter;
  }).filter(e => e.name.toLowerCase().includes(searchQuery.toLowerCase()) || e.location.includes(searchQuery));

  return (
    <div className={`min-h-screen bg-[#F8FAFC] pb-24 ${isElderlyMode ? 'text-xl' : 'text-base'}`}>
      
      {/* Header Section */}
      <section className="bg-white border-b border-slate-100 py-12 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Zap className="w-6 h-6" strokeWidth={3} />
            </div>
            <div>
              <h1 className={`font-black text-main-text tracking-tight ${isElderlyMode ? 'text-4xl' : 'text-3xl'}`}>急救设备查询</h1>
              <p className={`text-weak-text mt-1 font-medium ${isElderlyMode ? 'text-xl' : 'text-sm'}`}>掌握身边救命神器的准确位置</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
              <Input 
                placeholder="搜索 AED 或急救箱..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`pl-12 h-14 bg-slate-50 border-slate-100 rounded-[24px] focus-visible:ring-primary shadow-sm ${isElderlyMode ? 'text-xl' : 'text-sm'}`}
              />
            </div>
            <div className="flex bg-slate-100 p-1 rounded-[24px] w-full md:w-auto overflow-x-auto whitespace-nowrap">
              {[
                { label: '全部', value: 'all' },
                { label: 'AED', value: 'aed' },
                { label: '急救箱', value: 'kit' },
              ].map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setActiveFilter(tab.value as any)}
                  className={`px-8 py-2.5 rounded-[20px] font-black text-sm transition-all ${
                    activeFilter === tab.value 
                    ? 'bg-emergency text-white shadow-lg shadow-emergency/20' 
                    : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Equipment List */}
      <section className="container mx-auto max-w-4xl px-6 mt-12 space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredEquipments.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-start gap-6 w-full">
                  <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center shrink-0 ${
                    item.type === 'aed' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'
                  }`}>
                    {item.type === 'aed' ? <Zap className="w-7 h-7" /> : <Package className="w-7 h-7" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className={`font-black text-main-text truncate ${isElderlyMode ? 'text-2xl' : 'text-lg'}`}>
                        {item.name}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black border flex items-center gap-1 ${
                        item.status === 'normal' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'
                      }`}>
                        {item.status === 'normal' ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        {item.status === 'normal' ? '正常' : '缺货'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sec-text font-bold mb-1">
                      <div className="flex items-center gap-1 text-emergency">
                        <MapPin className="w-4 h-4" />
                        <span className={`line-clamp-1 ${isElderlyMode ? 'text-lg' : 'text-sm'}`}>{item.location}</span>
                      </div>
                    </div>
                    <p className="text-weak-text text-[10px] font-bold tracking-widest uppercase">上次核查: {item.lastCheck}</p>
                  </div>
                </div>
                <div className="flex flex-row sm:flex-col items-center sm:items-end gap-4 w-full sm:w-auto shrink-0 border-t sm:border-t-0 pt-4 sm:pt-0">
                  <div className="bg-red-50 px-4 py-1.5 rounded-full text-emergency font-black text-sm whitespace-nowrap">
                    距离 {item.distance}
                  </div>
                  <Button className="bg-emergency hover:bg-emergency/90 text-white rounded-[20px] px-8 py-6 font-black shadow-lg shadow-emergency/20 group-hover:scale-105 transition-all w-full sm:w-auto">
                    <Navigation className="w-5 h-5 mr-2" /> 导航
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {/* Map Distribution Section */}
      <section className="container mx-auto max-w-4xl px-6 mt-20">
        <div className="bg-[#101828] rounded-[40px] overflow-hidden shadow-2xl">
          <div className="p-10 border-b border-white/5">
            <h2 className="text-white font-black text-2xl flex items-center gap-3">
              <Navigation className="w-6 h-6 text-primary" /> 设备地域分布
            </h2>
            <p className="text-slate-400 mt-2 font-medium">碧湖新城社区 (中心区)</p>
          </div>
          <div className="relative aspect-[16/9] w-full bg-slate-900 overflow-hidden">
            {/* Using Unsplash for a stylized map texture as the figma:asset might be broken or just a placeholder */}
            <ImageWithFallback src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" alt="Map Distribution" className="w-full h-full object-cover opacity-60 mix-blend-overlay" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
            
            {/* Animated Pin Markers */}
            {[
              { top: '30%', left: '40%', color: 'bg-emerald-500' },
              { top: '50%', left: '70%', color: 'bg-emerald-500' },
              { top: '65%', left: '25%', color: 'bg-red-500' },
              { top: '40%', left: '85%', color: 'bg-emerald-500' },
            ].map((pin, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.2 }}
                style={{ top: pin.top, left: pin.left }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
              >
                <div className={`w-8 h-8 ${pin.color} rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(255,255,255,0.3)] animate-bounce`}>
                  <Zap className="w-4 h-4" />
                </div>
                <div className={`absolute inset-0 w-8 h-8 ${pin.color} rounded-full animate-ping opacity-20`} />
              </motion.div>
            ))}

            <div className="absolute bottom-8 left-8 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
              <p className="text-white font-black text-sm flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" /> 实时位置活跃：2 台 AED
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Knowledge Snippet */}
      <section className="container mx-auto max-w-4xl px-6 mt-12">
        <div className="bg-red-50/50 rounded-[32px] p-10 border border-red-100/50">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-6 h-6 text-emergency" strokeWidth={3} />
            <h3 className="font-black text-main-text text-xl">为什么需要 AED？</h3>
          </div>
          <p className="text-sec-text leading-relaxed font-medium">
            当发生心脏骤停时，每延迟抢救一分钟，存活率下降约 <span className="text-emergency font-black">7%-10%</span>。配合 AED 抢救，存活率可提高至 <span className="text-emerald-600 font-black">90%</span> 以上。
          </p>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="container mx-auto max-w-4xl px-6 mt-12">
        <Card className="rounded-[32px] border-none shadow-sm bg-white overflow-hidden p-8">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 mb-6">
              <MessageSquare className="w-8 h-8" />
            </div>
            <h3 className="font-black text-main-text text-lg mb-2">设备异常反馈</h3>
            <p className="text-weak-text font-medium mb-8">如发现现实设备缺失、损坏或无法使用，请及时联系物业。</p>
            <Button variant="outline" className="w-full max-w-md h-14 rounded-2xl border-slate-200 text-slate-600 font-black group">
              <RefreshCw className="w-5 h-5 mr-2 group-hover:rotate-180 transition-transform duration-500" /> 微信设备报障
            </Button>
          </div>
        </Card>
      </section>

      {/* Guide Section */}
      <section className="container mx-auto max-w-4xl px-6 mt-20">
        <div className="bg-emerald-50/30 rounded-[48px] p-12 md:p-16 border border-emerald-100/30 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-12">
              <Info className="w-8 h-8 text-primary" strokeWidth={3} />
              <h2 className="font-black text-main-text text-3xl">AED 使用指引</h2>
            </div>
            
            <div className="space-y-10 mb-12">
              {[
                { step: 1, title: '确认意识', desc: '轻拍双肩，大声呼唤' },
                { step: 2, title: '开启 AED', desc: '按下电源键，根据语音指引操作' },
                { step: 3, title: '贴电极片', desc: '根据指示贴在患者胸部' },
                { step: 4, title: '分析心律', desc: '不要触碰患者，点击放电按钮' },
              ].map((item) => (
                <div key={item.step} className="flex gap-6 items-start">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary font-black shadow-sm shrink-0 border border-primary/10">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-black text-main-text text-xl mb-1">{item.title}</h4>
                    <p className="text-weak-text font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button className="w-full h-16 rounded-[24px] bg-gradient-to-r from-primary to-[#4da89a] text-white font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
              查看详细视频教程 <PlayCircle className="ml-2 w-6 h-6" />
            </Button>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-1/2 right-[-10%] translate-y-[-50%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        </div>
      </section>

      {/* Real-time Online Status */}
      <section className="container mx-auto max-w-4xl px-6 mt-20 text-center">
        <div className="inline-flex items-center gap-3 bg-white px-8 py-4 rounded-full shadow-lg border border-slate-50">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping" />
          <p className="font-black text-main-text">设备实时状态已同步</p>
        </div>
        <p className="text-weak-text mt-6 font-medium px-12">碧湖新城共有 15 台 AED 设备电源均通过中控网络进行巡检，处于正常可用状态。</p>
      </section>

    </div>
  );
}
