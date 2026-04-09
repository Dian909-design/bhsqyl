import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router';
import { Search, ArrowLeft, Loader2, Hospital, Stethoscope, BookOpen, ShieldAlert } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { motion } from 'motion/react';

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(query);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchParams({ q: searchTerm });
    }
  };

  const results = [
    { id: 1, title: '碧湖社区卫生中心', type: '医院', icon: Hospital, desc: '距离您 300m，提供24小时急诊服务。', link: '/emergency' },
    { id: 2, title: '心肺复苏(CPR)教学视频', type: '知识', icon: BookOpen, desc: '关键时刻救命的急救技能。', link: '/knowledge' },
    { id: 3, title: '张医生 - 在线问诊', type: '医生', icon: Stethoscope, desc: '全科医生，擅长春季传染病防治。', link: '/medical' },
    { id: 4, title: '紧急上报入口', type: '服务', icon: ShieldAlert, desc: '遇到突发情况请立即上报。', link: '/report' },
    { id: 5, title: 'AED自动体外除颤器查询', type: '设备', icon: ShieldAlert, desc: '快速查找社区内最近的AED设备。', link: '/equipment' },
    { id: 6, title: '健康档案管理', type: '服务', icon: Hospital, desc: '查看您的生命体征、就医记录及用药信息。', link: '/health-records' },
    { id: 7, title: '急救知识培训报名', type: '活动', icon: BookOpen, desc: '社区急救培训课程，掌握救命技能。', link: '/knowledge' },
    { id: 8, title: '家庭医生签约', type: '服务', icon: Stethoscope, desc: '专属全科医生，全天候守护家人健康。', link: '/medical' },
  ].filter(r => !query || r.title.includes(query) || r.desc.includes(query) || r.type.includes(query));

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
        <form onSubmit={handleSearch} className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-12 text-lg rounded-full border-2 border-blue-100 focus-visible:ring-blue-500"
            placeholder="搜索急救知识、医院或服务..."
          />
        </form>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          搜索结果：<span className="text-[#2C7DA0]">{query || '全部'}</span>
        </h1>
        <p className="text-gray-500 mt-1">找到 {results.length} 条相关结果</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="w-10 h-10 text-[#2C7DA0] animate-spin" />
          <p className="text-gray-500 font-serif">正在为您搜索中...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {results.length > 0 ? (
            results.map((result, index) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={result.link}>
                  <Card className="hover:shadow-md transition-shadow border-blue-50">
                    <CardContent className="p-6 flex items-start gap-4">
                      <div className="bg-blue-50 p-3 rounded-xl text-[#2C7DA0]">
                        <result.icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                            {result.type}
                          </span>
                          <h3 className="text-lg font-bold text-gray-900">{result.title}</h3>
                        </div>
                        <p className="text-gray-500 font-serif">{result.desc}</p>
                      </div>
                      <Button variant="ghost" size="icon" className="text-gray-300">
                        <ArrowLeft className="w-5 h-5 rotate-180" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">未找到相关结果</h3>
              <p className="text-gray-500 font-serif">尝试换个关键词，或浏览下方推荐内容</p>
              <Link to="/knowledge">
                <Button variant="outline" className="mt-6 border-blue-200 text-[#2C7DA0] font-bold">
                  去学习急救知识
                </Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}