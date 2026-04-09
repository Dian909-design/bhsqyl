import React, { useState, useEffect } from 'react';
import { 
  PlusCircle, 
  MapPin, 
  Camera, 
  AlertTriangle, 
  History, 
  BellRing, 
  Users, 
  Phone, 
  CheckCircle2, 
  Clock, 
  Navigation,
  Loader2,
  Trash2,
  ChevronRight,
  Activity,
  Flame,
  X,
  ShieldAlert
} from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

export default function Report() {
  const { isElderlyMode } = useApp();
  const [isLocating, setIsLocating] = useState(false);
  const [location, setLocation] = useState('');
  const [eventType, setEventType] = useState('illness');
  const [urgency, setUrgency] = useState('urgent');
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [description, setDescription] = useState('');

  const eventTypes = [
    { id: 'illness', label: '突发疾病', icon: Activity, color: 'text-primary bg-primary/10' },
    { id: 'accident', label: '意外伤害', icon: AlertTriangle, color: 'text-orange-500 bg-orange-50' },
    { id: 'fire', label: '火警险情', icon: Flame, color: 'text-emergency bg-emergency/10' },
    { id: 'other', label: '其他求助', icon: ShieldAlert, color: 'text-blue-500 bg-blue-50' },
  ];

  const handleLocate = () => {
    setIsLocating(true);
    setTimeout(() => {
      setLocation('碧湖新城社区 · 3号楼北侧入口');
      setIsLocating(false);
      toast.success('自动定位成功');
    }, 1500);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImages([...images, event.target.result as string]);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (!location) {
      toast.error('请填写事发地点');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('上报成功！救援力量已出动', {
        description: '值班医生及最近的社区志愿者已收到您的求助，请保持电话通畅。',
        duration: 5000,
      });
      setLocation('');
      setDescription('');
      setImages([]);
    }, 2000);
  };

  return (
    <div className={`container mx-auto px-4 py-10 max-w-5xl ${isElderlyMode ? 'text-xl' : 'text-base'}`}>
      <div className="flex flex-col md:flex-row items-center gap-6 mb-12">
        <motion.div 
          initial={{ rotate: -10 }}
          animate={{ rotate: 0 }}
          className="bg-emergency p-4 rounded-3xl text-white shadow-xl shadow-emergency/20"
        >
          <ShieldAlert className="w-10 h-10 md:w-12 md:h-12" />
        </motion.div>
        <div className="text-center md:text-left">
          <h1 className={`font-black tracking-tight text-main-text ${isElderlyMode ? 'text-4xl' : 'text-3xl md:text-4xl'}`}>紧急上报中心</h1>
          <p className="text-sec-text font-medium mt-1">一键触达社区救援体系，生命安全高于一切</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <Card className="rounded-[40px] border-border shadow-2xl shadow-slate-200/50 overflow-hidden">
            <CardHeader className="bg-muted/30 border-b border-border p-8">
              <CardTitle className="text-2xl font-black text-main-text">事件上报表单</CardTitle>
              <CardDescription className="text-sec-text font-medium">请务必填写真实有效的现场信息</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              {/* Type Selection */}
              <div className="space-y-4">
                <Label className="text-lg font-bold text-main-text flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-primary rounded-full" /> 1. 事件类型选择
                </Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {eventTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setEventType(type.id)}
                      className={`p-5 rounded-3xl border-2 transition-all flex flex-col items-center gap-3 group ${
                        eventType === type.id 
                        ? 'border-primary bg-primary/5 ring-4 ring-primary/10' 
                        : 'border-border bg-white hover:border-primary/30'
                      }`}
                    >
                      <div className={`p-3 rounded-2xl transition-transform group-hover:scale-110 ${type.color}`}>
                        <type.icon className="w-6 h-6" />
                      </div>
                      <span className={`font-black text-sm ${eventType === type.id ? 'text-primary' : 'text-sec-text'}`}>{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-lg font-bold text-main-text flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-primary rounded-full" /> 2. 事发地点
                  </Label>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-primary gap-1.5 font-bold hover:bg-primary/5 rounded-full px-4"
                    onClick={handleLocate}
                    disabled={isLocating}
                  >
                    {isLocating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4" />}
                    一键精准定位
                  </Button>
                </div>
                <Input 
                  placeholder="请输入详细门牌号或地标描述..." 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={`border-border bg-muted/20 rounded-2xl focus-visible:ring-primary ${isElderlyMode ? 'h-16 text-xl' : 'h-14'}`}
                />
              </div>

              {/* Details */}
              <div className="space-y-4">
                <Label className="text-lg font-bold text-main-text flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-primary rounded-full" /> 3. 详细描述 (可选)
                </Label>
                <Textarea 
                  placeholder="请简单描述伤者人数、意识情况等关键信息..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={`border-border bg-muted/20 rounded-2xl focus-visible:ring-primary min-h-[120px] resize-none ${isElderlyMode ? 'text-xl' : 'text-base'}`}
                />
              </div>

              {/* Photos */}
              <div className="space-y-4">
                <Label className="text-lg font-bold text-main-text flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-primary rounded-full" /> 4. 现场图片
                </Label>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                  {images.map((img, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative aspect-square rounded-2xl overflow-hidden group border border-border"
                    >
                      <img src={img} alt="Uploaded" className="w-full h-full object-cover" />
                      <button 
                        onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                        className="absolute top-2 right-2 bg-black/60 p-2 rounded-full text-white hover:bg-emergency transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </motion.div>
                  ))}
                  {images.length < 4 && (
                    <label className="aspect-square rounded-2xl border-2 border-dashed border-border bg-muted/10 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-primary hover:bg-primary/5 transition-all group">
                      <Camera className="w-8 h-8 text-weak-text group-hover:text-primary transition-colors" />
                      <span className="text-[10px] font-black text-weak-text group-hover:text-primary uppercase tracking-widest">拍摄照片</span>
                      <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                    </label>
                  )}
                </div>
              </div>

              {/* Urgency */}
              <div className="space-y-4">
                <Label className="text-lg font-bold text-main-text flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-primary rounded-full" /> 5. 紧急程度
                </Label>
                <RadioGroup defaultValue="urgent" onValueChange={setUrgency} className="flex flex-col md:flex-row gap-6 p-4 bg-muted/20 rounded-3xl border border-border">
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="general" id="general" className="border-border" />
                    <Label htmlFor="general" className="font-bold text-sec-text">一般</Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="urgent" id="urgent" className="border-orange-500 text-orange-500" />
                    <Label htmlFor="urgent" className="font-black text-orange-600">紧急</Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RadioGroupItem value="critical" id="critical" className="border-emergency text-emergency" />
                    <Label htmlFor="critical" className="font-black text-emergency">危及生命</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="pt-6">
                <Button 
                  className={`w-full rounded-2xl bg-emergency hover:bg-emergency/90 text-white font-black shadow-2xl shadow-emergency/20 transition-all active:scale-[0.98] ${isElderlyMode ? 'h-20 text-2xl' : 'h-16 text-lg'}`}
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <><Loader2 className="mr-3 h-6 w-6 animate-spin" /> 正在上报...</>
                  ) : (
                    '提交紧急上报'
                  )}
                </Button>
                <p className="text-center text-[10px] text-weak-text font-bold mt-4 uppercase tracking-[0.2em]">提交后将立即同步至碧湖社区调度中心</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          {/* Rescue Coordination */}
          <Card className="rounded-[32px] border-border bg-primary/5 border-primary/10 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-xl font-black text-primary flex items-center gap-2">
                <Users className="w-6 h-6" /> 救援力量联动
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-border">
                <div className="bg-primary/10 p-3 rounded-xl text-primary font-black">12</div>
                <div className="text-xs font-bold text-main-text">名专业志愿者在线</div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-border">
                <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600 font-black">3</div>
                <div className="text-xs font-bold text-main-text">名社区医生值班中</div>
              </div>
              <div className="pt-4 border-t border-primary/10">
                <p className="text-xs text-primary font-medium leading-relaxed italic">
                  "碧湖社区联动体系承诺：有效上报后平均到场时间小于3分钟，全程定位保障生命通道。"
                </p>
              </div>
            </CardContent>
          </Card>

          {/* History Preview */}
          <Card className="rounded-[32px] border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-black text-main-text">上报历史</CardTitle>
              <Link to="/profile?tab=reports" className="text-xs font-bold text-primary hover:underline">查看全部</Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { type: '突发疾病', time: '1周前', status: '已完成', color: 'bg-green-100 text-green-700' },
                { type: '意外伤害', time: '1个月前', status: '已存档', color: 'bg-gray-100 text-gray-600' }
              ].map((h, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-muted/20 rounded-2xl border border-border">
                  <div className="flex flex-col">
                    <span className="font-bold text-sm text-main-text">{h.type}</span>
                    <span className="text-[10px] text-weak-text font-medium">{h.time}</span>
                  </div>
                  <Badge className={`rounded-lg border-none font-bold text-[10px] ${h.color}`}>{h.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Emergency Contacts Quick Call */}
          <Card className="rounded-[32px] border-emergency/20 bg-emergency/5 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg font-black text-emergency">紧急联系人</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-emergency/10 group hover:border-emergency transition-all">
                <div className="flex flex-col text-left">
                  <span className="font-bold text-sm text-main-text">爱人 (张大伟)</span>
                  <span className="text-[10px] text-weak-text">138 **** 5678</span>
                </div>
                <Phone className="w-4 h-4 text-emergency group-hover:scale-110 transition-transform" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-emergency/10 group hover:border-emergency transition-all">
                <div className="flex flex-col text-left">
                  <span className="font-bold text-sm text-main-text">家庭医生 (李医生)</span>
                  <span className="text-[10px] text-weak-text">159 **** 1111</span>
                </div>
                <Phone className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}