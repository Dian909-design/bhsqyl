import React, { useState } from 'react';
import { 
  MessageSquare, 
  Mic, 
  Send, 
  Image as ImageIcon, 
  Smile, 
  Phone, 
  History, 
  ShieldCheck, 
  AlertCircle,
  HelpCircle,
  ChevronRight,
  Loader2
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

export default function Complaints() {
  const [feedback, setFeedback] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const handleSend = () => {
    if (!feedback.trim()) {
      toast.error('请输入反馈内容');
      return;
    }
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setFeedback('');
      toast.success('反馈已提交', {
        description: '感谢您的意见，我们的工作人员将在 24 小时内处理并给您回复。',
      });
    }, 1500);
  };

  const toggleListen = () => {
    if (!isListening) {
      setIsListening(true);
      toast.info('正在收音...', { duration: 3000 });
      setTimeout(() => {
        setIsListening(false);
        setFeedback(prev => prev + (prev ? ' ' : '') + '我想反馈关于社区急救站位置标识不够清晰的问题。');
        toast.success('语音识别完成');
      }, 3000);
    } else {
      setIsListening(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-red-600 p-2 rounded-lg text-white">
          <MessageSquare className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">投诉与建议</h1>
          <p className="text-sm text-gray-500">您的每一条反馈都让碧湖社区更美好</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-gray-100 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">问题反馈区域</CardTitle>
              <CardDescription>支持文字输入、语音输入及图片上传</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="relative">
                <Textarea 
                  placeholder="请详细描述您遇到的问题或您的宝贵建议..." 
                  className="min-h-[200px] border-gray-200 focus-visible:ring-red-500 p-4 text-base resize-none rounded-xl"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                />
                <div className="absolute bottom-4 right-4 flex items-center gap-3">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className={`rounded-full h-10 w-10 border-gray-200 shadow-sm transition-all ${isListening ? 'bg-red-50 text-red-600 border-red-500 scale-110' : 'bg-white'}`}
                    onClick={toggleListen}
                  >
                    {isListening ? <div className="animate-pulse"><Mic className="w-5 h-5" /></div> : <Mic className="w-5 h-5" />}
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="rounded-full border-gray-200 gap-2 h-9">
                    <ImageIcon className="w-4 h-4 text-gray-400" /> 上传图片
                  </Button>
                  <Button variant="outline" size="sm" className="rounded-full border-gray-200 gap-2 h-9">
                    <Smile className="w-4 h-4 text-gray-400" /> 表情
                  </Button>
                </div>
                <Button 
                  className="bg-red-600 hover:bg-red-700 h-10 px-8 rounded-full font-bold shadow-lg shadow-red-200 gap-2"
                  onClick={handleSend}
                  disabled={isSending}
                >
                  {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  发送反馈
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <History className="w-5 h-5" /> 我的反馈历史
              </CardTitle>
              <Button variant="ghost" size="sm" className="text-gray-500 h-8 gap-1">
                全部 <ChevronRight className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-gray-900 line-clamp-1">关于AED点位标识模糊的建议</h4>
                  <Badge className="bg-green-100 text-green-700 border-none font-bold">已回复</Badge>
                </div>
                <p className="text-xs text-gray-500 mb-3">2026-03-25 10:20 提交</p>
                <div className="p-3 bg-white rounded-lg border border-gray-100">
                  <p className="text-xs text-red-600 font-bold mb-1">管理员回复：</p>
                  <p className="text-xs text-gray-600 leading-relaxed">感谢您的反馈，我们已安排物业在本周内为所有AED点位加装高亮荧光标识。</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Sidebar */}
        <div className="space-y-6">
          <Card className="bg-slate-900 text-white border-none shadow-xl">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-red-500" /> 服务承诺
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-white/10 p-2 rounded-lg h-10 w-10 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-1">极速响应</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">所有建议将在 24 小时内由相关职能部门首次接洽并评估。</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-white/10 p-2 rounded-lg h-10 w-10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-1">隐私保障</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">您的身份信息将对外界严格保密，仅作为内部沟通使用。</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Phone className="w-5 h-5 text-gray-400" /> 紧急投诉电话
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                <p className="text-xs text-red-600 font-bold mb-1">社区纪律监督</p>
                <p className="text-lg font-extrabold text-red-700">0571-1234-5678</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-xs text-gray-500 font-bold mb-1">24h 心理咨询</p>
                <p className="text-lg font-extrabold text-gray-700">0571-8888-9999</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-gradient-to-br from-blue-600 to-blue-800 text-white">
            <CardContent className="p-6">
              <HelpCircle className="w-10 h-10 text-white/50 mb-4" />
              <h4 className="text-lg font-bold mb-2">常见问题快速检索</h4>
              <p className="text-xs text-blue-100 mb-6 font-medium">在提交反馈前，看看这里是否已经有了答案？</p>
              <div className="space-y-2">
                <Button variant="link" className="text-white p-0 h-auto text-xs underline underline-offset-4 hover:text-white/80 transition-colors">如何找回挂号凭证？</Button>
                <Button variant="link" className="text-white p-0 h-auto text-xs block underline underline-offset-4 hover:text-white/80 transition-colors">AED 丢失了怎么办？</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
