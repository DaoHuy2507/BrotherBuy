import React, { useState, useEffect, createContext, useContext, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate, Link } from 'react-router-dom';
import { 
  ShoppingCart, 
  User as UserIcon, 
  Plus, 
  Trash2, 
  Edit,
  LogOut, 
  Package, 
  CreditCard, 
  MapPin,
  ChevronRight,
  X,
  ShieldCheck,
  Clock,
  Truck,
  CheckCircle2,
  History,
  Users,
  Languages,
  Upload,
  Loader2,
  TrendingUp,
  BarChart3,
  MessageCircle,
  Send,
  Search,
  ArrowLeft
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { User, Product, CartItem, Order, Message } from './types';
import { translations, Language } from './translations';
import { ProductDetail } from './components/ProductDetail';

// --- Contexts ---
export const LanguageContext = createContext<{
  lang: Language;
  setLang: (l: Language) => void;
  t: any;
} | null>(null);

// --- Contexts ---
export const AuthContext = createContext<{
  user: User | null;
  login: (email: string, pass: string) => Promise<void>;
  register: (email: string, pass: string) => Promise<void>;
  logout: () => void;
} | null>(null);

export const CartContext = createContext<{
  cart: CartItem[];
  addToCart: (p: Product) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  total: number;
} | null>(null);

export const SettingsContext = createContext<{
  settings: any;
  updateSettings: (updates: any) => Promise<void>;
} | null>(null);

// --- Components ---

const SettingsModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const settingsContext = useContext(SettingsContext);
  const langContext = useContext(LanguageContext);
  const t = langContext?.t;
  const [formData, setFormData] = useState<any>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen && settingsContext?.settings) {
      setFormData(settingsContext.settings);
    }
  }, [isOpen, settingsContext?.settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await settingsContext?.updateSettings(formData);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (key: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [key]: value }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-zinc-900/60 backdrop-blur-md" />
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
                <Languages className="w-6 h-6 text-emerald-600" /> {t.siteSettings}
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-8">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">{t.generalSettings}</h3>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">{t.siteName}</label>
                  <input 
                    value={formData.site_name || ''} 
                    onChange={(e) => handleChange('site_name', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">{t.heroSettings}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">{t.heroTitle} (EN)</label>
                    <input 
                      value={formData.hero_title_en || ''} 
                      onChange={(e) => handleChange('hero_title_en', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">{t.heroAccent} (EN)</label>
                    <input 
                      value={formData.hero_accent_en || ''} 
                      onChange={(e) => handleChange('hero_accent_en', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">{t.heroTitle} (VI)</label>
                    <input 
                      value={formData.hero_title_vi || ''} 
                      onChange={(e) => handleChange('hero_title_vi', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">{t.heroAccent} (VI)</label>
                    <input 
                      value={formData.hero_accent_vi || ''} 
                      onChange={(e) => handleChange('hero_accent_vi', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">{t.heroSubtitle} (EN)</label>
                  <textarea 
                    value={formData.hero_subtitle_en || ''} 
                    onChange={(e) => handleChange('hero_subtitle_en', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500 h-20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">{t.heroSubtitle} (VI)</label>
                  <textarea 
                    value={formData.hero_subtitle_vi || ''} 
                    onChange={(e) => handleChange('hero_subtitle_vi', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500 h-20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">{t.heroImage}</label>
                  <input 
                    value={formData.hero_image || ''} 
                    onChange={(e) => handleChange('hero_image', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">{t.trustedText} (EN)</label>
                    <input 
                      value={formData.trusted_text_en || ''} 
                      onChange={(e) => handleChange('trusted_text_en', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">{t.trustedText} (VI)</label>
                    <input 
                      value={formData.trusted_text_vi || ''} 
                      onChange={(e) => handleChange('trusted_text_vi', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit" 
                  disabled={saving}
                  className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                >
                  {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <CheckCircle2 className="w-5 h-5" />}
                  {t.saveSettings}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const Sidebar = ({ onOpenCart, onOpenAuth, onOpenAdmin, onOpenOrders, onOpenStats, onOpenChat, onOpenSettings, searchQuery, setSearchQuery }: { onOpenCart: () => void, onOpenAuth: () => void, onOpenAdmin: () => void, onOpenOrders: () => void, onOpenStats: () => void, onOpenChat: () => void, onOpenSettings: () => void, searchQuery: string, setSearchQuery: (q: string) => void }) => {
  const auth = useContext(AuthContext);
  const cart = useContext(CartContext);
  const langContext = useContext(LanguageContext);
  const settingsContext = useContext(SettingsContext);
  const t = langContext?.t;
  const settings = settingsContext?.settings;
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const NavItem = ({ icon: Icon, label, onClick, badge, color = "text-zinc-600", tetIcon }: any) => (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 p-3 rounded-2xl transition-all duration-300 group/item ${isHovered ? 'hover:bg-red-50 hover:shadow-lg hover:shadow-red-500/10' : 'justify-center'}`}
    >
      <div className={`relative ${isHovered ? 'group-hover/item:text-red-600' : color} group-hover/item:scale-110 transition-transform`}>
        <Icon className="w-6 h-6" />
        {badge > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
            {badge}
          </span>
        )}
      </div>
      <AnimatePresence>
        {isHovered && (
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex items-center justify-between flex-1"
          >
            <span className={`text-sm font-bold whitespace-nowrap ${isHovered ? 'group-hover/item:text-red-700' : color}`}>
              {label}
            </span>
            {tetIcon && <span className="text-lg">{tetIcon}</span>}
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );

  return (
    <motion.div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      animate={{ 
        width: isHovered ? 280 : 20,
        backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.95)' : 'rgba(220, 38, 38, 0.1)'
      }}
      className="fixed left-0 top-0 bottom-0 backdrop-blur-2xl border-r border-red-200/20 z-[100] flex flex-col p-4 shadow-2xl transition-all duration-500 ease-in-out group"
    >
      {/* Tet Handle Indicator */}
      {!isHovered && (
        <div className="absolute inset-y-0 left-0 w-full flex flex-col items-center justify-center gap-8 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity">
          <span className="text-xl animate-bounce">🏮</span>
          <div className="w-1 h-32 bg-gradient-to-b from-transparent via-red-500 to-transparent rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
          <span className="text-xl animate-pulse">🌸</span>
        </div>
      )}

      <div className={`flex flex-col h-full transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        {/* Logo Area */}
      <Link to="/" className={`flex items-center gap-3 mb-10 ${isHovered ? 'px-2' : 'justify-center'}`}>
        <div className="bg-red-600 p-2 rounded-xl shrink-0 shadow-lg shadow-red-500/20 rotate-3 group-hover:rotate-0 transition-transform">
          <Users className="w-6 h-6 text-yellow-400" />
        </div>
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col"
            >
              <span className="text-xl font-black tracking-tighter text-zinc-900 whitespace-nowrap leading-none">
                {settings?.site_name || 'BrotherBuy'}
              </span>
              <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest mt-1">
                Happy New Year 🧧
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </Link>

      {/* Search Bar */}
      <div className={`mb-8 transition-all duration-300 ${isHovered ? 'px-2' : 'px-0'}`}>
        <div className="relative group">
          <Search className={`absolute top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-emerald-500 transition-colors ${isHovered ? 'left-4 w-4 h-4' : 'left-1/2 -translate-x-1/2 w-6 h-6'}`} />
          {isHovered ? (
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (window.location.pathname !== '/') navigate('/');
              }}
              placeholder={t.searchPlaceholder}
              className="w-full bg-zinc-100 border-none pl-11 pr-4 py-3 rounded-2xl outline-none text-sm focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          ) : (
            <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center cursor-pointer" onClick={() => setIsHovered(true)} />
          )}
        </div>
      </div>

      {/* Main Actions */}
      <div className="flex-1 space-y-2">
        <NavItem 
          icon={ShoppingCart} 
          label={t.cart} 
          onClick={onOpenCart} 
          badge={cart?.cart.reduce((acc: number, item: any) => acc + item.quantity, 0)}
          tetIcon="🧧"
        />
        {auth?.user && (
          <NavItem icon={History} label={t.orders} onClick={onOpenOrders} tetIcon="📦" />
        )}
        
        <div className="my-4 border-t border-red-100" />

        {auth?.user?.role === 'admin' && (
          <>
            <NavItem icon={ShieldCheck} label={t.admin} onClick={onOpenAdmin} color="text-red-600" tetIcon="🏮" />
            <NavItem icon={BarChart3} label={t.salesStats} onClick={onOpenStats} color="text-amber-600" tetIcon="💰" />
            <NavItem icon={MessageCircle} label={t.adminChat} onClick={onOpenChat} color="text-emerald-600" tetIcon="💬" />
            <NavItem icon={Languages} label={t.siteSettings} onClick={onOpenSettings} color="text-blue-600" tetIcon="⚙️" />
          </>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="space-y-4 pt-4 border-t border-zinc-100">
        <div className={`flex items-center bg-zinc-100 rounded-2xl p-1 ${isHovered ? 'w-full' : 'flex-col'}`}>
          <button 
            onClick={() => langContext?.setLang('en')}
            className={`flex-1 py-2 text-[10px] font-bold rounded-xl transition-all ${langContext?.lang === 'en' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-400'}`}
          >
            EN
          </button>
          <button 
            onClick={() => langContext?.setLang('vi')}
            className={`flex-1 py-2 text-[10px] font-bold rounded-xl transition-all ${langContext?.lang === 'vi' ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-400'}`}
          >
            VI
          </button>
        </div>

        {auth?.user ? (
          <div className={`flex items-center gap-3 ${isHovered ? 'px-2' : 'justify-center'}`}>
            <div className="w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center font-bold shrink-0">
              {auth.user.email[0].toUpperCase()}
            </div>
            {isHovered && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-zinc-900 truncate">{auth.user.email}</p>
                <button onClick={auth.logout} className="text-[10px] font-bold text-red-500 hover:underline">{t.logout}</button>
              </div>
            )}
            {!isHovered && (
              <button onClick={auth.logout} className="absolute inset-0 opacity-0" />
            )}
          </div>
        ) : (
          <NavItem icon={UserIcon} label={t.signIn} onClick={onOpenAuth} />
        )}
      </div>
    </div>
  </motion.div>
  );
};

const ProductCard = ({ product, onAdd, onDelete, onEdit, isAdmin }: { product: Product, onAdd: (p: Product) => void, onDelete?: (id: number) => void, onEdit?: (p: Product) => void, isAdmin?: boolean, key?: any }) => {
  const langContext = useContext(LanguageContext);
  const lang = langContext?.lang || 'en';
  const displayName = lang === 'vi' ? product.name_vi : product.name;
  const displayDesc = lang === 'vi' ? product.description_vi : product.description;
  const navigate = useNavigate();

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true }}
      onClick={() => navigate(`/product/${product.id}`)}
      className="group bg-white/80 backdrop-blur-md rounded-3xl border border-white/20 overflow-hidden hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500 cursor-pointer"
    >
      <div className="aspect-square overflow-hidden bg-zinc-100 relative">
        <motion.img 
          layoutId={`product-image-${product.id}`}
          src={product.image_url} 
          alt={displayName} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {isAdmin && (
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10">
            {onEdit && (
              <motion.button 
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(product);
                }}
                className="bg-white/90 backdrop-blur-md text-blue-500 p-3 rounded-xl shadow-lg hover:bg-blue-500 hover:text-white transition-colors"
              >
                <Edit className="w-5 h-5" />
              </motion.button>
            )}
            {onDelete && (
              <motion.button 
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(product.id);
                }}
                className="bg-white/90 backdrop-blur-md text-red-500 p-3 rounded-xl shadow-lg hover:bg-red-500 hover:text-white transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </motion.button>
            )}
          </div>
        )}

        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={() => onAdd(product)}
          className="absolute bottom-4 right-4 bg-white text-zinc-900 p-4 rounded-2xl shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-emerald-600 hover:text-white"
        >
          <Plus className="w-6 h-6" />
        </motion.button>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-zinc-900 text-lg leading-tight group-hover:text-emerald-600 transition-colors">{displayName}</h3>
          <span className="font-black text-emerald-600">${product.price.toFixed(2)}</span>
        </div>
        <p className="text-zinc-500 text-sm line-clamp-2 leading-relaxed">{displayDesc}</p>
      </div>
    </motion.div>
  );
};

const CartDrawer = ({ isOpen, onClose, onCheckout }: { isOpen: boolean, onClose: () => void, onCheckout: () => void }) => {
  const cart = useContext(CartContext);
  const langContext = useContext(LanguageContext);
  const t = langContext?.t;
  if (!cart) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col"
          >
            <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-zinc-900 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" /> {t.cart}
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-zinc-500" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-400">
                  <Package className="w-16 h-16 mb-4 opacity-20" />
                  <p>{t.emptyCart}</p>
                </div>
              ) : (
                cart.cart.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <img src={item.image_url} className="w-20 h-20 rounded-xl object-cover" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <h4 className="font-medium text-zinc-900">{langContext?.lang === 'vi' ? item.name_vi : item.name}</h4>
                      <p className="text-sm text-zinc-500">${item.price.toFixed(2)} x {item.quantity}</p>
                    </div>
                    <button 
                      onClick={() => cart.removeFromCart(item.id)}
                      className="p-2 text-zinc-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.cart.length > 0 && (
              <div className="p-6 border-t border-zinc-100 bg-zinc-50/50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-zinc-500">{t.total}</span>
                  <span className="text-2xl font-bold text-zinc-900">${cart.total.toFixed(2)}</span>
                </div>
                <button 
                  onClick={onCheckout}
                  className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                >
                  {t.checkout} <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const AuthModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const auth = useContext(AuthContext);
  const langContext = useContext(LanguageContext);
  const t = langContext?.t;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        await auth?.login(email, password);
      } else {
        await auth?.register(email, password);
      }
      onClose();
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-900/60 backdrop-blur-md"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="p-8">
              <h2 className="text-2xl font-bold text-zinc-900 mb-2">
                {isLogin ? t.welcomeBack : t.createAccount}
              </h2>
              <p className="text-zinc-500 mb-8">
                {isLogin ? t.enterCredentials : t.joinUs}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">{t.email}</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">{t.password}</label>
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                    placeholder="••••••••"
                  />
                </div>
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <button 
                  type="submit"
                  className="w-full bg-zinc-900 text-white py-4 rounded-xl font-bold hover:bg-emerald-600 transition-all mt-4"
                >
                  {isLogin ? t.signIn : t.register}
                </button>
              </form>

              <div className="mt-6 text-center">
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-sm text-zinc-500 hover:text-emerald-600 transition-colors"
                >
                  {isLogin ? t.dontHaveAccount : t.alreadyHaveAccount}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const AdminPanel = ({ isOpen, onClose, onProductAdded, productToEdit }: { isOpen: boolean, onClose: () => void, onProductAdded: () => void, productToEdit?: Product | null }) => {
  const [name, setName] = useState('');
  const [nameVi, setNameVi] = useState('');
  const [desc, setDesc] = useState('');
  const [descVi, setDescVi] = useState('');
  const [price, setPrice] = useState('');
  const [img, setImg] = useState('');
  const [uploading, setUploading] = useState(false);
  const langContext = useContext(LanguageContext);
  const t = langContext?.t;

  useEffect(() => {
    if (productToEdit) {
      setName(productToEdit.name);
      setNameVi(productToEdit.name_vi);
      setDesc(productToEdit.description);
      setDescVi(productToEdit.description_vi);
      setPrice(productToEdit.price.toString());
      setImg(productToEdit.image_url);
    } else {
      setName(''); setNameVi(''); setDesc(''); setDescVi(''); setPrice(''); setImg('');
    }
  }, [productToEdit, isOpen]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        const data = await res.json();
        setImg(data.imageUrl);
      }
    } catch (err) {
      console.error("Upload failed", err);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = productToEdit ? `/api/products/${productToEdit.id}` : '/api/products';
    const method = productToEdit ? 'PATCH' : 'POST';
    
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        name, 
        name_vi: nameVi, 
        description: desc, 
        description_vi: descVi, 
        price: parseFloat(price), 
        image_url: img 
      })
    });
    if (res.ok) {
      onProductAdded();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-900/60 backdrop-blur-md"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="p-8 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-zinc-900">{productToEdit ? t.editProduct : t.addProduct}</h2>
                <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">{t.productName} (EN)</label>
                    <input 
                      required value={name} onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">{t.productName} (VI)</label>
                    <input 
                      required value={nameVi} onChange={(e) => setNameVi(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">{t.description} (EN)</label>
                  <textarea 
                    required value={desc} onChange={(e) => setDesc(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500 h-20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1">{t.description} (VI)</label>
                  <textarea 
                    required value={descVi} onChange={(e) => setDescVi(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500 h-20"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">{t.price}</label>
                    <input 
                      type="number" step="0.01" required value={price} onChange={(e) => setPrice(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1">{t.imageUrl}</label>
                    <div className="flex gap-2">
                      <input 
                        required value={img} onChange={(e) => setImg(e.target.value)}
                        className="flex-1 px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="https://..."
                      />
                      <label className="cursor-pointer bg-zinc-100 p-3 rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center min-w-[48px]">
                        <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} disabled={uploading} />
                        {uploading ? <Loader2 className="w-5 h-5 animate-spin text-emerald-600" /> : <Upload className="w-5 h-5 text-zinc-600" />}
                      </label>
                    </div>
                  </div>
                </div>
                {img && (
                  <div className="mt-2 relative aspect-video rounded-xl overflow-hidden border border-zinc-100">
                    <img src={img} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                )}
                <button 
                  type="submit"
                  className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all mt-4"
                >
                  {productToEdit ? t.editProduct : t.add}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const CheckoutModal = ({ isOpen, onClose, onComplete }: { isOpen: boolean, onClose: () => void, onComplete: () => void }) => {
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('card');
  const cart = useContext(CartContext);
  const auth = useContext(AuthContext);
  const langContext = useContext(LanguageContext);
  const t = langContext?.t;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth?.user) {
      alert('Please sign in to checkout');
      return;
    }
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        user_id: auth.user.id, 
        total: cart?.total, 
        address 
      })
    });
    if (res.ok) {
      cart?.clearCart();
      onComplete();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-900/60 backdrop-blur-md"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="p-8">
              <h2 className="text-2xl font-bold text-zinc-900 mb-6 flex items-center gap-2">
                <CreditCard className="w-6 h-6" /> {t.checkout}
              </h2>

              <form onSubmit={handleCheckout} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> {t.shippingAddress}
                  </label>
                  <textarea 
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500 h-24"
                    placeholder={t.enterAddress}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-3">{t.paymentMethod}</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      type="button"
                      onClick={() => setPayment('card')}
                      className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${payment === 'card' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-zinc-100 hover:border-zinc-200'}`}
                    >
                      <CreditCard className="w-6 h-6" />
                      <span className="text-sm font-medium">{t.creditCard}</span>
                    </button>
                    <button 
                      type="button"
                      onClick={() => setPayment('cash')}
                      className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${payment === 'cash' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-zinc-100 hover:border-zinc-200'}`}
                    >
                      <Package className="w-6 h-6" />
                      <span className="text-sm font-medium">{t.cashOnDelivery}</span>
                    </button>
                  </div>
                </div>

                <div className="bg-zinc-50 p-4 rounded-2xl flex justify-between items-center">
                  <span className="text-zinc-500">{t.total}</span>
                  <span className="text-xl font-bold text-zinc-900">${cart?.total.toFixed(2)}</span>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all"
                >
                  {t.completeOrder}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const OrdersModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const auth = useContext(AuthContext);
  const langContext = useContext(LanguageContext);
  const t = langContext?.t;

  useEffect(() => {
    if (isOpen && auth?.user) {
      fetch(`/api/orders?user_id=${auth.user.id}&role=${auth.user.role}`)
        .then(res => res.json())
        .then(setOrders);
    }
  }, [isOpen, auth]);

  const updateStatus = async (id: number, status: string) => {
    const res = await fetch(`/api/orders/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (res.ok) {
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status: status as any } : o));
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4 text-amber-500" />;
      case 'processing': return <Package className="w-4 h-4 text-blue-500" />;
      case 'shipped': return <Truck className="w-4 h-4 text-indigo-500" />;
      case 'delivered': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      default: return <X className="w-4 h-4 text-zinc-400" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-zinc-900/60 backdrop-blur-md" />
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-white w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden max-h-[80vh] flex flex-col">
            <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
                <History className="w-6 h-6" /> {auth?.user?.role === 'admin' ? t.allOrders : t.myOrders}
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-12 text-zinc-400">No orders found.</div>
              ) : (
                orders.map(order => (
                  <div key={order.id} className="p-5 rounded-2xl border border-zinc-100 bg-zinc-50/50 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Order #{order.id}</p>
                        <p className="text-sm font-medium text-zinc-600">{new Date(order.created_at).toLocaleDateString()}</p>
                        {auth?.user?.role === 'admin' && <p className="text-sm font-bold text-emerald-600">{order.email}</p>}
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="text-lg font-bold text-zinc-900">${order.total.toFixed(2)}</span>
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-zinc-100 text-xs font-bold capitalize">
                          {getStatusIcon(order.status)}
                          {t.status[order.status]}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-zinc-500">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <p>{order.address}</p>
                    </div>
                    {auth?.user?.role === 'admin' && (
                      <div className="pt-3 flex gap-2 overflow-x-auto pb-1">
                        {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
                          <button
                            key={s}
                            onClick={() => updateStatus(order.id, s)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${order.status === s ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200 hover:border-zinc-400'}`}
                          >
                            {t.status[s as keyof typeof t.status]}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const StatsModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [stats, setStats] = useState<any>(null);
  const langContext = useContext(LanguageContext);
  const t = langContext?.t;

  useEffect(() => {
    if (isOpen) {
      fetch('/api/admin/stats')
        .then(res => res.json())
        .then(data => setStats(data));
    }
  }, [isOpen]);

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-900/60 backdrop-blur-md"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            <div className="p-8 border-b border-zinc-100 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-emerald-600" /> {t.salesStats}
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-zinc-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {!stats ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="w-10 h-10 animate-spin text-emerald-600" />
                </div>
              ) : (
                <>
                  {/* Summary Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 rounded-3xl bg-emerald-50 border border-emerald-100">
                      <p className="text-sm font-bold text-emerald-600 uppercase tracking-wider mb-1">{t.totalRevenue}</p>
                      <p className="text-4xl font-black text-emerald-900">${stats.totalRevenue.toFixed(2)}</p>
                    </div>
                    <div className="p-6 rounded-3xl bg-blue-50 border border-blue-100">
                      <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-1">{t.totalOrders}</p>
                      <p className="text-4xl font-black text-blue-900">{stats.totalOrders}</p>
                    </div>
                  </div>

                  {/* Daily Sales Chart */}
                  <div className="p-6 rounded-3xl border border-zinc-100 bg-zinc-50/50">
                    <h3 className="text-lg font-bold text-zinc-900 mb-6">{t.dailySales}</h3>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stats.dailySales}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                          <XAxis 
                            dataKey="date" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 12, fill: '#6b7280' }}
                            dy={10}
                          />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 12, fill: '#6b7280' }}
                          />
                          <Tooltip 
                            contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            cursor={{ fill: 'rgba(16, 185, 129, 0.1)' }}
                          />
                          <Bar dataKey="total" fill="#10b981" radius={[8, 8, 0, 0]} barSize={40} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Status Distribution */}
                  <div className="p-6 rounded-3xl border border-zinc-100 bg-zinc-50/50">
                    <h3 className="text-lg font-bold text-zinc-900 mb-6">{t.orderStatus}</h3>
                    <div className="h-[300px] w-full flex flex-col md:flex-row items-center">
                      <div className="h-full w-full md:w-1/2">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={stats.statusStats}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={100}
                              paddingAngle={5}
                              dataKey="count"
                              nameKey="status"
                            >
                              {stats.statusStats.map((entry: any, index: number) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip 
                              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="w-full md:w-1/2 grid grid-cols-2 gap-4 p-4">
                        {stats.statusStats.map((item: any, index: number) => (
                          <div key={item.status} className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                            <span className="text-sm font-medium text-zinc-600 capitalize">{t.status[item.status]}</span>
                            <span className="text-sm font-bold text-zinc-900 ml-auto">{item.count}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const ChatBubble = ({ user, socket }: { user: User, socket: WebSocket | null }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const langContext = useContext(LanguageContext);
  const t = langContext?.t;
  const scrollRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      fetch(`/api/messages/${user.id}`)
        .then(res => res.json())
        .then(data => setMessages(data));
    }
  }, [isOpen, user.id]);

  useEffect(() => {
    if (socket) {
      const handleMessage = (event: MessageEvent) => {
        const data = JSON.parse(event.data);
        if (data.type === 'chat' && data.message.user_id === user.id) {
          setMessages(prev => [...prev, data.message]);
        }
      };
      socket.addEventListener('message', handleMessage);
      return () => socket.removeEventListener('message', handleMessage);
    }
  }, [socket, user.id]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !socket) return;

    const msg = {
      type: 'chat',
      user_id: user.id,
      sender_id: user.id,
      content: input
    };
    socket.send(JSON.stringify(msg));
    setInput('');
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-80 sm:w-96 h-[500px] bg-white rounded-3xl shadow-2xl border border-zinc-100 overflow-hidden flex flex-col"
          >
            <div className="p-4 bg-zinc-900 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold">BrotherBuy Support</p>
                  <p className="text-[10px] text-zinc-400">Online</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/10 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-50">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender_id === user.id ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.sender_id === user.id 
                      ? 'bg-emerald-600 text-white rounded-tr-none' 
                      : 'bg-white text-zinc-900 shadow-sm border border-zinc-100 rounded-tl-none'
                  }`}>
                    {msg.content}
                    <p className={`text-[10px] mt-1 ${msg.sender_id === user.id ? 'text-emerald-200' : 'text-zinc-400'}`}>
                      {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={sendMessage} className="p-4 bg-white border-t border-zinc-100 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.typeMessage}
                className="flex-1 bg-zinc-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500"
              />
              <button type="submit" className="bg-emerald-600 text-white p-2 rounded-xl hover:bg-emerald-700 transition-colors">
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-zinc-900 text-white rounded-full shadow-2xl flex items-center justify-center relative group"
      >
        <MessageCircle className="w-8 h-8 group-hover:rotate-12 transition-transform" />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white" />
      </motion.button>
    </div>
  );
};

const AdminChatModal = ({ isOpen, onClose, user, socket }: { isOpen: boolean, onClose: () => void, user: User, socket: WebSocket | null }) => {
  const [chats, setChats] = useState<any[]>([]);
  const [selectedChat, setSelectedChat] = useState<any>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const langContext = useContext(LanguageContext);
  const t = langContext?.t;
  const scrollRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      fetch('/api/admin/chats')
        .then(res => res.json())
        .then(data => setChats(data));
    }
  }, [isOpen]);

  useEffect(() => {
    if (selectedChat) {
      fetch(`/api/messages/${selectedChat.id}`)
        .then(res => res.json())
        .then(data => setMessages(data));
    }
  }, [selectedChat]);

  useEffect(() => {
    if (socket) {
      const handleMessage = (event: MessageEvent) => {
        const data = JSON.parse(event.data);
        if (data.type === 'chat') {
          if (selectedChat && data.message.user_id === selectedChat.id) {
            setMessages(prev => [...prev, data.message]);
          }
          // Update chat list
          setChats(prev => {
            const existing = prev.find(c => c.id === data.message.user_id);
            if (existing) {
              return [
                { ...existing, last_message: data.message.content, last_time: data.message.created_at },
                ...prev.filter(c => c.id !== data.message.user_id)
              ];
            }
            return prev;
          });
        }
      };
      socket.addEventListener('message', handleMessage);
      return () => socket.removeEventListener('message', handleMessage);
    }
  }, [socket, selectedChat]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !socket || !selectedChat) return;

    const msg = {
      type: 'chat',
      user_id: selectedChat.id,
      sender_id: user.id,
      content: input
    };
    socket.send(JSON.stringify(msg));
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-900/60 backdrop-blur-md"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden flex h-[80vh]"
          >
            {/* Sidebar */}
            <div className="w-1/3 border-r border-zinc-100 flex flex-col bg-zinc-50/50">
              <div className="p-6 border-b border-zinc-100">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-emerald-600" /> {t.adminChat}
                </h2>
              </div>
              <div className="flex-1 overflow-y-auto">
                {chats.length === 0 ? (
                  <div className="p-10 text-center text-zinc-400 text-sm">{t.noChats}</div>
                ) : (
                  chats.map(chat => (
                    <button
                      key={chat.id}
                      onClick={() => setSelectedChat(chat)}
                      className={`w-full p-4 text-left border-b border-zinc-100 transition-colors flex gap-3 items-center ${selectedChat?.id === chat.id ? 'bg-white shadow-sm' : 'hover:bg-zinc-100'}`}
                    >
                      <div className="w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center font-bold text-zinc-500">
                        {chat.email[0].toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-zinc-900 truncate">{chat.email}</p>
                        <p className="text-xs text-zinc-500 truncate">{chat.last_message}</p>
                      </div>
                      <p className="text-[10px] text-zinc-400 whitespace-nowrap">
                        {new Date(chat.last_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-white">
              {selectedChat ? (
                <>
                  <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                        {selectedChat.email[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-zinc-900">{selectedChat.email}</p>
                        <p className="text-xs text-emerald-500 font-medium">Active Now</p>
                      </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
                      <X className="w-5 h-5 text-zinc-500" />
                    </button>
                  </div>

                  <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-zinc-50/30">
                    {messages.map((msg) => (
                      <div 
                        key={msg.id} 
                        className={`flex ${msg.sender_id === user.id ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[70%] p-4 rounded-2xl text-sm ${
                          msg.sender_id === user.id 
                            ? 'bg-zinc-900 text-white rounded-tr-none shadow-lg' 
                            : 'bg-white text-zinc-900 shadow-sm border border-zinc-100 rounded-tl-none'
                        }`}>
                          {msg.content}
                          <p className={`text-[10px] mt-1 ${msg.sender_id === user.id ? 'text-zinc-400' : 'text-zinc-400'}`}>
                            {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={sendMessage} className="p-6 bg-white border-t border-zinc-100 flex gap-3">
                    <input
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={t.typeMessage}
                      className="flex-1 bg-zinc-100 border-none rounded-2xl px-6 py-3 text-sm focus:ring-2 focus:ring-emerald-500"
                    />
                    <button type="submit" className="bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-emerald-700 transition-all flex items-center gap-2">
                      {t.send} <Send className="w-4 h-4" />
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-zinc-400 p-10 text-center">
                  <MessageCircle className="w-20 h-20 mb-4 opacity-10" />
                  <p className="text-lg font-medium">Select a conversation to start chatting</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- Main App ---

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem('lang') as Language) || 'en');
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [settings, setSettings] = useState<any>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const q = searchQuery.toLowerCase();
    return products.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.name_vi.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.description_vi.toLowerCase().includes(q)
    );
  }, [products, searchQuery]);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/settings');
      const data = await res.json();
      setSettings(data);
    } catch (err) {
      console.error("Failed to fetch settings", err);
    }
  };

  const updateSettings = async (updates: any) => {
    const res = await fetch('/api/settings', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    if (res.ok) {
      fetchSettings();
    }
  };

  useEffect(() => {
    if (user) {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${protocol}//${window.location.host}`);
      ws.onopen = () => {
        ws.send(JSON.stringify({ type: 'auth', userId: user.id }));
      };
      setSocket(ws);
      return () => ws.close();
    } else {
      setSocket(null);
    }
  }, [user]);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  const t = translations[lang];

  useEffect(() => {
    fetchProducts();
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const fetchProducts = async () => {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  };

  const deleteProduct = async (id: number) => {
    const res = await fetch(`/api/products/${id}`, {
      method: 'DELETE'
    });
    if (res.ok) {
      fetchProducts();
    }
  };

  const authValue = {
    user,
    login: async (email: string, pass: string) => {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass })
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
      } else {
        throw new Error('Invalid credentials');
      }
    },
    register: async (email: string, pass: string) => {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass })
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        localStorage.setItem('user', JSON.stringify(data.user));
      } else {
        throw new Error('Email already exists');
      }
    },
    logout: () => {
      setUser(null);
      localStorage.removeItem('user');
    }
  };

  const cartValue = {
    cart,
    addToCart: (p: Product) => {
      setCart(prev => {
        const existing = prev.find(item => item.id === p.id);
        if (existing) {
          return prev.map(item => item.id === p.id ? { ...item, quantity: item.quantity + 1 } : item);
        }
        return [...prev, { ...p, quantity: 1 }];
      });
    },
    removeFromCart: (id: number) => {
      setCart(prev => prev.filter(item => item.id !== id));
    },
    clearCart: () => setCart([]),
    total: cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  };

  const langValue = { lang, setLang, t };
  const settingsValue = { settings, updateSettings };

  return (
    <LanguageContext.Provider value={langValue}>
    <SettingsContext.Provider value={settingsValue}>
    <AuthContext.Provider value={authValue}>
      <CartContext.Provider value={cartValue}>
        <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 relative">
          {/* Background Image & Decorations */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            <img 
              src={settings?.hero_image || "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&q=80&w=1920&h=1080"} 
              className="absolute inset-0 w-full h-full object-cover opacity-[0.08] grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
              alt="background"
            />
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-400/20 blur-[120px] rounded-full animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-400/20 blur-[120px] rounded-full animate-pulse delay-700" />
            <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-fuchsia-400/10 blur-[100px] rounded-full animate-bounce" />
          </div>

          <Sidebar 
            onOpenCart={() => setIsCartOpen(true)} 
            onOpenAuth={() => setIsAuthOpen(true)}
            onOpenAdmin={() => setIsAdminOpen(true)}
            onOpenOrders={() => setIsOrdersOpen(true)}
            onOpenStats={() => setIsStatsOpen(true)}
            onOpenChat={() => setIsChatOpen(true)}
            onOpenSettings={() => setIsSettingsOpen(true)}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          
          <AnimatePresence mode="wait">
            <motion.div key={location.pathname} className="pl-4">
              <Routes location={location}>
                <Route path="/" element={
                  <motion.main 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="pt-20 pb-20 px-6 max-w-7xl mx-auto relative z-10"
                  >
                    <div className="mb-16 text-center sm:text-left">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-bold mb-6"
                      >
                        <ShieldCheck className="w-4 h-4" /> {lang === 'en' ? settings?.trusted_text_en : settings?.trusted_text_vi}
                      </motion.div>
                      <h1 className="text-6xl sm:text-7xl font-black tracking-tight mb-6 text-zinc-900">
                        {lang === 'en' ? settings?.hero_title_en : settings?.hero_title_vi} <span className="text-emerald-600">{lang === 'en' ? settings?.hero_accent_en : settings?.hero_accent_vi}</span>
                      </h1>
                      <p className="text-zinc-500 text-xl max-w-2xl leading-relaxed">
                        {lang === 'en' ? settings?.hero_subtitle_en : settings?.hero_subtitle_vi}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                      {filteredProducts.map(product => (
                        <ProductCard 
                          key={product.id} 
                          product={product} 
                          onAdd={(p) => cartValue.addToCart(p)} 
                          onDelete={deleteProduct}
                          onEdit={(p) => {
                            setEditingProduct(p);
                            setIsAdminOpen(true);
                          }}
                          isAdmin={user?.role === 'admin'}
                        />
                      ))}
                    </div>
                  </motion.main>
                } />
                <Route path="/product/:id" element={<ProductDetail />} />
              </Routes>
            </motion.div>
          </AnimatePresence>

          <CartDrawer 
            isOpen={isCartOpen} 
            onClose={() => setIsCartOpen(false)} 
            onCheckout={() => {
              if (!user) {
                setIsAuthOpen(true);
              } else {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }
            }}
          />

          <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
          <AdminPanel 
            isOpen={isAdminOpen} 
            onClose={() => {
              setIsAdminOpen(false);
              setEditingProduct(null);
            }} 
            onProductAdded={fetchProducts} 
            productToEdit={editingProduct}
          />
          <OrdersModal isOpen={isOrdersOpen} onClose={() => setIsOrdersOpen(false)} />
          <StatsModal isOpen={isStatsOpen} onClose={() => setIsStatsOpen(false)} />
          <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
          <AdminChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} user={user!} socket={socket} />
          <CheckoutModal 
            isOpen={isCheckoutOpen} 
            onClose={() => setIsCheckoutOpen(false)} 
            onComplete={() => {
              setIsCheckoutOpen(false);
              setIsSuccess(true);
              setTimeout(() => setIsSuccess(false), 5000);
            }}
          />

          <AnimatePresence>
            {isSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-8 py-4 rounded-2xl shadow-2xl z-[200] flex items-center gap-3 font-bold"
              >
                <ShieldCheck className="w-6 h-6" /> {t.orderPlaced}
              </motion.div>
            )}
          </AnimatePresence>

          {user && user.role === 'user' && <ChatBubble user={user} socket={socket} />}
        </div>
      </CartContext.Provider>
    </AuthContext.Provider>
    </SettingsContext.Provider>
    </LanguageContext.Provider>
  );
}
