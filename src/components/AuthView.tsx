import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LogIn, UserPlus, Mail, Lock, User as UserIcon, Loader2, ArrowLeft, AlertTriangle } from 'lucide-react';
import { loginWithEmail, registerWithEmail, googleProvider, auth, resetPassword } from '../lib/firebase';
import { signInWithPopup } from 'firebase/auth';
import { logger } from '../lib/logger';

export default function AuthView() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Validation State
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const validateInputs = () => {
    const errors: Record<string, string> = {};
    
    if (!email) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Invalid email format";
    }

    if (!password) {
      errors.password = "Password is required";
    } else if (!isLogin) {
      if (password.length < 8) errors.password = "Password must be at least 8 characters";
      else if (!/[A-Z]/.test(password)) errors.password = "Password must contain an uppercase letter";
      else if (!/[a-z]/.test(password)) errors.password = "Password must contain a lowercase letter";
      else if (!/[0-9]/.test(password)) errors.password = "Password must contain a number";
    }

    if (!isLogin && !name.trim()) {
      errors.name = "Sub Identity Name is required";
    } else if (!isLogin && name.length < 3) {
      errors.name = "Name must be at least 3 characters";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateInputs()) {
      logger.warn('User identity validation failed', { isLogin, email, name });
      return;
    }

    setLoading(true);
    setError(null);
    const flowType = isLogin ? 'SIGN_IN' : 'SIGN_UP';
    logger.logAuth(`Initiating identity synchronization [${flowType}]`, { email, subIdentity: name });

    try {
      if (isLogin) {
        await loginWithEmail(email, password);
        logger.success(`Identity synchronized successfully for email: ${email}`, { email });
      } else {
        await registerWithEmail(email, password, name);
        logger.success(`Identity registration completed for email: ${email} (Sub Identity: ${name})`, { email, name });
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
      logger.error(`Identity synchronization failed [${err.code || 'UNKNOWN_ERROR'}]`, err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    logger.logAuth('Initiating third-party OAuth popup synchronization [Google OAuth]');
    try {
      await signInWithPopup(auth, googleProvider);
      logger.success('OAuth credentials verified and synchronized', { providerId: 'google.com' });
    } catch (err: any) {
      setError(err.message || 'Google login failed');
      logger.error('Google OAuth credential synchronization failed', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 panel-container rounded-2xl border border-white/10"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#00f0ff]/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#00f0ff]/20">
            {isLogin ? <LogIn className="text-[#00f0ff]" size={32} /> : <UserPlus className="text-[#00f0ff]" size={32} />}
          </div>
          <h2 className="text-2xl font-black tracking-widest text-[#00f0ff] uppercase">{isLogin ? 'Synchronize_Identity' : 'Initialize_Register'}</h2>
          <p className="text-[10px] text-gray-500 font-mono tracking-widest mt-1">L4_CLEARANCE_PROTOCOL_V4.0</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-xs font-mono">
            CRITICAL_ERROR: {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[9px] text-gray-400 font-black tracking-widest uppercase ml-1">Sub_Identity_Name</label>
              <div className="relative">
                <UserIcon className={`absolute left-4 top-1/2 -translate-y-1/2 ${validationErrors.name ? 'text-red-500' : 'text-gray-500'}`} size={16} />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="EX: COMMANDER_7"
                  className={`w-full bg-black/40 border rounded-xl py-3 pl-12 pr-4 text-sm outline-none transition-all placeholder:text-gray-700
                    ${validationErrors.name ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-[#00f0ff]/50'}
                  `}
                />
                {validationErrors.name && (
                  <div className="absolute -bottom-5 left-2 text-[9px] text-red-400 flex items-center gap-1 font-mono uppercase">
                    <AlertTriangle size={10} /> {validationErrors.name}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="space-y-1 pt-2">
            <label className="text-[9px] text-gray-400 font-black tracking-widest uppercase ml-1">Email_Address</label>
            <div className="relative">
              <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 ${validationErrors.email ? 'text-red-500' : 'text-gray-500'}`} size={16} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="identity@nexus.network"
                className={`w-full bg-black/40 border rounded-xl py-3 pl-12 pr-4 text-sm outline-none transition-all placeholder:text-gray-700 font-mono
                  ${validationErrors.email ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-[#00f0ff]/50'}
                `}
              />
              {validationErrors.email && (
                <div className="absolute -bottom-5 left-2 text-[9px] text-red-400 flex items-center gap-1 font-mono uppercase">
                  <AlertTriangle size={10} /> {validationErrors.email}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-1 pt-2">
            <label className="text-[9px] text-gray-400 font-black tracking-widest uppercase ml-1">Access_Cipher</label>
            <div className="relative">
              <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 ${validationErrors.password ? 'text-red-500' : 'text-gray-500'}`} size={16} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                className={`w-full bg-black/40 border rounded-xl py-3 pl-12 pr-4 text-sm outline-none transition-all placeholder:text-gray-700
                  ${validationErrors.password ? 'border-red-500/50 focus:border-red-500' : 'border-white/10 focus:border-[#00f0ff]/50'}
                `}
              />
              {validationErrors.password && (
                <div className="absolute -bottom-5 left-2 text-[9px] text-red-400 flex items-center gap-1 font-mono uppercase whitespace-nowrap">
                  <AlertTriangle size={10} /> {validationErrors.password}
                </div>
              )}
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#00f0ff] hover:bg-[#00e0ef] text-black py-4 rounded-xl font-black text-xs tracking-[0.3em] uppercase transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] flex items-center justify-center gap-3 mt-8 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : (isLogin ? 'COMMENCE_HANDSHAKE' : 'GENERATE_CORE_IDENTITY')}
          </button>
        </form>

        <div className="my-8 flex items-center gap-4">
          <div className="h-[1px] flex-1 bg-white/5" />
          <span className="text-[9px] text-gray-600 font-black">OR_USE_SSO</span>
          <div className="h-[1px] flex-1 bg-white/5" />
        </div>

        <button 
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full bg-white/5 border border-white/10 hover:border-white/30 text-white py-4 rounded-xl font-black text-xs tracking-[0.3em] uppercase transition-all flex items-center justify-center gap-3"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
          Synchronize Matrix
        </button>

        <div className="mt-8 text-center text-[10px] font-mono tracking-widest text-gray-500 flex flex-col gap-2">
          {isLogin ? (
            <>
              <button 
                type="button"
                onClick={() => {
                  setIsLogin(false);
                  setValidationErrors({});
                  setError(null);
                }} 
                className="hover:text-[#00f0ff] transition-colors"
              >
                NO_EXISTING_IDENTITY? [INITIALIZE_REGISTRATION]
              </button>
              <button 
                onClick={async () => {
                  if (!email) {
                    setValidationErrors({ email: 'Provide email for recovery' });
                    return;
                  }
                  try {
                    await resetPassword(email);
                    setError("PASSWORD_RESET_EMITTED: Check your comms link.");
                  } catch (err: any) {
                    setError(err.message);
                  }
                }} 
                className="hover:text-[#00f0ff] transition-colors opacity-60"
              >
                FORGOT_ACCESS_CIPHER? [EXECUTE_RECOVERY]
              </button>
            </>
          ) : (
            <button 
              type="button"
              onClick={() => {
                setIsLogin(true);
                setValidationErrors({});
                setError(null);
              }} 
              className="hover:text-[#00f0ff] transition-colors"
            >
              ALREADY_SYNCHRONIZED? [EXECUTE_HANDSHAKE]
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
