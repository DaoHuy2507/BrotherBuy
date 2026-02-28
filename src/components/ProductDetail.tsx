import React, { useContext, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, ShieldCheck, Truck, Clock, Star } from 'lucide-react';
import { Product } from '../types';
import { LanguageContext, CartContext } from '../App';

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const langContext = useContext(LanguageContext);
  const cartContext = useContext(CartContext);
  const t = langContext?.t;
  const lang = langContext?.lang || 'en';

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold text-zinc-900">Product not found</h2>
        <Link to="/" className="text-emerald-600 font-bold hover:underline">{t.backToShop}</Link>
      </div>
    );
  }

  const displayName = lang === 'vi' ? product.name_vi : product.name;
  const displayDesc = lang === 'vi' ? product.description_vi : product.description;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 px-6 max-w-7xl mx-auto"
    >
      <button 
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors font-medium"
      >
        <ArrowLeft className="w-5 h-5" /> {t.backToShop}
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Featured Image Section */}
        <motion.div 
          layoutId={`product-image-${product.id}`}
          className="relative aspect-square rounded-[40px] overflow-hidden bg-white shadow-2xl border border-white/20"
        >
          <img 
            src={product.image_url} 
            alt={displayName}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </motion.div>

        {/* Content Section */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <span className="text-sm font-bold text-zinc-400">4.9 (120+ reviews)</span>
            </div>
            <h1 className="text-5xl font-black tracking-tight text-zinc-900 mb-4 leading-tight">
              {displayName}
            </h1>
            <p className="text-3xl font-black text-emerald-600 mb-6">
              ${product.price.toFixed(2)}
            </p>
            <p className="text-zinc-500 text-lg leading-relaxed mb-8">
              {displayDesc}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
          >
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 flex flex-col items-center text-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Original</span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 flex flex-col items-center text-center gap-2">
              <Truck className="w-6 h-6 text-blue-600" />
              <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider">Fast Shipping</span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 flex flex-col items-center text-center gap-2">
              <Clock className="w-6 h-6 text-amber-600" />
              <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider">24/7 Support</span>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => cartContext?.addToCart(product)}
            className="w-full bg-zinc-900 text-white py-6 rounded-3xl font-black text-xl hover:bg-emerald-600 transition-all shadow-xl flex items-center justify-center gap-3"
          >
            <ShoppingCart className="w-6 h-6" /> {t.addToCart}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
