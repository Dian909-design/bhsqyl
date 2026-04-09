import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { 
  Stethoscope, Hospital, ClipboardCheck, Calendar, Phone, Navigation, 
  MessageSquare, Clock, ChevronRight, Search, Star, Video, 
  UserCheck, Heart, Users, MapPin, AlertTriangle
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { useApp } from '../context/AppContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner';

export default function MedicalServices() {
  const { isElderlyMode, userRole } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (searchParams.get('scroll') === 'doctors') {
      const element = document.getElementById('doctor-list');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [searchParams]);

  const doctors = [
    { id: 1, name: '李明', title: '主任医师', dept: '全科医学科', rating: 4.9, patients: 1200, online: true, avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200' },
    { id: 2, name: '王芳', title: '副主任医师', dept: '心血管内科', rating: 4.8, patients: 850, online: true, avatar: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200' },
    { id: 3, name: '张强', title: '主治医师', dept: '呼吸内科', rating: 4.7, patients: 600, online: false, avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200' },
    { id: 4, name: '陈红', title: '副主任医师', dept: '口腔科', rating: 4.6, patients: 420, online: false, avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200' },
  ];

  const hospitals = [
    { 
      name: '碧湖新城社区卫生服务中心', distance: '300m', hours: '08:00 - 21:00', status: '正常开放', tel: '0571-88888888',
      img: 'https://images.unsplash.com/photo-1769147555720-71fc71bfc216?auto=format&fit=crop&q=80&w=400',
      statusColor: 'text-emerald-600 bg-emerald-50'
    },
    { 
      name: '碧湖花园小区第一卫生室', distance: '600m', hours: '08:00 - 17:30', status: '仅白班', tel: '0571-77777777',
      img: 'https://images.unsplash.com/photo-1766299892693-2370a8d47e23?auto=format&fit=crop&q=80&w=400',
      statusColor: 'text-amber-600 bg-amber-50'
    },
    { 
      name: '市第一人民医院 (碧湖分院)', distance: '1.2km', hours: '24h 急诊', status: '24h开放', tel: '0571-87654321',
      img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400',
      statusColor: 'text-emerald-600 bg-emerald-50'
    },
  ];

  const handleConsult = (name: string) => {
    if (!userRole) {
      toast.info('请先登录后进行咨询', {
        action: { label: '登录', onClick: () => navigate('/login') }
      });
      return;
    }
    toast.success(`正在连接 ${name} 医生的咨询窗口...`);
  };

  return (
    <div className={`container mx-auto px-4 py-10 max-w-6xl ${isElderlyMode ? 'text-xl' : 'text-base'}`}>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
        <div className="flex items-center gap-4">
          <div className="bg-emerald-500 p-3 rounded-2xl text-white shadow-lg">
            <Stethoscope className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-main-text tracking-tight">医疗服务中心</h1>
            <p className="text-sec-text font-medium mt-1">连接社区优质医疗资源，保障全家健康</p>
          </div>
        </div>
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-weak-text" />
          <Input 
            placeholder="搜索科室、医生名称..." 
            className="pl-10 h-12 bg-white border-border rounded-xl shadow-sm focus-visible:ring-emerald-500"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-4 mb-12">
        <Card className="rounded-2xl border-emerald-100 bg-emerald-50/30 p-6 flex flex-col items-center text-center cursor-pointer hover:bg-emerald-50 group transition-all" onClick={() => toast.success('已发起签约申请')}>
          <UserCheck className="w-8 h-8 text-emerald-600 mb-3 group-hover:scale-110 transition-transform" />
          <span className="font-black text-emerald-800 text-sm">家庭医生签约</span>
        </Card>
        <Card className="rounded-2xl border-blue-100 bg-blue-50/30 p-6 flex flex-col items-center text-center cursor-pointer hover:bg-blue-50 group transition-all" onClick={() => toast.success('急救包申领成功')}>
          <Heart className="w-8 h-8 text-blue-600 mb-3 group-hover:scale-110 transition-transform" />
          <span className="font-black text-blue-800 text-sm">急救包申领</span>
        </Card>
        <Card className="rounded-2xl border-amber-100 bg-amber-50/30 p-6 flex flex-col items-center text-center cursor-pointer hover:bg-amber-50 group transition-all" onClick={() => navigate('/notifications')}>
          <ClipboardCheck className="w-8 h-8 text-amber-600 mb-3 group-hover:scale-110 transition-transform" />
          <span className="font-black text-amber-800 text-sm">综合医疗门诊</span>
        </Card>
      </div>

      {/* Online Doctors */}
      <div id="doctor-list" className="mb-12">
        <h2 className={`font-black text-main-text tracking-tight mb-6 ${isElderlyMode ? 'text-2xl' : 'text-xl'}`}>在线咨询专家</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {doctors.map((doc) => (
            <Card key={doc.id} className="rounded-2xl border-border shadow-md bg-white hover:border-emerald-300 transition-all overflow-hidden group cursor-pointer">
              <CardContent className="p-5 flex flex-col items-center text-center">
                <div className="relative mb-3">
                  <Avatar className="w-16 h-16 border-2 border-white shadow-lg ring-2 ring-muted">
                    <AvatarImage src={doc.avatar} />
                    <AvatarFallback>{doc.name}</AvatarFallback>
                  </Avatar>
                  {doc.online && <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" />}
                </div>
                <h3 className="font-black text-main-text mb-1">{doc.name}</h3>
                <p className="text-[10px] text-weak-text font-bold mb-3">{doc.dept} · {doc.title}</p>
                <Button 
                  size="sm" 
                  className="w-full bg-emerald-600 hover:bg-emerald-700 rounded-xl font-bold gap-1 text-xs h-9"
                  onClick={() => handleConsult(doc.name)}
                >
                  <MessageSquare className="w-3.5 h-3.5" /> 立即咨询
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Remote Consultation CTA */}
      <Card className="rounded-2xl border-none bg-emerald-600 mb-12 text-white shadow-2xl relative overflow-hidden group">
        <CardContent className="p-8">
          <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
          <div className="flex items-center gap-3 mb-3">
            <Video className="w-6 h-6" />
            <h3 className="text-xl font-black">远程名医问诊</h3>
          </div>
          <p className="text-emerald-100 text-sm font-medium mb-6 max-w-lg">
            对接省市级三甲医院专家，为您提供更精准的诊疗意见，无需排队等候。
          </p>
          <Button className="bg-white text-emerald-700 hover:bg-emerald-50 rounded-xl h-12 font-black px-8 shadow-lg">
            预约远程会诊
          </Button>
        </CardContent>
      </Card>

      {/* Hospital List */}
      <div className="mb-12">
        <h2 className={`font-black text-main-text tracking-tight mb-6 ${isElderlyMode ? 'text-2xl' : 'text-xl'}`}>社区医院与卫生室</h2>
        <div className="space-y-4">
          {hospitals.map((h, idx) => (
            <Card key={idx} className="rounded-2xl border-border shadow-md bg-white overflow-hidden group">
              <CardContent className="p-0 flex flex-col sm:flex-row">
                <div className="w-full sm:w-48 h-36 sm:h-auto shrink-0 overflow-hidden">
                  <ImageWithFallback src={h.img} alt={h.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className={`font-black text-main-text ${isElderlyMode ? 'text-xl' : 'text-base'}`}>{h.name}</h4>
                    <Badge className={`rounded-lg border-none font-bold text-[10px] ${h.statusColor}`}>{h.status}</Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-sec-text font-bold mb-4">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-primary" /> 距离 {h.distance}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-primary" /> {h.hours}</span>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" size="sm" className="rounded-xl border-border font-bold text-xs gap-1">
                      <Navigation className="w-3.5 h-3.5" /> 导航
                    </Button>
                    <Button size="sm" className="rounded-xl bg-primary font-bold text-xs gap-1" onClick={() => { window.location.href = `tel:${h.tel}`; toast.success('正在拨号...'); }}>
                      <Phone className="w-3.5 h-3.5" /> 电话咨询
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Appointment Guide + Emergency Process */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Appointment Guide */}
        <Card className="rounded-2xl border-border bg-white shadow-md p-6">
          <h2 className="text-xl font-black text-main-text mb-6">就医预约指南</h2>
          <div className="space-y-6 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-muted">
            {[
              { title: '实名认证', desc: '通过手机号或医保卡验证身份', icon: UserCheck },
              { title: '选择科室', desc: '根据病症搜索对应的专家号源', icon: Search },
              { title: '在线支付', desc: '预缴挂号费，减少现场排队', icon: ClipboardCheck },
              { title: '到院就诊', desc: '凭预约码在自助机取号就医', icon: Hospital },
            ].map((s, idx) => (
              <div key={idx} className="relative flex gap-6 pl-2 group">
                <div className="w-8 h-8 rounded-full bg-white border-2 border-emerald-500 flex items-center justify-center text-emerald-600 font-black shadow-sm group-hover:bg-emerald-500 group-hover:text-white transition-all z-10 shrink-0">
                  <s.icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-black text-main-text text-sm mb-1">{s.title}</h4>
                  <p className="text-xs text-weak-text font-medium">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Emergency Process */}
        <Card className="rounded-2xl border-none bg-gradient-to-br from-emergency to-red-700 text-white shadow-2xl p-6 relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <h2 className="text-xl font-black mb-6 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6" /> 突发情况处理流程
          </h2>
          <div className="space-y-4 relative z-10">
            {[
              { step: 1, title: '评估环境', desc: '确认安全后接近伤者' },
              { step: 2, title: '拨打120', desc: '清晰描述位置与伤情' },
              { step: 3, title: '现场急救', desc: '按培训内容实施救助' },
              { step: 4, title: '等待救援', desc: '持续观察伤者状况' },
            ].map((s) => (
              <div key={s.step} className="flex gap-4 items-start bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/10">
                <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center font-black text-sm shrink-0">{s.step}</div>
                <div>
                  <h4 className="font-bold text-sm">{s.title}</h4>
                  <p className="text-xs text-red-100">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Stats Counter */}
      <Card className="rounded-2xl border-border bg-muted/20 shadow-sm mb-4">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="bg-primary/10 p-3 rounded-xl text-primary">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <span className="text-3xl font-black text-primary">12,482</span>
            <p className="text-xs text-weak-text font-bold">累计服务人次</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
