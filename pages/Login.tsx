import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Phone, 
  Lock, 
  MessageSquare, 
  Users, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle,
  Smartphone,
  ShieldCheck,
  UserPlus
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';

export default function Login() {
  const navigate = useNavigate();
  const { setUserRole } = useApp();
  const [role, setRole] = useState<'resident' | 'volunteer' | 'property'>('resident');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) {
      toast.error('请输入手机号');
      return;
    }
    toast.success('登录成功！欢迎回到碧湖社区');
    setUserRole(role);
    navigate('/');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !otp || !password) {
      toast.error('请填写完整注册信息');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('两次密码输入不一致');
      return;
    }
    toast.success('注册成功！正在为您自动登录');
    setUserRole(role);
    navigate('/');
  };

  const handleVisitor = () => {
    toast.info('您已进入游客模式，部分功能受限');
    setUserRole(null);
    navigate('/');
  };

  return (
    <div className="container mx-auto px-4 min-h-[80vh] flex items-center justify-center py-12">
      <div className="w-full max-w-md space-y-8">
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#E63946] rounded-3xl text-white shadow-xl shadow-red-200 rotate-3 transition-transform hover:rotate-0">
            <ShieldAlert className="w-10 h-10" />
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">碧湖社区紧急医疗平台</h1>
          <p className="text-gray-500 font-medium">守护每一刻的生命安全</p>
        </div>

        <Card className="border-none shadow-2xl shadow-slate-200/50 overflow-hidden">
          <CardHeader className="bg-gray-50 border-b pb-4">
            <CardTitle className="text-lg text-center">身份选择</CardTitle>
            <div className="grid grid-cols-3 gap-2 mt-4">
              <button 
                onClick={() => setRole('resident')}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all border-2 ${
                  role === 'resident' 
                  ? 'bg-red-50 border-red-500 text-red-700' 
                  : 'bg-white border-transparent text-gray-500 hover:bg-gray-100'
                }`}
              >
                <Smartphone className="w-5 h-5" />
                <span className="text-[10px] font-bold">居民</span>
              </button>
              <button 
                onClick={() => setRole('volunteer')}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all border-2 ${
                  role === 'volunteer' 
                  ? 'bg-blue-50 border-blue-500 text-blue-700' 
                  : 'bg-white border-transparent text-gray-500 hover:bg-gray-100'
                }`}
              >
                <ShieldCheck className="w-5 h-5" />
                <span className="text-[10px] font-bold">志愿者</span>
              </button>
              <button 
                onClick={() => setRole('property')}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all border-2 ${
                  role === 'property' 
                  ? 'bg-purple-50 border-purple-500 text-purple-700' 
                  : 'bg-white border-transparent text-gray-500 hover:bg-gray-100'
                }`}
              >
                <Users className="w-5 h-5" />
                <span className="text-[10px] font-bold">物业人员</span>
              </button>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <Tabs defaultValue="otp" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8 bg-gray-100 h-11 p-1">
                <TabsTrigger value="otp" className="data-[state=active]:bg-white data-[state=active]:text-red-600 font-bold h-9">验证码登录</TabsTrigger>
                <TabsTrigger value="pwd" className="data-[state=active]:bg-white data-[state=active]:text-red-600 font-bold h-9">密码登录</TabsTrigger>
                <TabsTrigger value="register" className="data-[state=active]:bg-white data-[state=active]:text-red-600 font-bold h-9">注册</TabsTrigger>
              </TabsList>
              
              <TabsContent value="otp" className="space-y-6">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">手机号</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input 
                        id="phone" 
                        type="tel" 
                        placeholder="请输入11位手机号" 
                        className="pl-9 h-11 focus-visible:ring-red-500"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="otp">验证码</Label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input 
                          id="otp" 
                          placeholder="请输入验证码" 
                          className="pl-9 h-11 focus-visible:ring-red-500"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                        />
                      </div>
                      <Button type="button" variant="outline" className="h-11 border-red-200 text-red-600 font-bold hover:bg-red-50">获取验证码</Button>
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-12 bg-red-600 hover:bg-red-700 text-lg font-bold shadow-lg shadow-red-200 mt-2">
                    立即登录
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="pwd" className="space-y-6">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="account">账号/手机号</Label>
                    <Input id="account" placeholder="请输入您的账号" className="h-11 focus-visible:ring-red-500" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">登录密码</Label>
                    <Input id="password" type="password" placeholder="请输入密码" className="h-11 focus-visible:ring-red-500" />
                  </div>
                  <div className="flex justify-end">
                    <button type="button" className="text-xs text-gray-400 hover:text-red-500">忘记密码？</button>
                  </div>
                  <Button type="submit" className="w-full h-12 bg-red-600 hover:bg-red-700 text-lg font-bold shadow-lg shadow-red-200 mt-2">
                    登录
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register" className="space-y-6">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="reg-phone">手机号</Label>
                    <Input 
                      id="reg-phone" 
                      type="tel" 
                      placeholder="请输入11位手机号" 
                      className="h-11 focus-visible:ring-red-500"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-otp">验证码</Label>
                    <div className="flex gap-2">
                      <Input 
                        id="reg-otp" 
                        placeholder="验证码" 
                        className="flex-1 h-11 focus-visible:ring-red-500"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                      />
                      <Button type="button" variant="outline" className="h-11 border-red-200 text-red-600 font-bold">获取验证码</Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-pwd">设置密码</Label>
                    <Input 
                      id="reg-pwd" 
                      type="password" 
                      placeholder="6-18位字母及数字" 
                      className="h-11 focus-visible:ring-red-500"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-pwd-confirm">确认密码</Label>
                    <Input 
                      id="reg-pwd-confirm" 
                      type="password" 
                      placeholder="请再次输入密码" 
                      className="h-11 focus-visible:ring-red-500"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="w-full h-12 bg-red-600 hover:bg-red-700 text-lg font-bold shadow-lg shadow-red-200 mt-2">
                    完成注册并登录
                  </Button>
                  <p className="text-center text-sm text-gray-500">
                    已有账号？ <button type="button" onClick={() => {}} className="text-red-600 hover:underline">去登录</button>
                  </p>
                </form>
              </TabsContent>
            </Tabs>

            <div className="mt-12 text-center space-y-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-100"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-3 text-gray-400 font-medium">其他登录方式</span>
                </div>
              </div>

              <div className="flex justify-center gap-8">
                <button className="flex flex-col items-center gap-2 group">
                  <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all">
                    <MessageSquare className="w-6 h-6 fill-current" />
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold">微信一键登录</span>
                </button>
                <button 
                  onClick={handleVisitor}
                  className="flex flex-col items-center gap-2 group"
                >
                  <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-600 group-hover:bg-gray-900 group-hover:text-white transition-all">
                    <UserPlus className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] text-gray-400 font-bold">游客模式</span>
                </button>
              </div>

              <p className="text-xs text-gray-400 px-4">
                登录即代表您已阅读并同意
                <button className="text-red-600 hover:underline px-1">《用户协议》</button> 
                与 
                <button className="text-red-600 hover:underline px-1">《隐私政策》</button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
