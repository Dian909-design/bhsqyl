import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { 
  Search, 
  MapPin, 
  Sun, 
  Accessibility, 
  Bell, 
  Menu, 
  X,
  ShieldAlert,
  Globe,
  User,
  LogOut,
  RefreshCw,
  Navigation,
  Check
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useApp } from '../context/AppContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [currentLocation, setCurrentLocation] = useState('碧湖新城社区·1号门');
  const [customLocation, setCustomLocation] = useState('');
  const { isElderlyMode, toggleElderlyMode, language, setLanguage, userRole, setUserRole } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const locations = [
    '碧湖新城社区·1号门',
    '碧湖新城社区·2号门',
    '碧湖新城社区·中心广场',
    '碧湖新城社区·物业服务中心',
    '碧湖新城社区·南门',
  ];

  const translations = {
    'zh-CN': {
      title: '碧湖社区紧急医疗服务平台',
      location: '碧湖新城',
      search: '搜索内容...',
      weather: '22°C 晴',
      elderlyMode: '老年模式',
      standardMode: '标准模式',
      nav: {
        home: '首页',
        emergency: '紧急急救',
        medical: '医疗服务',
        knowledge: '急救知识',
        report: '紧急上报',
        profile: '个人中心'
      }
    },
    'zh-TW': {
      title: '碧湖社區緊急醫療服務平台',
      location: '碧湖新城',
      search: '搜索內容...',
      weather: '22°C 晴',
      elderlyMode: '老年模式',
      standardMode: '標準模式',
      nav: {
        home: '首頁',
        emergency: '緊急急救',
        medical: '醫療服務',
        knowledge: '急救知識',
        report: '緊急上報',
        profile: '個人中心'
      }
    },
    'en': {
      title: 'Bihu Emergency Platform',
      location: 'Bihu New Town',
      search: 'Search...',
      weather: '22°C Sunny',
      elderlyMode: 'Elderly Mode',
      standardMode: 'Standard Mode',
      nav: {
        home: 'Home',
        emergency: 'Emergency',
        medical: 'Medical',
        knowledge: 'Knowledge',
        report: 'Report',
        profile: 'Profile'
      }
    }
  };

  const t = translations[language];

  const handleLogout = () => {
    setUserRole(null);
    toast.success('已安全退出');
    navigate('/login');
  };

  const handleLocationToggle = () => {
    setShowLocationModal(true);
  };

  const selectLocation = (loc: string) => {
    setCurrentLocation(loc);
    setShowLocationModal(false);
    toast.success(`已切换定位至：${loc}`);
  };

  const handleCustomLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (customLocation.trim()) {
      setCurrentLocation(customLocation.trim());
      setShowLocationModal(false);
      setCustomLocation('');
      toast.success(`已手动定位至：${customLocation.trim()}`);
    }
  };

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search-results?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border shadow-sm">
      {/* Main Header Row */}
      <div className="container mx-auto px-4 md:px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Logo & Location */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
              <motion.div 
                whileHover={{ rotate: 10 }}
                className="bg-emergency p-1.5 rounded-lg text-white shadow-lg"
              >
                <ShieldAlert className="w-6 h-6 md:w-7 md:h-7" />
              </motion.div>
              <h1 className={`font-extrabold tracking-tight text-main-text ${isElderlyMode ? 'text-xl md:text-2xl' : 'text-base md:text-lg'}`}>
                {t.title}
              </h1>
            </Link>

            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full border border-border group transition-all hover:bg-muted cursor-pointer" onClick={handleLocationToggle}>
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-bold text-sec-text">{currentLocation}</span>
              <RefreshCw className="w-3 h-3 ml-1 text-weak-text group-hover:text-primary transition-all" />
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            <Button 
              variant={isElderlyMode ? "default" : "outline"} 
              size="sm"
              onClick={toggleElderlyMode}
              className={`rounded-full gap-2 font-bold transition-all h-10 hidden md:flex ${
                isElderlyMode 
                ? 'bg-emergency hover:bg-emergency/90 text-white' 
                : 'border-border text-sec-text'
              }`}
            >
              <Accessibility className="w-4 h-4" />
              <span>{isElderlyMode ? t.standardMode : t.elderlyMode}</span>
            </Button>

            {userRole ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 border border-border">
                    <div className="bg-primary/10 w-full h-full flex items-center justify-center text-primary">
                      <User className="w-5 h-5" />
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 mt-1 p-1">
                  <DropdownMenuItem onClick={() => navigate('/profile')} className="rounded-lg cursor-pointer">
                    <User className="w-4 h-4 mr-2" /> 个人资料
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="rounded-lg text-emergency cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" /> 退出登录
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/login">
                <Button className="rounded-full font-bold h-10 px-6 bg-primary hover:bg-hover-btn transition-all text-xs">
                  {language === 'en' ? 'Login' : '登录 / 注册'}
                </Button>
              </Link>
            )}

            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden h-10 w-10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Second Row: Search (Desktop Only) */}
        <div className="hidden md:flex justify-end mt-2">
          <form onSubmit={handleSearch} className="relative w-full max-w-[320px] flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-weak-text" />
              <Input 
                placeholder={t.search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`pl-9 pr-3 h-10 bg-muted/30 border-border rounded-full focus-visible:ring-primary text-xs ${isElderlyMode ? 'text-base' : ''}`}
              />
            </div>
            <Button type="submit" size="sm" className="h-10 px-6 rounded-full bg-primary hover:bg-hover-btn font-black text-xs">
              搜索
            </Button>
          </form>
        </div>
      </div>

      {/* Navigation - Center */}
      <nav className="hidden md:block bg-white border-t border-border">
        <div className="container mx-auto px-6">
          <ul className="flex justify-center gap-10">
            {[
              { name: t.nav.home, path: '/' },
              { name: t.nav.emergency, path: '/emergency' },
              { name: t.nav.medical, path: '/medical' },
              { name: t.nav.knowledge, path: '/knowledge' },
              { name: t.nav.report, path: '/report' },
              { name: t.nav.profile, path: '/profile' },
            ].map((item) => (
              <li key={item.path}>
                <Link 
                  to={item.path}
                  className={`block py-4 px-1 text-sm font-bold border-b-2 transition-all ${
                    location.pathname === item.path 
                    ? 'border-primary text-primary' 
                    : 'border-transparent text-sec-text hover:text-primary'
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-border overflow-hidden"
          >
            <div className="p-4 space-y-4">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-weak-text" />
                <Input 
                  placeholder={t.search}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-12 bg-muted/50 border-border rounded-xl"
                />
              </form>
              <ul className="space-y-1">
                {[
                  { name: t.nav.home, path: '/' },
                  { name: t.nav.emergency, path: '/emergency' },
                  { name: t.nav.medical, path: '/medical' },
                  { name: t.nav.knowledge, path: '/knowledge' },
                  { name: t.nav.report, path: '/report' },
                  { name: t.nav.profile, path: '/profile' },
                ].map((item) => (
                  <li key={item.path}>
                    <Link 
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`block p-4 rounded-lg font-bold ${
                        location.pathname === item.path 
                        ? 'bg-primary/5 text-primary' 
                        : 'text-main-text'
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              {/* Mobile Elderly Mode Toggle */}
              <div className="pt-4 border-t border-border">
                <Button 
                  variant={isElderlyMode ? "default" : "outline"}
                  onClick={toggleElderlyMode}
                  className={`w-full rounded-xl gap-2 font-bold h-12 ${
                    isElderlyMode 
                    ? 'bg-emergency hover:bg-emergency/90 text-white' 
                    : 'border-border text-sec-text'
                  }`}
                >
                  <Accessibility className="w-5 h-5" />
                  {isElderlyMode ? t.standardMode : t.elderlyMode}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Dialog open={showLocationModal} onOpenChange={setShowLocationModal}>
        <DialogContent className="rounded-3xl p-6 md:p-8 max-w-md bg-white border-none shadow-2xl">
          <DialogHeader>
            <DialogTitle className={`font-black text-main-text ${isElderlyMode ? 'text-2xl' : 'text-xl'}`}>切换服务地点</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-3">
              <label className={`font-bold text-sec-text block ${isElderlyMode ? 'text-lg' : 'text-sm'}`}>推荐地点</label>
              <div className="grid grid-cols-1 gap-2">
                {locations.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => selectLocation(loc)}
                    className={`flex items-center justify-between p-4 rounded-xl border transition-all text-left group ${
                      currentLocation === loc
                        ? 'border-primary bg-primary/5 text-primary shadow-sm'
                        : 'border-border hover:border-primary/50 hover:bg-muted/30 text-main-text shadow-none'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className={`w-4 h-4 ${currentLocation === loc ? 'text-primary' : 'text-weak-text group-hover:text-primary'}`} />
                      <span className="font-bold">{loc}</span>
                    </div>
                    {currentLocation === loc && <Check className="w-5 h-5" />}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="space-y-3 pt-4 border-t border-border">
              <label className={`font-bold text-sec-text block ${isElderlyMode ? 'text-lg' : 'text-sm'}`}>手动输入</label>
              <form onSubmit={handleCustomLocation} className="flex gap-2">
                <Input
                  placeholder="请输入您的具体位置..."
                  value={customLocation}
                  onChange={(e) => setCustomLocation(e.target.value)}
                  className={`flex-1 rounded-xl h-12 border-border focus-visible:ring-primary ${isElderlyMode ? 'text-lg' : 'text-sm'}`}
                />
                <Button type="submit" className="rounded-xl h-12 bg-primary hover:bg-hover-btn font-black px-6">
                  确定
                </Button>
              </form>
            </div>
          </div>
          <DialogFooter className="mt-8 flex gap-2">
            <Button
              variant="outline"
              className="flex-1 h-12 rounded-xl border-border font-bold text-sec-text"
              onClick={() => setShowLocationModal(false)}
            >
              取消
            </Button>
            <Button
              className="flex-1 h-12 rounded-xl bg-primary hover:bg-hover-btn font-black"
              onClick={() => {
                toast.success('已应用当前定位');
                setShowLocationModal(false);
              }}
            >
              确认
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </header>
  );
}
