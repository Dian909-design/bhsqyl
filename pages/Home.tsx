import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import Slider from 'react-slick';
import { 
  ShieldAlert, 
  MapPin, 
  BookOpen, 
  Stethoscope, 
  PlusCircle, 
  ChevronRight, 
  ClipboardCheck, 
  Users, 
  Heart, 
  BellRing, 
  HelpCircle,
  Clock,
  Navigation,
  ArrowRight,
  ArrowUp,
  Phone,
  ChevronDown,
  ArrowRightCircle,
  FileText,
  User,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Info
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

// SVGs and Images from Figma imports (simulated based on requirements)
import svgPaths from "../imports/svg-on8vngua75";

export default function Home() {
  const navigate = useNavigate();
  const { isElderlyMode, userRole } = useApp();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [sosCountdown, setSosCountdown] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let timer: any;
    if (sosCountdown !== null && sosCountdown > 0) {
      timer = setInterval(() => {
        setSosCountdown(prev => (prev !== null ? prev - 1 : null));
      }, 1000);
    } else if (sosCountdown === 0) {
      toast.error('救援力量已确认位置，请保持通话！');
      setSosCountdown(null);
    }
    return () => clearInterval(timer);
  }, [sosCountdown]);

  const handleSOS = () => {
    if (!userRole) {
      const confirmCall = window.confirm('您当前处于游客模式，是否立即拨打 120 紧急呼救？');
      if (confirmCall) {
        toast.error('正在拨打 120...');
        setSosCountdown(240);
      }
    } else {
      navigate('/emergency');
    }
  };

  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    dotsClass: "slick-dots custom-dots bottom-8"
  };

  const banners = [
    { 
      title: 'AED设备地图上线', 
      desc: '社区15个点位，快速查询救命设备。已覆盖所有公共走廊与大厅。', 
      img: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200',
      tag: '最新上线',
      path: '/equipment'
    },
    { 
      title: '急救培训报名开启', 
      desc: '掌握技能，关键时刻救人一命。本周六上午10点在社区活动中心举行。', 
      img: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=1200',
      tag: '社区活动',
      path: '/notifications'
    }
  ];

  const quickServices = [
    { name: '急救设施查询', icon: Zap, desc: '快速查找周边AED与急救点', path: '/equipment', color: 'bg-blue-50 text-blue-500' },
    { name: '学习急救', icon: BookOpen, desc: '权威科普与实操技能培训', path: '/knowledge', color: 'bg-orange-50 text-orange-500' },
    { name: '在线问诊', icon: Stethoscope, desc: '家庭医生为您提供健康指导', path: '/medical', color: 'bg-emerald-50 text-emerald-500' },
    { name: '个人档案', icon: User, desc: '管理您的健康数据与就医史', path: '/profile', color: 'bg-purple-50 text-purple-500' },
  ];

  const featuredServices = [
    { name: '家庭医生签约', icon: ShieldCheck, desc: '专属医生对接，全天候守护' },
    { name: '急救包申领', icon: Heart, desc: '居民免费申领应急物资包' },
    { name: '志愿者招募', icon: Users, desc: '传递爱心，加入社区应急队' },
    { name: '急救培训', icon: ClipboardCheck, desc: '专业持证培训，守护生命' },
  ];

  const news = [
    { title: '碧湖新城社区第二季度急救讲座通知', date: '2026-04-01', tag: '公告', color: 'bg-blue-100 text-blue-600' },
    { title: '春季过敏性鼻炎预防与治疗建议', date: '2026-03-29', tag: '科普', color: 'bg-emerald-100 text-emerald-600' },
    { title: '关于新增3处AED点位的公示', date: '2026-03-25', tag: '便民', color: 'bg-orange-100 text-orange-600' },
  ];

  const hospitals = [
    { name: '碧湖新城社区卫生服务中心', distance: '0.3km', tel: '0571-12345678', img: 'https://images.unsplash.com/photo-1769147555720-71fc71bfc216?auto=format&fit=crop&q=80&w=400', tag: '推荐机构' },
    { name: '市第一人民医院碧湖分院', distance: '1.2km', tel: '0571-87654321', img: 'https://images.unsplash.com/photo-1766299892693-2370a8d47e23?auto=format&fit=crop&q=80&w=400', tag: '三甲医院' },
    { name: '碧湖新城区红十字医院', distance: '2.1km', tel: '0571-55556666', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400', tag: '综合医院' },
  ];

  const faqs = [
    { q: '如何申领社区AED监督管理员权限？', a: '居民可前往社区服务中心提交申请，经过专业培训并获得证书后即可获得管理权限。' },
    { q: '家庭医生签约的服务费收费吗？', a: '基础签约服务是免费的，部分个性化上门服务可能涉及少量材料费，详见服务手册。' },
    { q: '急救培训证书全城通用吗？', a: '是的，我们发放的是红十字会认证证书，全国通用，有效期为3年。' },
    { q: '紧急上报后多久会有响应？', a: '系统会自动推送到最近的志愿者和物业，通常在3-5分钟内会有人员响应。' },
  ];

  return (
    <div className={`min-h-screen bg-[#F8FAFC] pb-24 ${isElderlyMode ? 'text-xl' : 'text-base'}`}>
      
      {/* Banner Carousel */}
      <section className="relative h-[320px] md:h-[450px] overflow-hidden">
        <Slider {...carouselSettings}>
          {banners.map((banner, index) => (
            <div key={index} className="relative h-[320px] md:h-[450px]">
              <ImageWithFallback src={banner.img} alt={banner.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex items-center px-6 md:px-20">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl text-white">
                  <span className="inline-block px-3 py-1 bg-primary rounded-md text-xs font-black mb-4 uppercase tracking-widest">{banner.tag}</span>
                  <h2 className={`font-black mb-4 leading-tight ${isElderlyMode ? 'text-4xl' : 'text-3xl md:text-5xl'}`}>{banner.title}</h2>
                  <p className={`text-slate-200 mb-8 opacity-90 font-medium ${isElderlyMode ? 'text-xl' : 'text-sm md:text-lg'}`}>{banner.desc}</p>
                  <Button onClick={() => navigate(banner.path)} className="bg-white text-primary hover:bg-slate-100 font-black px-8 py-6 rounded-xl shadow-lg">
                    立即了解 <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              </div>
            </div>
          ))}
        </Slider>
        
        {/* SOS Countdown Overlay */}
        {sosCountdown !== null && (
          <div className="absolute top-10 right-10 z-20">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-2xl border-2 border-emergency flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-emergency/10 rounded-full flex items-center justify-center text-emergency animate-pulse">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <p className="text-emergency font-black text-sm">紧急呼救响应中</p>
                <p className="text-emergency font-black text-2xl tabular-nums">
                  {Math.floor(sosCountdown / 60)}:{(sosCountdown % 60).toString().padStart(2, '0')}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </section>

      {/* Quick Entry Cards */}
      <section className="container mx-auto px-6 -mt-16 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {quickServices.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -8 }}
              onClick={() => navigate(service.path)}
              className="bg-white p-8 rounded-[32px] shadow-xl border border-white cursor-pointer flex flex-col items-center text-center transition-all hover:shadow-2xl"
            >
              <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center mb-6 ${service.color}`}>
                <service.icon className="w-8 h-8" strokeWidth={2.5} />
              </div>
              <h3 className={`font-black text-main-text mb-2 ${isElderlyMode ? 'text-2xl' : 'text-lg'}`}>{service.name}</h3>
              <p className={`text-weak-text font-medium leading-relaxed ${isElderlyMode ? 'text-lg' : 'text-xs'}`}>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Real-time Status Card */}
      <section className="container mx-auto px-6 mt-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-[32px] p-8 shadow-lg border border-slate-100 flex flex-col md:flex-row items-center gap-8"
        >
          <div className="w-20 h-20 bg-primary/10 rounded-[24px] flex items-center justify-center text-primary shrink-0">
            <div className="relative">
              <ClipboardCheck className="w-10 h-10" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-emergency rounded-full border-2 border-white animate-bounce" />
            </div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className={`font-black text-main-text mb-2 ${isElderlyMode ? 'text-2xl' : 'text-xl'}`}>实时上报进度</h3>
            <p className={`text-sec-text font-medium ${isElderlyMode ? 'text-lg' : 'text-sm'}`}>您有 2 条紧急上报正在处理中，点击查看详情</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center md:text-right">
              <p className="text-weak-text text-xs font-bold mb-1 uppercase tracking-wider">最近更新</p>
              <p className="text-primary font-black">15分钟前</p>
            </div>
            <Button variant="ghost" className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 hover:text-primary transition-all" onClick={() => navigate('/report')}>
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Featured Services Grid */}
      <section className="container mx-auto px-6 mt-20">
        <div className="flex flex-col gap-1 mb-10">
          <h2 className={`font-black text-main-text tracking-tight ${isElderlyMode ? 'text-3xl' : 'text-2xl'}`}>特色服务</h2>
          <div className="w-12 h-1.5 bg-primary rounded-full" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredServices.map((service, idx) => (
            <Card key={idx} className="rounded-[28px] border-none shadow-md hover:shadow-xl transition-all cursor-pointer group bg-white overflow-hidden">
              <CardContent className="p-8 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-primary/5 rounded-[20px] flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all mb-6">
                  {idx === 0 && <ShieldCheck className="w-8 h-8" />}
                  {idx === 1 && <Heart className="w-8 h-8" />}
                  {idx === 2 && <Users className="w-8 h-8" />}
                  {idx === 3 && <ClipboardCheck className="w-8 h-8" />}
                </div>
                <h4 className={`font-black text-main-text mb-3 ${isElderlyMode ? 'text-2xl' : 'text-lg'}`}>{service.name}</h4>
                <p className={`text-sec-text font-medium leading-relaxed ${isElderlyMode ? 'text-lg' : 'text-sm'}`}>{service.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Emergency News List */}
      <section className="container mx-auto px-6 mt-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className={`font-black text-main-text tracking-tight ${isElderlyMode ? 'text-3xl' : 'text-2xl'}`}>急救资讯</h2>
            <p className={`text-weak-text mt-2 font-medium ${isElderlyMode ? 'text-xl' : 'text-sm'}`}>掌握第一手医疗动态与科普</p>
          </div>
          <Button variant="ghost" onClick={() => navigate('/notifications')} className="text-primary font-black hover:bg-primary/5 rounded-xl group">
            更多动态 <ChevronRight className="ml-1 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
        <div className="space-y-4">
          {news.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ x: 8 }}
              className="bg-white p-6 rounded-[24px] shadow-sm hover:shadow-md border border-slate-100 flex items-center justify-between cursor-pointer group transition-all"
              onClick={() => navigate('/notifications')}
            >
              <div className="flex items-center gap-6">
                <span className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${item.color}`}>
                  {item.tag}
                </span>
                <h4 className={`font-bold text-main-text line-clamp-1 group-hover:text-primary transition-colors ${isElderlyMode ? 'text-2xl' : 'text-base'}`}>
                  {item.title}
                </h4>
              </div>
              <span className="text-weak-text text-xs font-bold tabular-nums ml-4">{item.date}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Medical Points Grid */}
      <section className="container mx-auto px-6 mt-20">
        <div className="flex justify-between items-end mb-10">
          <h2 className={`font-black text-main-text tracking-tight ${isElderlyMode ? 'text-3xl' : 'text-2xl'}`}>周边医疗网点</h2>
          <Button variant="ghost" onClick={() => navigate('/medical')} className="text-weak-text font-bold text-xs tracking-widest uppercase">
            地图模式
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hospitals.map((hospital, idx) => (
            <Card key={idx} className="rounded-[32px] border-none shadow-lg bg-white overflow-hidden group hover:shadow-2xl transition-all duration-500">
              <div className="h-56 relative overflow-hidden">
                <ImageWithFallback src={hospital.img} alt={hospital.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-black text-emergency shadow-sm">
                  {hospital.tag}
                </div>
              </div>
              <CardContent className="p-8">
                <h4 className={`font-black text-main-text mb-4 ${isElderlyMode ? 'text-2xl' : 'text-xl'}`}>{hospital.name}</h4>
                <div className="flex items-center justify-between text-sec-text font-bold mb-8">
                  <div className="flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-primary" />
                    <span className="text-xs uppercase tracking-tighter">距离 {hospital.distance}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary" />
                    <span className="text-xs uppercase tracking-tighter">{hospital.tel}</span>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1 rounded-2xl border-slate-200 font-black h-12 text-sm" onClick={() => toast.info('路径规划中...')}>
                    地图导航
                  </Button>
                  <Button className="flex-1 rounded-2xl bg-primary hover:bg-hover-btn font-black h-12 text-sm">
                    电话咨询
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="container mx-auto px-6 mt-24">
        <div className="bg-white rounded-[48px] p-10 md:p-16 shadow-xl border border-slate-50">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
              <HelpCircle className="w-6 h-6" strokeWidth={3} />
            </div>
            <h2 className={`font-black text-main-text tracking-tight ${isElderlyMode ? 'text-4xl' : 'text-3xl'}`}>常见问题解答</h2>
          </div>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="border-none bg-slate-50/50 rounded-[24px] px-8 py-2 overflow-hidden hover:bg-slate-50 transition-colors">
                <AccordionTrigger className={`font-black text-left hover:no-underline text-main-text py-6 ${isElderlyMode ? 'text-2xl' : 'text-lg'}`}>
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className={`text-sec-text leading-relaxed pb-8 ${isElderlyMode ? 'text-xl' : 'text-base'}`}>
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* SOS Button Floating */}
      <motion.div 
        className="fixed bottom-10 right-10 z-50 group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <button
          onClick={handleSOS}
          className="w-24 h-24 md:w-28 md:h-28 bg-emergency text-white rounded-full shadow-[0_25px_60px_-15px_rgba(230,57,70,0.6)] flex flex-col items-center justify-center ring-12 ring-emergency/5 group-hover:ring-emergency/10 transition-all animate-pulse-blink"
        >
          <div className="relative">
            <ShieldAlert className="w-12 h-12 md:w-14 md:h-14 mb-1" />
            <div className="absolute inset-0 bg-white/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="text-[10px] md:text-xs font-black tracking-widest uppercase">一键求救</span>
        </button>
      </motion.div>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-10 left-10 z-40 w-16 h-16 bg-white border border-slate-100 rounded-full shadow-2xl flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all group"
          >
            <ArrowUp className="w-7 h-7 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse-blink {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(230, 57, 70, 0.4); }
          70% { transform: scale(1.05); box-shadow: 0 0 0 30px rgba(230, 57, 70, 0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(230, 57, 70, 0); }
        }
        .animate-pulse-blink {
          animation: pulse-blink 2s infinite cubic-bezier(0.4, 0, 0.6, 1);
        }
        .custom-dots li button:before {
          font-size: 12px;
          color: white;
          opacity: 0.5;
        }
        .custom-dots li.slick-active button:before {
          color: white;
          opacity: 1;
        }
      `}} />

    </div>
  );
}
