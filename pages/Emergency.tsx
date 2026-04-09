import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { 
  ShieldAlert, 
  MapPin, 
  Phone, 
  Navigation, 
  Search, 
  ChevronRight, 
  Heart, 
  UserPlus, 
  Activity, 
  AlertTriangle,
  Zap,
  X,
  Clock
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Badge } from '../components/ui/badge';

export default function Emergency() {
  const { isElderlyMode } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleSOS = () => {
    toast.error('紧急求救信号已发送！', {
      description: '120急救中心及社区网格员已收到您的定位，请保持电话畅通。',
      duration: 10000,
    });
  };

  useEffect(() => {
    const history = localStorage.getItem('searchHistory_emergency');
    if (history) setSearchHistory(JSON.parse(history));
  }, []);

  const handleSearch = (term: string) => {
    if (!term.trim()) return;
    const newHistory = [term, ...searchHistory.filter(h => h !== term)].slice(0, 5);
    setSearchHistory(newHistory);
    localStorage.setItem('searchHistory_emergency', JSON.stringify(newHistory));
    setSearchTerm(term);
    setShowHistory(false);
  };

  const stations = [
    { id: 1, type: 'hospital', name: '碧湖新城社区卫生服务中心', distance: '300m', tel: '0571-88888888', address: '碧湖大道123号', open: true },
    { id: 2, type: 'aed', name: '社区服务中心入口 A1号', distance: '150m', tel: '', address: '大厅左侧墙面', open: true },
    { id: 3, type: 'aed', name: '碧湖商业街北门 B2号', distance: '450m', tel: '', address: '商业街北入口保安室', open: true },
    { id: 4, type: 'station', name: '碧湖花园物业卫生站', distance: '600m', tel: '0571-77777777', address: '物业楼1楼', open: true },
  ];

  const emergencyContacts = [
    { name: '爱人 (张强)', tel: '13812345678', relation: '配偶' },
    { name: '社区家庭医生 (李医生)', tel: '15900001111', relation: '家庭医生' },
  ];

  const steps = [
    { title: '1. 判断意识', desc: '轻拍双肩，大声呼唤，确认是否有反应', icon: Activity },
    { title: '2. 呼叫帮助', desc: '拨打120并指定人取AED，本平台已一键同步定位', icon: Phone },
    { title: '3. 胸外按压', desc: '两手十指相扣，按压胸部正中央，深度5-6cm', icon: Heart },
    { title: '4. 使用AED', desc: '根据AED语音提示进行电除颤操作', icon: Zap },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* SOS Button Area */}
      <div className="flex flex-col items-center justify-center mb-12">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative"
        >
          {/* Concentric circles */}
          <div className="absolute inset-[-40px] rounded-full border-[3px] border-emergency/10 animate-ping" style={{ animationDuration: '2s' }} />
          <div className="absolute inset-[-25px] rounded-full border-[3px] border-emergency/15" />
          <div className="absolute inset-[-10px] rounded-full border-[3px] border-emergency/20" />
          <Button 
            onClick={handleSOS}
            className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-emergency to-red-700 hover:from-red-700 hover:to-emergency shadow-2xl flex-col gap-4 border-[8px] border-red-50 group transition-all relative z-10"
          >
            <ShieldAlert className="w-16 h-16 md:w-20 md:h-20 text-white group-hover:scale-110 transition-transform" />
            <span className="text-2xl md:text-3xl font-black tracking-[0.15em] text-white">一键呼救</span>
          </Button>
        </motion.div>
        <div className="mt-6 flex items-center gap-2">
          <Badge className="bg-emergency/10 text-emergency border-none font-bold text-xs px-3 py-1">黄金 4 分钟倒计时</Badge>
          <span className="text-emergency font-black text-lg tabular-nums">3:55</span>
        </div>
        <div className="mt-4 text-center space-y-2">
          <p className="text-emergency font-black text-lg md:text-xl">
            点击后自动拨打120并发送求助信息
          </p>
          <p className="text-weak-text font-medium text-xs max-w-md mx-auto">
            社区应急响应中心及您的紧急联系人将同步收到实时位置信息，请保持电话畅通
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stations and Map */}
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle className="text-xl">附近急救站</CardTitle>
                <CardDescription>寻找最近的医疗点或AED设备</CardDescription>
              </div>
              <div className="relative w-48 md:w-64">
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#2C7DA0]" />
                  <Input 
                    placeholder="搜索..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setShowHistory(true)}
                    onBlur={() => setTimeout(() => setShowHistory(false), 200)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchTerm)}
                    className="pl-9 h-9 rounded-full focus-visible:ring-4 focus-visible:ring-blue-100"
                  />
                </div>
                <AnimatePresence>
                  {showHistory && searchHistory.length > 0 && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full mt-2 left-0 right-0 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden text-gray-800 z-50 min-w-[200px]"
                    >
                      <div className="p-2 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">历史</span>
                        <button onClick={() => {setSearchHistory([]); localStorage.removeItem('searchHistory_emergency')}} className="text-[10px] text-[#E63946] hover:underline">清空</button>
                      </div>
                      {searchHistory.map((h, i) => (
                        <div 
                          key={i} 
                          className="px-3 py-2 hover:bg-blue-50 cursor-pointer flex items-center justify-between group"
                          onClick={() => handleSearch(h)}
                        >
                          <div className="flex items-center gap-2">
                            <Clock className="w-3 h-3 text-gray-400" />
                            <span className="text-sm font-serif">{h}</span>
                          </div>
                          <X 
                            className="w-3 h-3 text-gray-400 hover:text-[#E63946] opacity-0 group-hover:opacity-100 transition-opacity" 
                            onClick={(e) => {
                              e.stopPropagation();
                              const newH = searchHistory.filter(item => item !== h);
                              setSearchHistory(newH);
                              localStorage.setItem('searchHistory_emergency', JSON.stringify(newH));
                            }}
                          />
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="all">
                <TabsList className="grid w-full grid-cols-4 mb-6">
                  <TabsTrigger value="all">全部</TabsTrigger>
                  <TabsTrigger value="hospital">医院</TabsTrigger>
                  <TabsTrigger value="aed">AED</TabsTrigger>
                  <TabsTrigger value="station">卫生站</TabsTrigger>
                </TabsList>
                
                <div className="space-y-4">
                  {stations.filter(s => s.name.includes(searchTerm)).map((station) => (
                    <div key={station.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors border border-transparent hover:border-red-200">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg ${
                          station.type === 'hospital' ? 'bg-blue-100 text-blue-600' : 
                          station.type === 'aed' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                        }`}>
                          {station.type === 'hospital' && <Activity className="w-5 h-5" />}
                          {station.type === 'aed' && <Zap className="w-5 h-5" />}
                          {station.type === 'station' && <ShieldAlert className="w-5 h-5" />}
                        </div>
                        <div>
                          <h4 className="font-bold">{station.name}</h4>
                          <p className="text-sm text-gray-500 mb-1">{station.address}</p>
                          <div className="flex items-center gap-3 text-xs">
                            <span className="flex items-center gap-1 text-red-600 font-bold">
                              <MapPin className="w-3 h-3" /> {station.distance}
                            </span>
                            <span className="text-green-600">● 开放中</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {station.tel && (
                          <Link to={`tel:${station.tel}`}>
                            <Button size="icon" variant="outline" className="rounded-full border-gray-300">
                              <Phone className="w-4 h-4" />
                            </Button>
                          </Link>
                        )}
                        <Button size="icon" className="rounded-full bg-red-600 hover:bg-red-700">
                          <Navigation className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Tabs>
            </CardContent>
          </Card>

          {/* Quick Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {steps.map((step, index) => (
              <Card key={index} className="border-none shadow-sm bg-white">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="bg-red-50 p-3 rounded-xl text-red-600 flex-shrink-0">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{step.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Right Column: Contacts and Map Placeholder */}
        <div className="space-y-8">
          {/* Emergency Contacts */}
          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">紧急联系人</CardTitle>
                <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50 gap-1 px-2">
                  <UserPlus className="w-4 h-4" /> 编辑
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {emergencyContacts.map((contact, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-red-50/50 rounded-lg border border-red-100">
                  <div>
                    <p className="font-bold text-gray-900">{contact.name}</p>
                    <p className="text-xs text-gray-500">{contact.relation} | {contact.tel}</p>
                  </div>
                  <Link to={`tel:${contact.tel}`}>
                    <Button size="sm" className="bg-red-600 hover:bg-red-700 rounded-full h-8 px-4">
                      呼叫
                    </Button>
                  </Link>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Map Placeholder */}
          <Card className="overflow-hidden">
            <div className="relative h-64 bg-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=600" 
                alt="Map Placeholder" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg border border-red-100 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-red-600 animate-bounce" />
                  <span className="font-bold">您的位置：碧湖花园中心广场</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-red-600 to-red-800 text-white border-none">
            <CardContent className="p-6">
              <h4 className="font-bold text-xl mb-2 flex items-center gap-2">
                <Activity className="w-6 h-6" /> 志愿者实时联动
              </h4>
              <p className="text-red-100 text-sm mb-4 leading-relaxed">
                当前社区有 <span className="font-bold text-white text-lg">12</span> 名专业志愿者在线，已开启紧急救援响应模式。
              </p>
              <Button className="w-full bg-white text-red-700 hover:bg-red-50 font-bold">
                加入志愿者队伍
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}