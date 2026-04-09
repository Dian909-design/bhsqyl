import React, { useState } from 'react';
import { 
  User, 
  MapPin,
  ShieldCheck, 
  Activity, 
  History, 
  Heart, 
  Calendar, 
  UserPlus, 
  LogOut, 
  ChevronRight, 
  Accessibility, 
  Settings, 
  Bell, 
  CreditCard, 
  HelpCircle,
  FileText,
  Pencil,
  Mail,
  Smartphone,
  CheckCircle2,
  Trash2,
  Camera,
  Loader2
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Switch } from '../components/ui/switch';
import { Label } from '../components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { useApp } from '../context/AppContext';
import { useNavigate, useSearchParams } from 'react-router';
import { toast } from 'sonner';

export default function Profile() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isElderlyMode, toggleElderlyMode, userRole, setUserRole } = useApp();

  React.useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'appointments') {
      toast.info('已为您定位到“我的预约”模块');
    } else if (tab === 'volunteer') {
      toast.success('欢迎进入“志愿者申请”模块');
    } else if (tab === 'reports') {
      toast.info('已为您加载“上报记录”');
    }
  }, [searchParams]);

  const handleLogout = () => {
    toast.success('已安全退出');
    setUserRole(null);
    navigate('/login');
  };

  const menuItems = [
    { icon: Mail, label: '我的消息', path: '/notifications', color: 'text-primary', badge: 3 },
    { icon: Activity, label: '健康档案', path: '/health-records', color: 'text-blue-500' },
    { icon: Heart, label: '我的收藏', path: '/knowledge', color: 'text-red-500' },
    { icon: History, label: '上报记录', path: '/report', color: 'text-orange-500' },
    { icon: UserPlus, label: '紧急联系人管理', path: '/emergency', color: 'text-purple-500' },
    { icon: Calendar, label: '我的预约', path: '/medical', color: 'text-green-500' },
  ];

  if (!userRole) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="bg-muted p-6 rounded-full mb-6">
          <User className="w-16 h-16 text-weak-text" />
        </div>
        <h2 className="text-2xl font-black text-main-text mb-4">您当前处于游客模式</h2>
        <p className="text-sec-text mb-8 max-w-sm">登录后即可管理您的健康档案、上报进度及紧急联系人信息。</p>
        <Button onClick={() => navigate('/login')} className="bg-primary hover:bg-hover-btn px-10 h-14 rounded-2xl font-black text-lg shadow-xl shadow-primary/20">
          立即登录 / 注册
        </Button>
      </div>
    );
  }

  return (
    <div className={`container mx-auto px-4 py-10 max-w-4xl pb-24 ${isElderlyMode ? 'text-xl' : 'text-base'}`}>
      {/* Profile Header */}
      <Card className="mb-10 rounded-[32px] border-none bg-gradient-to-br from-primary to-hover-btn text-white shadow-2xl overflow-hidden relative group">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.4),transparent)]" />
        <CardContent className="p-10 relative z-10 flex flex-col md:flex-row items-center gap-8">
          <Avatar className="w-24 h-24 border-4 border-white/20 shadow-2xl group-hover:scale-105 transition-transform duration-500">
            <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" alt="Avatar" />
            <AvatarFallback>社区</AvatarFallback>
          </Avatar>
          <div className="text-center md:text-left flex-1">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
              <h2 className="text-3xl font-black">张大伟</h2>
              <Badge className="bg-white/20 text-white border-none font-black text-[10px] tracking-widest uppercase">{userRole === 'resident' ? '居民' : '志愿者'}</Badge>
              <Badge className="bg-emerald-500 text-white border-none font-black text-[10px] tracking-widest uppercase">已实名</Badge>
            </div>
            <p className="text-white/80 flex items-center justify-center md:justify-start gap-2 text-sm font-medium">
              <MapPin className="w-4 h-4" /> 碧湖花园 5号楼 2单元 402室
            </p>
          </div>
          <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl h-12 px-6 font-black text-xs uppercase tracking-widest">
            编辑资料
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Settings and Mode Toggle */}
        <div className="space-y-8">
          <h3 className="text-xl font-black text-main-text px-1">通用设置</h3>
          <Card className="rounded-[32px] border-border shadow-md bg-white">
            <CardContent className="p-8 space-y-8">
              <div className="flex items-center justify-between p-4 bg-muted/20 rounded-2xl border border-border">
                <div className="flex items-center gap-4">
                  <div className="bg-emergency p-2.5 rounded-xl text-white shadow-lg shadow-emergency/10">
                    <Accessibility className="w-5 h-5" />
                  </div>
                  <div>
                    <Label htmlFor="elderly-mode-switch" className="text-base font-black text-main-text">老年模式</Label>
                    <p className="text-[10px] text-weak-text font-bold uppercase tracking-widest">更大字体与简化界面</p>
                  </div>
                </div>
                <Switch 
                  id="elderly-mode-switch" 
                  checked={isElderlyMode} 
                  onCheckedChange={toggleElderlyMode}
                  className="data-[state=checked]:bg-emergency"
                />
              </div>

              <div className="space-y-4">
                {[
                  { icon: Bell, label: '问题反馈' },
                  { icon: Settings, label: '账号安全设置' },
                  { icon: CreditCard, label: '绑定医保卡' },
                  { icon: HelpCircle, label: '帮助与客服中心' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-muted/50 cursor-pointer group hover:px-2 transition-all">
                    <div className="flex items-center gap-4">
                      <item.icon className="w-5 h-5 text-weak-text group-hover:text-primary transition-colors" />
                      <span className="font-bold text-sm text-main-text group-hover:text-primary transition-colors">{item.label}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-weak-text" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <div className="flex gap-4">
            <Button 
              variant="outline" 
              className="flex-1 h-14 border-border text-main-text hover:bg-muted font-black rounded-2xl shadow-sm gap-2"
              onClick={() => navigate('/login')}
            >
              <UserPlus className="w-4 h-4" /> 切换账号
            </Button>
            <Button 
              variant="outline" 
              className="flex-1 h-14 border-border text-emergency hover:bg-emergency/5 font-black rounded-2xl shadow-sm gap-2"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4" /> 退出登录
            </Button>
          </div>
        </div>

        {/* Functional Menu Grid */}
        <div className="space-y-8">
          <h3 className="text-xl font-black text-main-text px-1">核心功能</h3>
          <div className="grid grid-cols-2 gap-4">
            {menuItems.map((item) => (
              <Card key={item.label} className="rounded-[32px] border-border shadow-md bg-white relative overflow-hidden group hover:border-primary/30 transition-all cursor-pointer"
                onClick={() => navigate(item.path)}
              >
                {item.badge && (
                  <div className="absolute top-4 right-4 w-5 h-5 bg-emergency text-white text-[10px] font-black rounded-full flex items-center justify-center animate-bounce shadow-xl z-20">
                    {item.badge}
                  </div>
                )}
                <CardContent className="p-8 flex flex-col items-center justify-center text-center gap-4">
                  <div className={`p-4 rounded-2xl bg-muted/30 group-hover:scale-110 transition-transform ${item.color}`}>
                    <item.icon className="w-7 h-7" />
                  </div>
                  <span className="font-black text-xs text-main-text group-hover:text-primary transition-colors uppercase tracking-widest">{item.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}