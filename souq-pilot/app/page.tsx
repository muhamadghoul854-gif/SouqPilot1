'use client'

import { useState, useEffect, useRef } from 'react'
import {
  ShoppingBag, Search, Menu, X, Star, ArrowLeft, ChevronDown,
  Truck, Shield, RotateCcw, Headphones, Instagram, Twitter,
  Facebook, Mail, Phone, MapPin, Heart, Eye, Zap, Award, Globe
} from 'lucide-react'

// ─── DATA ───────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'الرئيسية', href: '#home' },
  { label: 'المنتجات', href: '#products' },
  { label: 'الخدمات', href: '#services' },
  { label: 'عن المتجر', href: '#about' },
  { label: 'تواصل معنا', href: '#contact' },
]

const PRODUCTS = [
  {
    id: 1,
    name: 'ساعة كلاسيكية فاخرة',
    nameEn: 'Classic Luxury Watch',
    price: '2,499',
    originalPrice: '3,200',
    category: 'إكسسوارات',
    rating: 4.9,
    reviews: 128,
    badge: 'الأكثر مبيعاً',
    emoji: '⌚',
    gradient: 'from-amber-900/20 to-yellow-900/20',
  },
  {
    id: 2,
    name: 'عطر شرقي أصيل',
    nameEn: 'Oriental Perfume',
    price: '899',
    originalPrice: '1,200',
    category: 'عطور',
    rating: 4.8,
    reviews: 96,
    badge: 'جديد',
    emoji: '🏺',
    gradient: 'from-purple-900/20 to-pink-900/20',
  },
  {
    id: 3,
    name: 'حقيبة جلد طبيعي',
    nameEn: 'Genuine Leather Bag',
    price: '1,750',
    originalPrice: null,
    category: 'حقائب',
    rating: 4.7,
    reviews: 74,
    badge: 'حصري',
    emoji: '👜',
    gradient: 'from-stone-900/20 to-amber-900/20',
  },
  {
    id: 4,
    name: 'خاتم ذهبي مرصع',
    nameEn: 'Diamond Gold Ring',
    price: '5,200',
    originalPrice: '6,800',
    category: 'مجوهرات',
    rating: 5.0,
    reviews: 52,
    badge: 'مميز',
    emoji: '💍',
    gradient: 'from-yellow-900/20 to-amber-900/20',
  },
  {
    id: 5,
    name: 'نظارة شمسية إيطالية',
    nameEn: 'Italian Sunglasses',
    price: '680',
    originalPrice: '950',
    category: 'إكسسوارات',
    rating: 4.6,
    reviews: 110,
    badge: null,
    emoji: '🕶️',
    gradient: 'from-gray-900/20 to-slate-900/20',
  },
  {
    id: 6,
    name: 'سجادة فارسية يدوية',
    nameEn: 'Handmade Persian Rug',
    price: '3,100',
    originalPrice: null,
    category: 'ديكور',
    rating: 4.9,
    reviews: 38,
    badge: 'صناعة يدوية',
    emoji: '🪞',
    gradient: 'from-red-900/20 to-orange-900/20',
  },
]

const SERVICES = [
  {
    icon: Truck,
    title: 'شحن مجاني',
    desc: 'توصيل مجاني لجميع الطلبات فوق ٥٠٠ ريال إلى أي مكان في العالم العربي',
  },
  {
    icon: Shield,
    title: 'ضمان الجودة',
    desc: 'كل منتج يمر بفحص جودة صارم قبل وصوله إليك لضمان أعلى معايير التميز',
  },
  {
    icon: RotateCcw,
    title: 'إرجاع سهل',
    desc: 'سياسة إرجاع مرنة خلال ٣٠ يوماً بدون أسئلة أو تعقيدات',
  },
  {
    icon: Headphones,
    title: 'دعم على مدار الساعة',
    desc: 'فريقنا المتخصص متاح ٢٤/٧ للإجابة على استفساراتك وتقديم المساعدة',
  },
]

const STATS = [
  { value: '50K+', label: 'عميل سعيد' },
  { value: '1,200+', label: 'منتج فاخر' },
  { value: '15+', label: 'دولة نخدمها' },
  { value: '4.9', label: 'تقييم العملاء' },
]

// ─── HOOKS ──────────────────────────────────────────────────────────────────

function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )
    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// ─── COMPONENTS ─────────────────────────────────────────────────────────────

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartCount] = useState(3)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-xl border-b border-yellow-600/20 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-yellow-500 to-amber-700 flex items-center justify-center shadow-lg shadow-yellow-600/30">
            <span className="text-black font-bold text-sm font-display">S</span>
          </div>
          <div>
            <span className="font-display text-xl text-white tracking-wider">Souq</span>
            <span className="font-display text-xl text-gold-shimmer ml-1" style={{ color: '#d4a017' }}>Pilot</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-body font-medium text-gray-300 hover:text-yellow-400 transition-colors duration-300 tracking-wide relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-yellow-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="hidden md:flex text-gray-400 hover:text-yellow-400 transition-colors duration-300 p-2">
            <Search size={20} />
          </button>
          <button className="relative p-2 text-gray-400 hover:text-yellow-400 transition-colors duration-300">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-yellow-500 text-black text-xs font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button
            className="lg:hidden text-gray-400 hover:text-yellow-400 transition-colors duration-300 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-500 overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-4 bg-black/95 border-t border-yellow-600/20 space-y-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2 text-gray-300 hover:text-yellow-400 transition-colors font-body text-sm tracking-wide"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}

function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background orbs */}
      <div
        className="orb w-96 h-96 top-1/4 right-1/4 opacity-15"
        style={{ background: 'radial-gradient(circle, #d4a017 0%, transparent 70%)' }}
      />
      <div
        className="orb w-64 h-64 bottom-1/4 left-1/4 opacity-10"
        style={{ background: 'radial-gradient(circle, #e9c46a 0%, transparent 70%)' }}
      />
      <div
        className="orb w-48 h-48 top-1/3 left-1/3 opacity-8"
        style={{ background: 'radial-gradient(circle, #b8860b 0%, transparent 70%)' }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,160,23,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,160,23,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6 pt-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-600/40 bg-yellow-600/10 mb-8">
          <Zap size={14} className="text-yellow-400" />
          <span className="text-yellow-400 text-xs font-body font-medium tracking-widest uppercase">
            منصة التجارة الفاخرة الأولى
          </span>
        </div>

        {/* Title */}
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-white leading-none mb-6 tracking-tight">
          <span className="block">اكتشف</span>
          <span
            className="block text-gold-shimmer"
            style={{
              background: 'linear-gradient(90deg, #d4a017, #f5d98b, #d4a017, #e9c46a, #d4a017)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'shimmer 3s linear infinite',
            }}
          >
            الفخامة
          </span>
          <span className="block text-gray-400">الحقيقية</span>
        </h1>

        {/* Tagline */}
        <p className="font-body text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          منتجات مختارة بعناية فائقة، جودة لا تُضاهى، وتجربة تسوق تليق بذوقك الرفيع
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#products"
            className="btn-gold px-8 py-4 rounded-none text-sm font-semibold tracking-widest inline-flex items-center gap-3 group"
            style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
          >
            تسوق الآن
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
          </a>
          <a
            href="#about"
            className="btn-outline-gold px-8 py-4 text-sm font-medium tracking-widest inline-flex items-center gap-3"
          >
            اعرف أكثر
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-20 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-gray-500 text-xs tracking-widest uppercase font-body">اسحب للأسفل</span>
          <ChevronDown size={18} className="text-yellow-600" />
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-yellow-600/20 bg-black/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="font-display text-2xl md:text-3xl font-bold"
                  style={{ color: '#d4a017' }}
                >
                  {stat.value}
                </div>
                <div className="text-gray-500 text-xs font-body tracking-wide mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductsSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [likedIds, setLikedIds] = useState<number[]>([])

  const toggleLike = (id: number) => {
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  return (
    <section id="products" className="py-28 px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16 animate-on-scroll">
        <span className="text-yellow-600 text-xs font-body tracking-widest uppercase font-medium mb-3 block">
          مجموعتنا المختارة
        </span>
        <h2 className="font-display text-5xl md:text-6xl text-white mb-4">
          منتجات <span style={{ color: '#d4a017' }}>مميزة</span>
        </h2>
        <div className="divider-gold w-32 mx-auto mt-6" />
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRODUCTS.map((product, index) => (
          <div
            key={product.id}
            className={`card-luxury relative overflow-hidden cursor-pointer animate-on-scroll`}
            style={{ animationDelay: `${index * 0.1}s` }}
            onMouseEnter={() => setHoveredId(product.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Product Image Area */}
            <div
              className={`relative h-56 bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}
            >
              <span
                className={`text-7xl transition-transform duration-500 ${
                  hoveredId === product.id ? 'scale-110 -translate-y-2' : 'scale-100'
                }`}
                style={{ filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.5))' }}
              >
                {product.emoji}
              </span>

              {/* Badge */}
              {product.badge && (
                <div
                  className="absolute top-4 right-4 px-3 py-1 text-xs font-body font-semibold tracking-wide"
                  style={{
                    background: 'linear-gradient(135deg, #d4a017, #e9c46a)',
                    color: '#0a0a0a',
                    clipPath: 'polygon(0 0, 100% 0, calc(100% - 6px) 100%, 0 100%)',
                  }}
                >
                  {product.badge}
                </div>
              )}

              {/* Actions on hover */}
              <div
                className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-3 transition-opacity duration-300 ${
                  hoveredId === product.id ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <button
                  className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-yellow-500/20 hover:border-yellow-500 transition-all duration-200"
                  onClick={() => toggleLike(product.id)}
                >
                  <Heart
                    size={16}
                    className={likedIds.includes(product.id) ? 'text-red-400 fill-red-400' : 'text-white'}
                  />
                </button>
                <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-yellow-500/20 hover:border-yellow-500 transition-all duration-200">
                  <Eye size={16} className="text-white" />
                </button>
              </div>
            </div>

            {/* Product Info */}
            <div className="p-5">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <span className="text-yellow-600/80 text-xs font-body tracking-wide">{product.category}</span>
                  <h3 className="text-white font-display text-xl leading-tight mt-1">{product.name}</h3>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
                  />
                ))}
                <span className="text-gray-500 text-xs font-body ml-1">({product.reviews})</span>
              </div>

              {/* Price & CTA */}
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl" style={{ color: '#d4a017' }}>
                    {product.price}
                  </span>
                  <span className="text-gray-600 text-xs font-body">ر.س</span>
                  {product.originalPrice && (
                    <span className="text-gray-600 text-sm font-body line-through">{product.originalPrice}</span>
                  )}
                </div>
                <button className="btn-gold px-4 py-2 text-xs font-semibold tracking-wider flex items-center gap-1.5">
                  <ShoppingBag size={13} />
                  أضف
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All */}
      <div className="text-center mt-14 animate-on-scroll">
        <button className="btn-outline-gold px-10 py-4 text-sm tracking-widest font-medium">
          عرض جميع المنتجات
        </button>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-950/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-yellow-600 text-xs font-body tracking-widest uppercase font-medium mb-3 block">
            لماذا تختارنا
          </span>
          <h2 className="font-display text-5xl md:text-6xl text-white mb-4">
            خدماتنا <span style={{ color: '#d4a017' }}>المميزة</span>
          </h2>
          <div className="divider-gold w-32 mx-auto mt-6" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={service.title}
              className="card-luxury p-8 text-center group animate-on-scroll"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div
                className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center border border-yellow-600/30 transition-all duration-400 group-hover:border-yellow-500 group-hover:shadow-lg group-hover:shadow-yellow-600/20"
                style={{ background: 'rgba(212,160,23,0.08)' }}
              >
                <service.icon size={28} className="text-yellow-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="font-display text-xl text-white mb-3">{service.title}</h3>
              <p className="text-gray-500 text-sm font-body leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" className="py-28 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Visual */}
        <div className="relative animate-on-scroll order-2 lg:order-1">
          <div
            className="relative rounded-none overflow-hidden border border-yellow-600/20"
            style={{ clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))' }}
          >
            <div className="h-96 bg-gradient-to-br from-yellow-950/30 via-amber-950/20 to-stone-900 flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4" style={{ filter: 'drop-shadow(0 0 30px rgba(212,160,23,0.4))' }}>
                  🏛️
                </div>
                <div className="font-display text-3xl text-yellow-500/60">منذ ٢٠١٩</div>
              </div>
            </div>
          </div>
          {/* Decorative corner */}
          <div
            className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2"
            style={{ borderColor: '#d4a017' }}
          />
          <div
            className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2"
            style={{ borderColor: '#d4a017' }}
          />
        </div>

        {/* Right: Content */}
        <div className="animate-on-scroll order-1 lg:order-2">
          <span className="text-yellow-600 text-xs font-body tracking-widest uppercase font-medium mb-4 block">
            قصتنا
          </span>
          <h2 className="font-display text-5xl text-white leading-tight mb-6">
            رحلة نحو <br />
            <span style={{ color: '#d4a017' }}>الكمال</span>
          </h2>
          <div className="divider-gold w-20 mb-8" />
          <p className="text-gray-400 font-body leading-relaxed mb-6 text-base">
            منذ انطلاقنا عام ٢٠١٩، ونحن نؤمن بأن التسوق الإلكتروني يستحق أن يكون تجربة فاخرة وممتعة. جمعنا أفضل المنتجات من جميع أنحاء العالم لنقدمها لك بكل سهولة ويسر.
          </p>
          <p className="text-gray-500 font-body leading-relaxed mb-10 text-sm">
            كل منتج في متجرنا يمر بعملية انتقاء دقيقة تضمن الجودة والأصالة. نحن لا نبيع منتجات فقط، بل نقدم تجارب لا تُنسى.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            {[
              { icon: Award, text: 'جودة مضمونة' },
              { icon: Globe, text: 'شحن دولي' },
              { icon: Shield, text: 'دفع آمن ١٠٠%' },
              { icon: Heart, text: 'رضا العميل أولاً' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <item.icon size={16} style={{ color: '#d4a017' }} />
                <span className="text-gray-300 text-sm font-body">{item.text}</span>
              </div>
            ))}
          </div>

          <button className="btn-gold px-8 py-4 text-sm tracking-widest font-semibold">
            اعرف المزيد عنا
          </button>
        </div>
      </div>
    </section>
  )
}

function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = () => {
    if (email.includes('@')) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div
        className="max-w-4xl mx-auto relative rounded-none border border-yellow-600/30 p-12 md:p-16 text-center animate-on-scroll"
        style={{
          background: 'linear-gradient(135deg, rgba(212,160,23,0.05) 0%, rgba(0,0,0,0.8) 50%, rgba(212,160,23,0.05) 100%)',
          clipPath: 'polygon(16px 0%, 100% 0%, calc(100% - 16px) 100%, 0% 100%)',
        }}
      >
        <Mail size={40} className="mx-auto mb-6" style={{ color: '#d4a017' }} />
        <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
          كن أول من <span style={{ color: '#d4a017' }}>يعلم</span>
        </h2>
        <p className="text-gray-400 font-body mb-10 text-base">
          اشترك في نشرتنا البريدية واحصل على خصم ١٥٪ على أول طلب لك
        </p>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-600/20 border border-yellow-600/40 text-yellow-400 font-body">
            ✓ شكراً! سيصلك بريدنا قريباً
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="بريدك الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-5 py-3 bg-white/5 border border-yellow-600/20 text-white font-body text-sm placeholder-gray-600 focus:outline-none focus:border-yellow-500 transition-colors"
              style={{ direction: 'rtl' }}
              onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
            />
            <button onClick={handleSubscribe} className="btn-gold px-6 py-3 text-sm font-semibold tracking-wider whitespace-nowrap">
              اشترك الآن
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12 animate-on-scroll">
        <h2 className="font-display text-5xl text-white mb-4">
          تواصل <span style={{ color: '#d4a017' }}>معنا</span>
        </h2>
        <div className="divider-gold w-24 mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-on-scroll">
        {[
          { icon: Phone, title: 'اتصل بنا', info: '+966 11 234 5678', sub: 'الأحد - الخميس، ٩ص - ٦م' },
          { icon: Mail, title: 'راسلنا', info: 'hello@souqpilot.com', sub: 'رد خلال ٢٤ ساعة' },
          { icon: MapPin, title: 'موقعنا', info: 'الرياض، المملكة العربية السعودية', sub: 'الطابق الخامس، برج الأعمال' },
        ].map((item) => (
          <div key={item.title} className="card-luxury p-8 text-center group">
            <div
              className="w-14 h-14 rounded-full mx-auto mb-5 flex items-center justify-center border border-yellow-600/30 group-hover:border-yellow-500 transition-colors"
              style={{ background: 'rgba(212,160,23,0.08)' }}
            >
              <item.icon size={22} style={{ color: '#d4a017' }} />
            </div>
            <h3 className="font-display text-lg text-white mb-2">{item.title}</h3>
            <p className="text-yellow-400/80 font-body text-sm mb-1">{item.info}</p>
            <p className="text-gray-600 font-body text-xs">{item.sub}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-yellow-600/20 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-500 to-amber-700 flex items-center justify-center">
                <span className="text-black font-bold text-xs">S</span>
              </div>
              <span className="font-display text-xl text-white">
                Souq <span style={{ color: '#d4a017' }}>Pilot</span>
              </span>
            </div>
            <p className="text-gray-500 font-body text-sm leading-relaxed mb-6 max-w-xs">
              منصتك الأولى للتسوق الفاخر. نجلب لك أفضل المنتجات بأعلى معايير الجودة.
            </p>
            <div className="flex items-center gap-3">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-full border border-yellow-600/30 flex items-center justify-center text-gray-500 hover:border-yellow-500 hover:text-yellow-400 transition-all duration-300"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-white mb-4 text-lg">روابط سريعة</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-gray-500 hover:text-yellow-400 text-sm font-body transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display text-white mb-4 text-lg">الفئات</h4>
            <ul className="space-y-2">
              {['إكسسوارات', 'عطور', 'حقائب', 'مجوهرات', 'ديكور'].map((cat) => (
                <li key={cat}>
                  <a href="#products" className="text-gray-500 hover:text-yellow-400 text-sm font-body transition-colors">
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="divider-gold mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs font-body">
            © ٢٠٢٤ Souq Pilot. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-6">
            {['سياسة الخصوصية', 'شروط الاستخدام', 'سياسة الإرجاع'].map((item) => (
              <a key={item} href="#" className="text-gray-600 hover:text-yellow-400 text-xs font-body transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── MAIN PAGE ───────────────────────────────────────────────────────────────

export default function Home() {
  useScrollAnimation()

  return (
    <main className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <div className="divider-gold" />
      <ProductsSection />
      <div className="divider-gold" />
      <ServicesSection />
      <div className="divider-gold" />
      <AboutSection />
      <NewsletterSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
