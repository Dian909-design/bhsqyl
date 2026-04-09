import React, { useState } from 'react';
import { BookOpen, Video, FileText, ChevronRight, Play, Heart, ShieldAlert, Award, Star, Activity, Search, Clock, Users, Flame, Sparkles, Bandage } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { useApp } from '../context/AppContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner';

export default function Knowledge() {
  const { isElderlyMode } = useApp();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const handleLearn = (name: string) => {
    toast.success(`正在为您加载"${name}"的视频教程...`);
  };

  const categories = [
    { id: 'all', label: '全部内容', icon: BookOpen },
    { id: 'training', label: '培训报名', icon: Users },
    { id: 'cpr', label: '心肺复苏 (CPR)', icon: Heart },
    { id: 'choking', label: '气道异物梗阻', icon: Sparkles },
    { id: 'wound', label: '创伤止血', icon: Bandage },
    { id: 'common', label: '常见急症', icon: Activity },
    { id: 'disaster', label: '灾害逃生', icon: Flame },
  ];

  const courses = [
    { 
      id: 1, title: '本周六急救培训：心肺复苏实操课', 
      category: 'training', tag: '培训报名', tagColor: 'bg-emergency text-white',
      img: 'https://images.unsplash.com/photo-1771946428523-dd98df0ca9a6?auto=format&fit=crop&q=80&w=400',
      views: '3.8k', duration: '', hasVideo: false
    },
    { 
      id: 2, title: '成人心肺复苏操作指南 (2025版)', 
      category: 'cpr', tag: '心肺复苏 (CPR)', tagColor: 'bg-primary/10 text-primary',
      img: 'https://images.unsplash.com/photo-1766299892693-2370a8d47e23?auto=format&fit=crop&q=80&w=400',
      views: '12k', duration: '15 min read', hasVideo: true, actionLabel: '立即学习'
    },
    { 
      id: 3, title: '海姆立克急救法：不仅能救别人，也能救自己', 
      category: 'choking', tag: '气道异物', tagColor: 'bg-amber-100 text-amber-700',
      img: 'https://images.unsplash.com/photo-1755718669220-1d635784f960?auto=format&fit=crop&q=80&w=400',
      views: '8.3k', duration: '10:15', hasVideo: true, actionLabel: '立即学习'
    },
    { 
      id: 4, title: '日常生活中常见的擦伤与扭伤处理技巧', 
      category: 'wound', tag: '创伤止血', tagColor: 'bg-blue-100 text-blue-700',
      img: 'https://images.unsplash.com/photo-1758204054683-6e3a7d552bd0?auto=format&fit=crop&q=80&w=400',
      views: '5.2k', duration: '10 min read', hasVideo: true, actionLabel: '立即学习'
    },
    { 
      id: 5, title: '夏季中暑预防与紧急处置方案', 
      category: 'common', tag: '常见急症', tagColor: 'bg-orange-100 text-orange-700',
      img: 'https://images.unsplash.com/photo-1697984391751-7822dc59e505?auto=format&fit=crop&q=80&w=400',
      views: '15k', duration: '08:30 min read', hasVideo: true, actionLabel: '立即学习'
    },
    { 
      id: 6, title: '高层建筑火灾逃生自救指南', 
      category: 'disaster', tag: '灾害逃生', tagColor: 'bg-red-100 text-red-700',
      img: 'https://images.unsplash.com/photo-1770892328898-1fb288456ade?auto=format&fit=crop&q=80&w=400',
      views: '6.9k', duration: '06:45', hasVideo: true, actionLabel: '立即学习'
    },
  ];

  const leaderboard = [
    { rank: 1, name: '用户1234', score: '2,480分' },
    { rank: 2, name: '用户1294', score: '2,480分' },
    { rank: 3, name: '用户3294', score: '2,480分' },
  ];

  const filteredCourses = courses.filter(c => {
    const matchCategory = activeCategory === 'all' || c.category === activeCategory;
    const matchSearch = !searchTerm || c.title.includes(searchTerm);
    return matchCategory && matchSearch;
  });

  return (
    <div className={`container mx-auto px-4 py-10 max-w-6xl ${isElderlyMode ? 'text-xl' : 'text-base'}`}>
      {/* Header */}
      <div className="flex items-center gap-4 mb-10">
        <div className="bg-amber-500 p-3 rounded-2xl text-white shadow-lg">
          <BookOpen className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-main-text tracking-tight">学习急救</h1>
          <p className="text-sec-text font-medium mt-1">掌握急救技能，做社区生命的守护者</p>
        </div>
      </div>

      {/* Main Layout: Sidebar + Content */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Sidebar */}
        <div className="lg:w-64 shrink-0 space-y-6">
          {/* Category Filter */}
          <div>
            <h3 className="font-black text-main-text mb-4">知识分类</h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                    activeCategory === cat.id
                      ? 'bg-emergency text-white font-bold'
                      : 'text-sec-text hover:bg-muted/50 font-medium'
                  }`}
                >
                  <cat.icon className="w-4 h-4 shrink-0" />
                  <span className="text-sm">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Leaderboard */}
          <Card className="rounded-2xl border-border bg-primary/5 border-primary/10 overflow-hidden">
            <CardContent className="p-5">
              <h3 className="font-black text-primary mb-1 flex items-center gap-2">
                <Award className="w-5 h-5" /> 急救达人榜
              </h3>
              <p className="text-[10px] text-primary/60 font-medium mb-4">本周共有 246 名居民参与学习</p>
              <div className="space-y-3">
                {leaderboard.map((item) => (
                  <div key={item.rank} className="flex items-center justify-between p-2 bg-white rounded-lg border border-border">
                    <div className="flex items-center gap-2">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black ${
                        item.rank === 1 ? 'bg-amber-400 text-white' : 
                        item.rank === 2 ? 'bg-gray-300 text-white' : 'bg-amber-700 text-white'
                      }`}>{item.rank}</span>
                      <span className="text-xs font-bold text-main-text">{item.name}</span>
                    </div>
                    <span className="text-xs font-black text-primary">{item.score}</span>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 rounded-xl border-primary/20 text-primary font-bold text-xs h-9">
                参与测试
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Content */}
        <div className="flex-1">
          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-weak-text" />
            <Input 
              placeholder="搜索感兴趣的急救知识..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-11 bg-white border-border rounded-xl focus-visible:ring-primary"
            />
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="rounded-2xl border-border shadow-md bg-white overflow-hidden group hover:shadow-xl transition-all cursor-pointer">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ImageWithFallback 
                    src={course.img} 
                    alt={course.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  {course.hasVideo && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 text-main-text fill-current ml-1" />
                      </div>
                    </div>
                  )}
                  <Badge className={`absolute top-3 left-3 border-none font-bold text-[10px] ${course.tagColor}`}>
                    {course.tag}
                  </Badge>
                </div>
                <CardContent className="p-5">
                  <h3 className={`font-black text-main-text mb-3 line-clamp-2 group-hover:text-primary transition-colors ${isElderlyMode ? 'text-lg' : 'text-sm'}`}>
                    {course.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-[10px] text-weak-text font-bold">
                      <span>{course.views} 学习</span>
                      {course.duration && (
                        <>
                          <span className="w-1 h-1 bg-weak-text rounded-full" />
                          <span>{course.duration}</span>
                        </>
                      )}
                    </div>
                    {course.actionLabel && (
                      <button 
                        onClick={() => handleLearn(course.title)}
                        className="text-primary font-bold text-xs flex items-center gap-1 hover:underline"
                      >
                        {course.actionLabel} <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-20 bg-muted/20 rounded-2xl border border-border">
              <Search className="w-12 h-12 text-weak-text mx-auto mb-4" />
              <p className="font-bold text-main-text mb-1">未找到相关课程</p>
              <p className="text-xs text-weak-text">试试切换分类或修改搜索词</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}