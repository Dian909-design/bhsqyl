import React, { useState } from 'react';
import { 
  Activity, 
  Heart, 
  Thermometer, 
  Droplets, 
  TrendingUp, 
  TrendingDown,
  FileText, 
  Calendar, 
  ChevronRight, 
  Plus,
  Pill,
  AlertCircle,
  User,
  Clock,
  Download,
  Share2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function HealthRecords() {
  const { isElderlyMode, userRole } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'records' | 'medications'>('overview');

  if (!userRole) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <div className="bg-muted p-6 rounded-full mb-6">
          <Activity className="w-16 h-16 text-weak-text" />
        </div>
        <h2 className="text-2xl font-black text-main-text mb-4">请先登录查看健康档案</h2>
        <p className="text-sec-text mb-8 max-w-sm">登录后即可查看和管理您的健康数据、就医记录及用药信息。</p>
        <Button onClick={() => navigate('/login')} className="bg-primary hover:bg-hover-btn px-10 h-14 rounded-2xl font-black shadow-xl shadow-primary/20">
          立即登录
        </Button>
      </div>
    );
  }

  const vitalSigns = [
    { label: '血压', value: '128/82', unit: 'mmHg', icon: Heart, color: 'text-emergency bg-emergency/10', trend: 'up', normal: false },
    { label: '心率', value: '72', unit: 'bpm', icon: Activity, color: 'text-primary bg-primary/10', trend: 'stable', normal: true },
    { label: '体温', value: '36.5', unit: '°C', icon: Thermometer, color: 'text-amber-500 bg-amber-50', trend: 'stable', normal: true },
    { label: '血糖', value: '5.8', unit: 'mmol/L', icon: Droplets, color: 'text-blue-500 bg-blue-50', trend: 'down', normal: true },
  ];

  const medicalRecords = [
    { id: 1, date: '2026-03-28', doctor: '李明 主任医师', dept: '全科医学科', hospital: '碧湖社区卫生中心', diagnosis: '季节性过敏性鼻炎', status: '已完成' },
    { id: 2, date: '2026-02-15', doctor: '王芳 副主任医师', dept: '心血管内科', hospital: '市第一人民医院碧湖分院', diagnosis: '高血压I级 (低危)', status: '随访中' },
    { id: 3, date: '2026-01-10', doctor: '张强 主治医师', dept: '呼吸内科', hospital: '碧湖社区卫生中心', diagnosis: '急性上呼吸道感染', status: '已完成' },
    { id: 4, date: '2025-11-20', doctor: '陈芳 副主任医师', dept: '内分泌科', hospital: '市第一人民医院碧湖分院', diagnosis: '年度体检 (正常)', status: '已完成' },
  ];

  const medications = [
    { name: '氨氯地平片', dosage: '5mg/次', frequency: '每日1次', time: '早餐后', remaining: 18, total: 30, purpose: '降压' },
    { name: '氯雷他定片', dosage: '10mg/次', frequency: '每日1次', time: '睡前', remaining: 5, total: 14, purpose: '抗过敏' },
  ];

  const tabs = [
    { key: 'overview' as const, label: '健康概览' },
    { key: 'records' as const, label: '就医记录' },
    { key: 'medications' as const, label: '用药管理' },
  ];

  return (
    <div className={`container mx-auto px-4 py-10 max-w-6xl ${isElderlyMode ? 'text-xl' : 'text-base'}`}>
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
        <div className="flex items-center gap-4">
          <div className="bg-primary p-3 rounded-2xl text-white shadow-lg">
            <Activity className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-main-text tracking-tight">健康档案</h1>
            <p className="text-sec-text font-medium mt-1">全面管理您的健康数据与就医历史</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl border-border font-bold gap-2 h-10" onClick={() => toast.success('正在导出健康档案 PDF...')}>
            <Download className="w-4 h-4" /> 导出档案
          </Button>
          <Button variant="outline" className="rounded-xl border-border font-bold gap-2 h-10" onClick={() => toast.info('已生成分享链接 (有效期24小时)')}>
            <Share2 className="w-4 h-4" /> 分享给医生
          </Button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-8 bg-muted/30 p-1.5 rounded-2xl border border-border w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all ${
              activeTab === tab.key
                ? 'bg-white text-primary shadow-sm border border-border'
                : 'text-sec-text hover:text-main-text'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-10">
          {/* Personal Info Card */}
          <Card className="rounded-[32px] border-border bg-gradient-to-r from-primary/5 to-transparent overflow-hidden">
            <CardContent className="p-8 flex flex-col md:flex-row items-center gap-8">
              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
                <User className="w-10 h-10" />
              </div>
              <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
                <div>
                  <p className="text-[10px] text-weak-text font-bold uppercase tracking-widest mb-1">姓名</p>
                  <p className="font-black text-main-text">张大伟</p>
                </div>
                <div>
                  <p className="text-[10px] text-weak-text font-bold uppercase tracking-widest mb-1">年龄</p>
                  <p className="font-black text-main-text">62岁</p>
                </div>
                <div>
                  <p className="text-[10px] text-weak-text font-bold uppercase tracking-widest mb-1">血型</p>
                  <p className="font-black text-main-text">A型 Rh+</p>
                </div>
                <div>
                  <p className="text-[10px] text-weak-text font-bold uppercase tracking-widest mb-1">过敏史</p>
                  <p className="font-black text-emergency">青霉素</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vital Signs */}
          <div>
            <div className="flex items-center justify-between mb-6 px-1">
              <h2 className={`font-black text-main-text ${isElderlyMode ? 'text-2xl' : 'text-xl'}`}>生命体征</h2>
              <p className="text-xs text-weak-text font-medium flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> 最近更新: 2026-04-01 08:30
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {vitalSigns.map((vital, idx) => (
                <motion.div key={idx} whileHover={{ y: -3 }}>
                  <Card className={`rounded-2xl border-border shadow-md bg-white overflow-hidden ${!vital.normal ? 'ring-2 ring-emergency/20' : ''}`}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-2.5 rounded-xl ${vital.color}`}>
                          <vital.icon className="w-5 h-5" />
                        </div>
                        {!vital.normal && (
                          <Badge className="bg-emergency/10 text-emergency border-none font-bold text-[10px]">偏高</Badge>
                        )}
                        {vital.trend === 'up' && <TrendingUp className="w-4 h-4 text-emergency" />}
                        {vital.trend === 'down' && <TrendingDown className="w-4 h-4 text-primary" />}
                      </div>
                      <p className="text-[10px] text-weak-text font-bold uppercase tracking-widest mb-1">{vital.label}</p>
                      <div className="flex items-baseline gap-1">
                        <span className={`font-black ${isElderlyMode ? 'text-3xl' : 'text-2xl'} ${!vital.normal ? 'text-emergency' : 'text-main-text'}`}>{vital.value}</span>
                        <span className="text-xs text-weak-text font-medium">{vital.unit}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Health Alerts */}
          <Card className="rounded-2xl border-emergency/20 bg-emergency/5">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="bg-emergency/10 p-3 rounded-xl text-emergency shrink-0">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-black text-emergency mb-1">健康提醒</h3>
                <p className="text-sm text-sec-text leading-relaxed">
                  您的血压近期有升高趋势 (128/82 mmHg)，建议坚持按时服药并减少高盐饮食。下次复查预约时间：2026-04-15，请准时到院。
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Records Tab */}
      {activeTab === 'records' && (
        <div className="space-y-4">
          {medicalRecords.map((record, idx) => (
            <motion.div key={record.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}>
              <Card className="rounded-2xl border-border shadow-md bg-white hover:border-primary/20 transition-all cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-xl text-primary shrink-0">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className={`font-black text-main-text mb-1 group-hover:text-primary transition-colors ${isElderlyMode ? 'text-xl' : 'text-lg'}`}>
                          {record.diagnosis}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-weak-text font-medium">
                          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {record.date}</span>
                          <span>{record.doctor}</span>
                          <span>{record.dept}</span>
                        </div>
                        <p className="text-xs text-sec-text mt-1">{record.hospital}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={`rounded-lg border-none font-bold text-[10px] ${
                        record.status === '已完成' ? 'bg-muted text-sec-text' : 'bg-primary/10 text-primary'
                      }`}>
                        {record.status}
                      </Badge>
                      <ChevronRight className="w-4 h-4 text-weak-text" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Medications Tab */}
      {activeTab === 'medications' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {medications.map((med, idx) => (
              <Card key={idx} className="rounded-2xl border-border shadow-md bg-white overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/10 p-3 rounded-xl text-primary">
                        <Pill className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className={`font-black text-main-text ${isElderlyMode ? 'text-xl' : 'text-lg'}`}>{med.name}</h3>
                        <Badge className="bg-primary/10 text-primary border-none font-bold text-[10px] mt-1">{med.purpose}</Badge>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div>
                      <p className="text-[10px] text-weak-text font-bold uppercase tracking-widest mb-0.5">剂量</p>
                      <p className="text-sm font-bold text-main-text">{med.dosage}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-weak-text font-bold uppercase tracking-widest mb-0.5">频次</p>
                      <p className="text-sm font-bold text-main-text">{med.frequency}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-weak-text font-bold uppercase tracking-widest mb-0.5">服用时间</p>
                      <p className="text-sm font-bold text-main-text">{med.time}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-sec-text">剩余用量</span>
                      <span className={`font-black ${med.remaining <= 7 ? 'text-emergency' : 'text-primary'}`}>
                        {med.remaining} / {med.total} 天
                      </span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${med.remaining <= 7 ? 'bg-emergency' : 'bg-primary'}`}
                        style={{ width: `${(med.remaining / med.total) * 100}%` }}
                      />
                    </div>
                    {med.remaining <= 7 && (
                      <p className="text-[10px] text-emergency font-bold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> 药量不足，请及时续方
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="rounded-2xl border-dashed border-2 border-border bg-muted/10 hover:border-primary/30 transition-all cursor-pointer group">
            <CardContent className="p-10 flex flex-col items-center justify-center text-center">
              <div className="bg-muted/50 p-4 rounded-2xl text-weak-text group-hover:text-primary group-hover:bg-primary/10 transition-all mb-4">
                <Plus className="w-8 h-8" />
              </div>
              <p className="font-black text-sec-text group-hover:text-primary transition-colors">添加用药记录</p>
              <p className="text-xs text-weak-text mt-1">支持手动添加或拍照识别处方单</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
