import React, { useState } from 'react';
import { X, Lock, Mail, User, Sparkles, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  initialMode?: 'signin' | 'signup';
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  initialMode = 'signin',
  onClose,
  onSuccess,
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    if (mode === 'signup' && !name) {
      setError('يرجى كتابة اسم المستخدم أو المطور');
      return;
    }

    const user: UserProfile = {
      id: 'usr_' + Date.now(),
      name: name.trim() || email.split('@')[0] || 'مطور أستريا',
      email: email.trim(),
      role: 'developer',
      createdAt: Date.now(),
    };

    onSuccess(user);
    onClose();
  };

  const handleQuickDemoLogin = () => {
    const demoUser: UserProfile = {
      id: 'usr_demo_dev',
      name: 'كريم حسام (مطور تجريبي)',
      email: 'dev@astrea.studio',
      role: 'pro',
      createdAt: Date.now(),
    };
    onSuccess(demoUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 select-text">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 text-center">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
            <div className="w-4 h-4 rotate-45 border-2 border-emerald-400 flex items-center justify-center">
              <div className="w-1 h-1 bg-emerald-400"></div>
            </div>
          </div>
          <h2 className="text-xl font-bold text-white">
            {mode === 'signin' ? 'تسجيل الدخول إلى أستريا' : 'إنشاء حساب مطور جديد'}
          </h2>
          <p className="text-xs text-slate-400">
            {mode === 'signin'
              ? 'أهلاً بعودتك! ادخل لمتابعة العمل على مشاريعك وتطبيقاتك'
              : 'انضم لمطوري أستريا وابدأ بناء وتصدير مشاريعك فوراً'}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-semibold">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {mode === 'signup' && (
            <div className="space-y-1">
              <label className="text-slate-300 font-semibold block">اسم المطور / الفريق</label>
              <div className="relative">
                <User className="w-4 h-4 absolute right-3 top-3 text-slate-500" />
                <input
                  type="text"
                  placeholder="مثال: يوسف أحمد"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-9 pl-3 py-2.5 text-slate-200 outline-none focus:border-emerald-500 transition"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-slate-300 font-semibold block">البريد الإلكتروني</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute right-3 top-3 text-slate-500" />
              <input
                type="email"
                placeholder="developer@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-9 pl-3 py-2.5 text-slate-200 outline-none focus:border-emerald-500 transition"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-slate-300 font-semibold block">كلمة المرور</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute right-3 top-3 text-slate-500" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-9 pl-3 py-2.5 text-slate-200 outline-none focus:border-emerald-500 transition"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2"
          >
            <span>{mode === 'signin' ? 'دخول المنصة' : 'إنشاء الحساب والبدء'}</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Demo Developer Option */}
        <div className="pt-2 border-t border-slate-800 space-y-3">
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            className="w-full py-2.5 bg-slate-950 hover:bg-slate-800/80 border border-slate-800 text-emerald-400 font-bold rounded-xl text-xs transition flex items-center justify-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>دخول تجريبي سريع كـ مطور Pro (بدون تسجيل)</span>
          </button>

          <div className="text-center">
            {mode === 'signin' ? (
              <p className="text-xs text-slate-400">
                ليس لديك حساب؟{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError(null);
                  }}
                  className="text-emerald-400 hover:underline font-bold"
                >
                  أنشئ حساب جديد
                </button>
              </p>
            ) : (
              <p className="text-xs text-slate-400">
                لديك حساب بالفعل؟{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signin');
                    setError(null);
                  }}
                  className="text-emerald-400 hover:underline font-bold"
                >
                  تسجيل الدخول
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
