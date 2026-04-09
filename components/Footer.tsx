import React from 'react';
import { Link } from 'react-router';
import { 
  ShieldAlert, 
  Phone, 
  HelpCircle, 
  FileText, 
  MessageSquare,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Footer() {
  const { language } = useApp();

  const translations = {
    'zh-CN': {
      title: '碧湖社区紧急医疗服务平台',
      description: '为碧湖新城的居民、志愿者及物业人员提供一站式紧急医疗信息与服务。',
      contact: '联系我们',
      address: '浙江省杭州市碧湖新城社区卫生服务中心',
      phone: '0571-8888-8888 (24小时急救热线)',
      quickLinks: '快捷链接',
      faq: '常见问题',
      privacy: '隐私政策',
      terms: '服务条款',
      copyright: '© 2026 碧湖社区紧急医疗服务平台 版权所有',
      icp: '浙ICP备12345678号',
      emergency: '紧急求助',
      helpText: '如遇生命危险，请直接拨打 120'
    },
    'zh-TW': {
      title: '碧湖社區緊急醫療服務平台',
      description: '為碧湖新城的居民、志願者及物業人員提供一站式緊急醫療信息與服務。',
      contact: '聯繫我們',
      address: '浙江省杭州市碧湖新城社區衛生服務中心',
      phone: '0571-8888-8888 (24小時急救熱線)',
      quickLinks: '快捷鏈接',
      faq: '常見問題',
      privacy: '隱私政策',
      terms: '服務條款',
      copyright: '© 2026 碧湖社區緊急醫療服務平台 版權所有',
      icp: '浙ICP備12345678號',
      emergency: '緊急求助',
      helpText: '如遇生命危險，請直接撥打 120'
    },
    'en': {
      title: 'Bihu Community Emergency Platform',
      description: 'One-stop emergency medical info and services for residents, volunteers, and property staff.',
      contact: 'Contact Us',
      address: 'Bihu New Town Community Health Center, Hangzhou, China',
      phone: '0571-8888-8888 (24/7 Hotline)',
      quickLinks: 'Quick Links',
      faq: 'FAQ',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      copyright: '© 2026 Bihu Emergency Platform. All rights reserved.',
      icp: 'Zhe ICP 12345678',
      emergency: 'Emergency Help',
      helpText: 'In life-threatening situations, call 120 directly'
    }
  };

  const t = translations[language];

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4 border-t border-gray-800">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand and Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <ShieldAlert className="w-8 h-8 text-red-500" />
              <h2 className="text-xl font-bold">{t.title}</h2>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              {t.description}
            </p>
            <div className="flex items-center gap-4 pt-2">
              <Link to="#" className="hover:text-red-500 transition-colors"><Facebook className="w-5 h-5" /></Link>
              <Link to="#" className="hover:text-red-500 transition-colors"><Twitter className="w-5 h-5" /></Link>
              <Link to="#" className="hover:text-red-500 transition-colors"><Instagram className="w-5 h-5" /></Link>
              <Link to="#" className="hover:text-red-500 transition-colors"><Youtube className="w-5 h-5" /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">{t.quickLinks}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-red-500 transition-colors">首页</Link></li>
              <li><Link to="/emergency" className="hover:text-red-500 transition-colors">紧急急救</Link></li>
              <li><Link to="/knowledge" className="hover:text-red-500 transition-colors">急救知识</Link></li>
              <li><Link to="/medical" className="hover:text-red-500 transition-colors">医疗服务</Link></li>
              <li><Link to="/report" className="hover:text-red-500 transition-colors">紧急上报</Link></li>
            </ul>
          </div>

          {/* FAQ & Policies */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">{t.faq}</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/faq" className="hover:text-red-500 transition-colors">如何进行一键呼救？</Link></li>
              <li><Link to="/faq" className="hover:text-red-500 transition-colors">怎样查找最近的AED？</Link></li>
              <li><Link to="/privacy" className="hover:text-red-500 transition-colors">{t.privacy}</Link></li>
              <li><Link to="/terms" className="hover:text-red-500 transition-colors">{t.terms}</Link></li>
              <li><Link to="/complaints" className="hover:text-red-500 transition-colors">意见反馈</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">{t.contact}</h3>
            <div className="space-y-3 text-sm">
              <div className="flex gap-3">
                <Phone className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span>{t.phone}</span>
              </div>
              <div className="flex gap-3">
                <MessageSquare className="w-4 h-4 text-red-500 flex-shrink-0" />
                <span>{t.address}</span>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
              <div className="flex items-center gap-2 text-red-500 font-bold mb-1">
                <ShieldAlert className="w-5 h-5" />
                <span>{t.emergency}</span>
              </div>
              <p className="text-xs text-gray-400">{t.helpText}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>{t.copyright}</p>
          <div className="flex items-center gap-6">
            <p>{t.icp}</p>
            <div className="flex gap-4">
              <Link to="/privacy" className="hover:text-red-500">{t.privacy}</Link>
              <Link to="/terms" className="hover:text-red-500">{t.terms}</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
