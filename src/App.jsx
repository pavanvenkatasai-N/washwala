import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Truck,
  ShieldCheck,
  Sparkles,
  Leaf,
  Star,
  Users,
  Package,
  Building2,
  MessageCircle,
  ChevronRight,
  X,
  ChevronDown,
  Droplets,
  Wind,
  Gift,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  Wallet,
  IndianRupee,
  Award,
  Crown
} from 'lucide-react';
import { useState, useEffect } from 'react';

const trustHighlights = [
  { label: '15,000+ Happy Customers', icon: Users },
  { label: 'Fast Delivery', icon: Truck },
  { label: 'Eco-Friendly Cleaning', icon: Leaf },
  { label: 'Affordable Pricing', icon: ShieldCheck }
];

const services = [
  {
    name: 'Wash & Fold',
    description: 'Fresh, crisp laundry returned in premium packaging.',
    price: '₹149',
    icon: Package
  },
  {
    name: 'Steam Press',
    description: 'Perfectly pressed shirts and garments for every occasion.',
    price: '₹99',
    icon: Sparkles
  },
  {
    name: 'Dry Cleaning',
    description: 'Luxury care for delicate and designer fabrics.',
    price: '₹249',
    icon: ShieldCheck
  },
  {
    name: 'Shoe Cleaning',
    description: 'Revive footwear with gentle, expert restoration.',
    price: '₹179',
    icon: Building2
  },
  {
    name: 'Bedding Care',
    description: 'Soft, hygienic bedding refresh delivered to your door.',
    price: '₹199',
    icon: Leaf
  }
];

const processSteps = [
  {
    title: 'Book Service',
    description: 'Choose a plan and schedule pickup in seconds.',
    icon: ArrowRight
  },
  {
    title: 'We Pick Up',
    description: 'Our team arrives with contactless collection.',
    icon: Truck
  },
  {
    title: 'We Deliver Clean Clothes',
    description: 'Receive fresh laundry back fast and neatly packed.',
    icon: Sparkles
  }
];

const featureCards = [
  {
    title: 'Eco-Friendly Cleaning',
    subtitle: 'Soft on clothes, kind to the planet.',
    detail: 'Biodegradable formulas, energy-efficient techniques, and reusable packaging that keeps your wardrobe and the earth smiling.',
    accent: 'from-cyan-400 to-blue-500',
    icon: Leaf
  },
  {
    title: 'Premium Garment Care',
    subtitle: 'Trusted handling for your most valuable pieces.',
    detail: 'Specialized treatments, expert inspection, and gentle finishes crafted for delicate and premium fabrics.',
    accent: 'from-blue-700 to-slate-900',
    icon: ShieldCheck
  }
];

const testimonials = [
  {
    name: 'Sana Kapoor',
    role: 'Product Manager',
    feedback: 'Mr. WashWala made my weekends stress-free. Pickup was prompt and the delivery was immaculate.',
    rating: 5
  },
  {
    name: 'Rohan Mehta',
    role: 'Startup Founder',
    feedback: 'Their eco-friendly wash feels premium and the clothes come back smelling amazing every time.',
    rating: 5
  },
  {
    name: 'Maya Patel',
    role: 'Interior Stylist',
    feedback: 'Bedding care was handled beautifully. The linens were soft, fresh, and perfectly folded.',
    rating: 5
  }
];

const stats = [
  { value: '15k+', label: 'Customers' },
  { value: '15k+', label: 'Orders Completed' },
  { value: '2', label: 'Cities Served' },
  { value: '94%', label: 'Customer Satisfaction' }
];

const contactDetails = [
  {
    label: 'Phone',
    value: '+91 98765 43210',
    icon: Phone
  },
  {
    label: 'Email',
    value: 'hello@mrwashwala.com',
    icon: Mail
  },
  {
    label: 'Address',
    value: '12A Laundry Lane, Bengaluru, India',
    icon: MapPin
  }
];

const socialHandles = [
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
  { name: 'WhatsApp', icon: MessageCircle, href: 'https://wa.me/919876543210' }
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

function Badge({ icon: Icon, label }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className='flex items-center gap-3 rounded-3xl border border-white/80 bg-white/90 px-5 py-4 shadow-lg'
    >
      <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700'>
        <Icon className='h-6 w-6' />
      </div>
      <p className='text-sm font-semibold text-slate-700'>{label}</p>
    </motion.div>
  );
}

function ServiceCard({ icon: Icon, name, description, price, onAddToCart, cartQty }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart({ name, description, price, icon: Icon });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className='group rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl transition-transform duration-300'
    >
      <div className='flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg'>
        <Icon className='h-6 w-6' />
      </div>
      <div className='mt-6 space-y-3'>
        <h3 className='text-xl font-semibold text-slate-900'>{name}</h3>
        <p className='text-sm text-slate-500'>{description}</p>
      </div>
      <div className='mt-6 flex items-center justify-between'>
        <span className='text-lg font-bold text-slate-900'>{price}</span>
        <button
          onClick={handleAdd}
          className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold text-white transition-all duration-300 ${added
              ? 'bg-emerald-500 scale-95'
              : 'bg-blue-900 hover:bg-blue-800 hover:scale-105'
            }`}
        >
          {added ? '✓ Added!' : 'Add to Cart'}
          {!added && <ShoppingCart className='h-4 w-4' />}
        </button>
      </div>
      {cartQty > 0 && (
        <p className='mt-3 text-xs text-blue-600 font-medium'>× {cartQty} in cart</p>
      )}
    </motion.div>
  );
}

function CartDrawer({ cart, onClose, onRemove, onQtyChange, onCheckout }) {
  const total = cart.reduce((sum, item) => {
    const num = parseInt(item.price.replace(/[^0-9]/g, ''));
    return sum + num * item.qty;
  }, 0);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className='fixed inset-0 z-50 bg-black/50 backdrop-blur-sm'
      >
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className='absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col'
        >
          {/* Drawer Header */}
          <div className='flex items-center justify-between border-b border-slate-100 px-6 py-5'>
            <div className='flex items-center gap-3'>
              <ShoppingCart className='h-5 w-5 text-blue-900' />
              <h2 className='text-lg font-bold text-slate-900'>Your Cart</h2>
              <span className='rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700'>
                {cart.reduce((s, i) => s + i.qty, 0)} items
              </span>
            </div>
            <button
              onClick={onClose}
              className='flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition'
            >
              <X className='h-4 w-4' />
            </button>
          </div>

          {/* Drawer Items */}
          <div className='flex-1 overflow-y-auto px-6 py-4 space-y-4'>
            {cart.length === 0 ? (
              <div className='flex flex-col items-center justify-center h-full text-center gap-4 py-16'>
                <div className='flex h-20 w-20 items-center justify-center rounded-full bg-slate-100'>
                  <ShoppingCart className='h-8 w-8 text-slate-400' />
                </div>
                <p className='text-slate-500 font-medium'>Your cart is empty</p>
                <p className='text-sm text-slate-400'>Add services to get started</p>
                <button
                  onClick={onClose}
                  className='rounded-full bg-blue-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition'
                >
                  Browse Services
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <motion.div
                  key={item.name}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  className='rounded-2xl border border-slate-100 bg-slate-50 p-4'
                >
                  <div className='flex items-start justify-between gap-3'>
                    <div className='flex-1'>
                      <p className='font-semibold text-slate-900 text-sm'>{item.name}</p>
                      <p className='text-xs text-slate-500 mt-0.5'>{item.price} per unit</p>
                    </div>
                    <button
                      onClick={() => onRemove(item.name)}
                      className='flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:bg-red-100 hover:text-red-500 transition'
                    >
                      <Trash2 className='h-3.5 w-3.5' />
                    </button>
                  </div>
                  <div className='mt-3 flex items-center justify-between'>
                    <div className='flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-1 py-1'>
                      <button
                        onClick={() => onQtyChange(item.name, -1)}
                        className='flex h-6 w-6 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 transition'
                      >
                        <Minus className='h-3 w-3' />
                      </button>
                      <span className='w-6 text-center text-sm font-semibold text-slate-800'>{item.qty}</span>
                      <button
                        onClick={() => onQtyChange(item.name, 1)}
                        className='flex h-6 w-6 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 transition'
                      >
                        <Plus className='h-3 w-3' />
                      </button>
                    </div>
                    <p className='text-sm font-bold text-slate-900'>
                      ₹{parseInt(item.price.replace(/[^0-9]/g, '')) * item.qty}
                    </p>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Drawer Footer */}
          {cart.length > 0 && (
            <div className='border-t border-slate-100 px-6 py-5 space-y-4'>
              <div className='flex items-center justify-between'>
                <span className='text-sm text-slate-600'>Subtotal</span>
                <span className='text-lg font-bold text-slate-900'>₹{total}</span>
              </div>
              <button
                onClick={onCheckout}
                className='w-full rounded-2xl bg-gradient-to-r from-blue-900 to-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:shadow-blue-200 hover:scale-[1.02]'
              >
                Proceed to Checkout →
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function FeaturePanel({ title, subtitle, detail, accent, icon: Icon }) {
  return (
    <motion.div
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      transition={{ duration: 0.6 }}
      className={`rounded-[2rem] bg-gradient-to-br ${accent} p-8 text-white shadow-2xl`}
    >
      <div className='mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-white/15 text-white'>
        <Icon className='h-6 w-6' />
      </div>
      <h3 className='text-2xl font-semibold'>{title}</h3>
      <p className='mt-3 text-base text-slate-100/90'>{subtitle}</p>
      <p className='mt-5 text-sm leading-7 text-slate-100/80'>{detail}</p>
    </motion.div>
  );
}

function Testimonial({ name, role, feedback, rating }) {
  return (
    <motion.div
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      transition={{ duration: 0.55 }}
      className='rounded-[2rem] border border-slate-200 bg-white p-7 shadow-xl'
    >
      <div className='flex items-center justify-between gap-3'>
        <div>
          <h4 className='text-lg font-semibold text-slate-900'>{name}</h4>
          <p className='text-sm text-slate-500'>{role}</p>
        </div>
        <div className='flex items-center gap-1 text-amber-400'>
          {Array.from({ length: rating }).map((_, index) => (
            <Star key={index} className='h-4 w-4' />
          ))}
        </div>
      </div>
      <p className='mt-5 text-slate-600 leading-7'>{feedback}</p>
    </motion.div>
  );
}

function FloatingButton({ icon: Icon, label, href, variant = 'blue' }) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noreferrer'
      className={`group inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-2xl transition hover:scale-105 ${variant === 'blue'
          ? 'bg-gradient-to-r from-blue-700 to-cyan-500'
          : 'bg-slate-900/95'
        }`}
    >
      <Icon className='h-4 w-4' />
      <span>{label}</span>
    </a>
  );
}

function PartnerModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className='fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4'
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 40 }}
          onClick={(e) => e.stopPropagation()}
          className='relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[2.5rem] bg-[#0F172A] p-8 text-white shadow-2xl border border-white/10'
        >
          {/* Header */}
          <div className='flex items-center justify-between mb-2'>
            <div className='flex items-center gap-3'>
              <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400'>
                <Wallet className='h-6 w-6' />
              </div>
              <h2 className='text-3xl font-bold'>Partnership</h2>
            </div>
            <button onClick={onClose} className='text-slate-400 hover:text-white transition'>
              <X className='h-6 w-6' />
            </button>
          </div>
          <p className='text-slate-400 text-sm mb-8'>Join India's fastest-growing laundry franchise</p>

          <div className='space-y-6'>
            {/* Investment Terms */}
            <div className='rounded-3xl bg-slate-900/50 border border-white/5 p-6 shadow-inner'>
              <div className='flex items-center gap-4 mb-4'>
                <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white shadow-lg shadow-blue-500/20'>
                  <IndianRupee className='h-5 w-5' />
                </div>
                <h3 className='text-xl font-semibold'>Investment Terms</h3>
              </div>
              <ul className='space-y-3 text-slate-300 text-sm'>
                <li className='flex items-center gap-3'>
                  <ChevronRight className='h-4 w-4 text-cyan-400' />
                  Minimum Investment: ₹5 Lakhs
                </li>
                <li className='flex items-center gap-3'>
                  <ChevronRight className='h-4 w-4 text-cyan-400' />
                  ROI: 18-24 months
                </li>
                <li className='flex items-center gap-3'>
                  <ChevronRight className='h-4 w-4 text-cyan-400' />
                  Revenue Share: 70-30 Model
                </li>
              </ul>
            </div>

            {/* Franchise Models */}
            <div className='rounded-3xl bg-slate-900/50 border border-white/5 p-6 shadow-inner'>
              <div className='flex items-center gap-4 mb-4'>
                <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20'>
                  <Building2 className='h-5 w-5' />
                </div>
                <h3 className='text-xl font-semibold'>Franchise Models</h3>
              </div>
              <ul className='space-y-3 text-slate-300 text-sm'>
                <li className='flex items-center gap-3'>
                  <ChevronRight className='h-4 w-4 text-cyan-400' />
                  Express Kiosk: ₹5-8 Lakhs
                </li>
                <li className='flex items-center gap-3'>
                  <ChevronRight className='h-4 w-4 text-cyan-400' />
                  Standard Outlet: ₹12-15 Lakhs
                </li>
                <li className='flex items-center gap-3'>
                  <ChevronRight className='h-4 w-4 text-cyan-400' />
                  Premium Center: ₹20-25 Lakhs
                </li>
              </ul>
            </div>

            {/* Support Included */}
            <div className='rounded-3xl bg-slate-900/50 border border-white/5 p-6 shadow-inner'>
              <div className='flex items-center gap-4 mb-4'>
                <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500 text-white shadow-lg shadow-cyan-500/20'>
                  <Award className='h-5 w-5' />
                </div>
                <h3 className='text-xl font-semibold'>Support Included</h3>
              </div>
              <ul className='space-y-3 text-slate-300 text-sm'>
                <li className='flex items-center gap-3'>
                  <ChevronRight className='h-4 w-4 text-cyan-400' />
                  Complete Training
                </li>
                <li className='flex items-center gap-3'>
                  <ChevronRight className='h-4 w-4 text-cyan-400' />
                  Marketing Support
                </li>
                <li className='flex items-center gap-3'>
                  <ChevronRight className='h-4 w-4 text-cyan-400' />
                  24/7 Technical Assistance
                </li>
              </ul>
            </div>

            {/* Action Button */}
            <a 
              href="https://services.connect2future.cloud/"
              target="_blank"
              rel="noopener noreferrer"
              className='block w-full text-center rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 py-4 font-bold text-white shadow-xl transition-all hover:scale-[1.02] hover:shadow-cyan-500/20 active:scale-95'
            >
              Start Your Franchise Journey
            </a>

            {/* Limited Offer */}
            <div className='rounded-2xl bg-amber-900/20 border border-amber-500/20 p-5'>
              <div className='flex items-center gap-3 mb-2'>
                <Crown className='h-5 w-5 text-amber-400' />
                <span className='text-amber-400 font-bold text-sm uppercase tracking-wider'>Limited Offer</span>
              </div>
              <p className='text-slate-400 text-xs leading-relaxed'>First 10 franchises get 20% discount on setup fees. Secure your location now.</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
function BookingModal({ isOpen, onClose }) {
  const [expandedSections, setExpandedSections] = useState({
    dryCleaning: true,
    menswear: false,
    womenswear: false,
    bedding: false,
    shoeCleaning: false,
    shoeNormal: false,
    shoePremium: false,
    shoeTypes: false
  });

  const [quantities, setQuantities] = useState({
    // Quick Services
    washFold: 0,
    steamIron: 0,
    // Men's Wear
    shirt: 0,
    formal: 0,
    coat: 0,
    suit2p: 0,
    suit3p: 0,
    jacket: 0,
    // Women's Wear
    kurta: 0,
    salwar: 0,
    saree: 0,
    dress: 0,
    western: 0,
    // Bedding
    bigBlanket: 0,
    smallBlanket: 0,
    bedsheet: 0,
    carpet: 0,
    curtain: 0,
    // Shoe Categories
    shoeNormal: 0,
    shoePremium: 0,
    // Detailed Shoe Types
    sportsSingle: 0,
    sportsPair: 0,
    formalSingle: 0,
    formalPair: 0,
    casualSingle: 0,
    casualPair: 0,
    leatherSingle: 0,
    leatherPair: 0,
    boots: 0
  });

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    pickupDate: '',
    pickupTime: '',
    promoCode: ''
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const updateQuantity = (service, delta) => {
    setQuantities(prev => ({
      ...prev,
      [service]: Math.max(0, prev[service] + delta)
    }));
  };

  if (!isOpen) return null;

  const ServiceItem = ({ id, label, price, unit = '' }) => (
    <div className='flex items-center justify-between rounded-xl bg-slate-800/50 p-4 border border-white/5'>
      <div>
        <p className='font-medium text-white'>{label}</p>
        <p className='text-xs text-cyan-400 font-semibold'>₹{price}{unit}</p>
      </div>
      <div className='flex items-center gap-3 rounded-lg bg-slate-900 p-1.5'>
        <button
          onClick={() => updateQuantity(id, -1)}
          className='flex h-7 w-7 items-center justify-center rounded-md bg-slate-800 text-slate-400 hover:text-white transition'
        >
          <Minus className='h-3.5 w-3.5' />
        </button>
        <span className='w-5 text-center text-sm font-bold text-white'>{quantities[id] || 0}</span>
        <button
          onClick={() => updateQuantity(id, 1)}
          className='flex h-7 w-7 items-center justify-center rounded-md bg-slate-800 text-slate-400 hover:text-white transition'
        >
          <Plus className='h-3.5 w-3.5' />
        </button>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className='fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4'
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className='relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-slate-950 shadow-2xl border border-white/10'
        >
          {/* Header */}
          <div className='sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl p-6'>
            <div className='flex items-center justify-between gap-4'>
              <div>
                <h2 className='text-2xl font-bold text-white'>Book Your Service</h2>
                <p className='mt-1 text-sm text-slate-400'>Select services and complete your details</p>
              </div>
              <button
                onClick={onClose}
                className='flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-400 transition hover:bg-white/10 hover:text-white'
              >
                <X className='h-5 w-5' />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className='space-y-10 p-6 pb-12'>
            {/* Quick Services */}
            <section>
              <h3 className='mb-6 flex items-center gap-3 text-lg font-bold text-white'>
                <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400'>
                  <Sparkles className='h-4 w-4' />
                </div>
                Quick Services
              </h3>
              <div className='grid gap-4 sm:grid-cols-2'>
                {/* Wash & Fold */}
                <div className='rounded-2xl border border-cyan-500/20 bg-slate-900/50 p-5'>
                  <div className='flex items-start justify-between gap-3'>
                    <div className='flex gap-4'>
                      <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400'>
                        <Droplets className='h-6 w-6' />
                      </div>
                      <div>
                        <p className='font-bold text-white'>Wash & Fold</p>
                        <p className='text-xs text-slate-500'>Professional washing and folding</p>
                      </div>
                    </div>
                    <span className='text-cyan-400 font-bold'>₹49/kg</span>
                  </div>
                  <div className='mt-4 flex items-center justify-between'>
                    <p className='text-xs font-semibold text-slate-500 uppercase tracking-wider'>Qty (kg)</p>
                    <div className='flex items-center gap-3 rounded-xl bg-slate-950 p-1.5'>
                      <button
                        onClick={() => updateQuantity('washFold', -1)}
                        className='flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-slate-400 hover:text-white transition'
                      >
                        <Minus className='h-4 w-4' />
                      </button>
                      <span className='w-8 text-center text-white font-bold'>{quantities.washFold}</span>
                      <button
                        onClick={() => updateQuantity('washFold', 1)}
                        className='flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-slate-400 hover:text-white transition'
                      >
                        <Plus className='h-4 w-4' />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Wash and Steam Iron */}
                <div className='rounded-2xl border border-blue-500/20 bg-slate-900/50 p-5'>
                  <div className='flex items-start justify-between gap-3'>
                    <div className='flex gap-4'>
                      <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400'>
                        <Wind className='h-6 w-6' />
                      </div>
                      <div>
                        <p className='font-bold text-white'>Wash and Steam Iron</p>
                        <p className='text-xs text-slate-500'>Wash followed by steam iron</p>
                      </div>
                    </div>
                    <span className='text-blue-400 font-bold'>₹79/kg</span>
                  </div>
                  <div className='mt-4 flex items-center justify-between'>
                    <p className='text-xs font-semibold text-slate-500 uppercase tracking-wider'>Qty (kg)</p>
                    <div className='flex items-center gap-3 rounded-xl bg-slate-950 p-1.5'>
                      <button
                        onClick={() => updateQuantity('steamIron', -1)}
                        className='flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-slate-400 hover:text-white transition'
                      >
                        <Minus className='h-4 w-4' />
                      </button>
                      <span className='w-8 text-center text-white font-bold'>{quantities.steamIron}</span>
                      <button
                        onClick={() => updateQuantity('steamIron', 1)}
                        className='flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-slate-400 hover:text-white transition'
                      >
                        <Plus className='h-4 w-4' />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Dry Cleaning */}
            <section className='space-y-4'>
              <h3 className='flex items-center gap-3 text-lg font-bold text-white'>
                <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400'>
                  <Sparkles className='h-4 w-4' />
                </div>
                Dry Cleaning
              </h3>

              {/* Men's Wear */}
              <div className='rounded-2xl border border-white/5 bg-slate-900/30 overflow-hidden'>
                <button
                  onClick={() => toggleSection('menswear')}
                  className='flex w-full items-center justify-between p-4 transition hover:bg-white/5'
                >
                  <span className='flex items-center gap-3 text-sm font-bold text-cyan-400 uppercase tracking-widest'>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.menswear ? 'rotate-180' : ''}`} />
                    Men's Wear
                  </span>
                </button>
                <AnimatePresence>
                  {expandedSections.menswear && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className='overflow-hidden'
                    >
                      <div className='grid gap-3 p-4 pt-0 sm:grid-cols-2'>
                        <ServiceItem id='shirt' label='Shirt/Tshirt' price='39' />
                        <ServiceItem id='formal' label='Formal/Jeans' price='44' />
                        <ServiceItem id='coat' label='Coat' price='149' />
                        <ServiceItem id='suit2p' label='Suit (2 piece)' price='249' />
                        <ServiceItem id='suit3p' label='Suit (3 piece)' price='299' />
                        <ServiceItem id='jacket' label='Jacket' price='99' />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Women's Wear */}
              <div className='rounded-2xl border border-white/5 bg-slate-900/30 overflow-hidden'>
                <button
                  onClick={() => toggleSection('womenswear')}
                  className='flex w-full items-center justify-between p-4 transition hover:bg-white/5'
                >
                  <span className='flex items-center gap-3 text-sm font-bold text-cyan-400 uppercase tracking-widest'>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.womenswear ? 'rotate-180' : ''}`} />
                    Women's Wear
                  </span>
                </button>
                <AnimatePresence>
                  {expandedSections.womenswear && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className='overflow-hidden'
                    >
                      <div className='grid gap-3 p-4 pt-0 sm:grid-cols-2'>
                        <ServiceItem id='kurta' label='Kurta' price='75' />
                        <ServiceItem id='salwar' label='Salwar' price='75' />
                        <ServiceItem id='saree' label='Saree' price='159' />
                        <ServiceItem id='dress' label='Dress' price='110' />
                        <ServiceItem id='western' label='Western' price='99' />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </section>

            {/* Bedding & Linens */}
            <section className='space-y-4'>
              <h3 className='flex items-center gap-3 text-lg font-bold text-white'>
                <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400'>
                  <Droplets className='h-4 w-4' />
                </div>
                Bedding & Linens
              </h3>
              <div className='rounded-2xl border border-white/5 bg-slate-900/30 overflow-hidden'>
                <button
                  onClick={() => toggleSection('bedding')}
                  className='flex w-full items-center justify-between p-4 transition hover:bg-white/5'
                >
                  <span className='flex items-center gap-3 text-sm font-bold text-cyan-400 uppercase tracking-widest'>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.bedding ? 'rotate-180' : ''}`} />
                    Blankets & Linens
                  </span>
                </button>
                <AnimatePresence>
                  {expandedSections.bedding && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className='overflow-hidden'
                    >
                      <div className='grid gap-3 p-4 pt-0 sm:grid-cols-2'>
                        <ServiceItem id='bigBlanket' label='Big Blankets' price='225' />
                        <ServiceItem id='smallBlanket' label='Small Blankets' price='199' />
                        <ServiceItem id='bedsheet' label='Bedsheets' price='129' />
                        <ServiceItem id='carpet' label='Carpets' price='24' unit='/sq ft' />
                        <ServiceItem id='curtain' label='Curtains' price='120' unit='/pair' />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </section>

            {/* Shoe Cleaning */}
            <section className='space-y-4'>
              <h3 className='flex items-center gap-3 text-lg font-bold text-white'>
                <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/20 text-amber-400'>
                  <Building2 className='h-4 w-4' />
                </div>
                Shoe Cleaning
              </h3>

              {/* Normal Wash */}
              <div className='rounded-2xl border border-white/5 bg-slate-900/30 overflow-hidden'>
                <button
                  onClick={() => toggleSection('shoeNormal')}
                  className='flex w-full items-center justify-between p-4 transition hover:bg-white/5'
                >
                  <span className='flex items-center gap-3 text-sm font-bold text-cyan-400 uppercase tracking-widest'>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.shoeNormal ? 'rotate-180' : ''}`} />
                    Normal Wash (₹125/pair)
                  </span>
                </button>
                <AnimatePresence>
                  {expandedSections.shoeNormal && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className='overflow-hidden'
                    >
                      <div className='p-4 pt-0'>
                        <ServiceItem id='shoeNormal' label='Normal Wash' price='125' unit='/pair' />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Premium Wash */}
              <div className='rounded-2xl border border-white/5 bg-slate-900/30 overflow-hidden'>
                <button
                  onClick={() => toggleSection('shoePremium')}
                  className='flex w-full items-center justify-between p-4 transition hover:bg-white/5'
                >
                  <span className='flex items-center gap-3 text-sm font-bold text-cyan-400 uppercase tracking-widest'>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.shoePremium ? 'rotate-180' : ''}`} />
                    Premium Wash (₹210/pair)
                  </span>
                </button>
                <AnimatePresence>
                  {expandedSections.shoePremium && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className='overflow-hidden'
                    >
                      <div className='p-4 pt-0'>
                        <ServiceItem id='shoePremium' label='Premium Wash' price='210' unit='/pair' />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Types */}
              <div className='rounded-2xl border border-white/5 bg-slate-900/30 overflow-hidden'>
                <button
                  onClick={() => toggleSection('shoeTypes')}
                  className='flex w-full items-center justify-between p-4 transition hover:bg-white/5'
                >
                  <span className='flex items-center gap-3 text-sm font-bold text-cyan-400 uppercase tracking-widest'>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.shoeTypes ? 'rotate-180' : ''}`} />
                    Types
                  </span>
                </button>
                <AnimatePresence>
                  {expandedSections.shoeTypes && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className='overflow-hidden'
                    >
                      <div className='grid gap-3 p-4 pt-0 sm:grid-cols-2'>
                        <ServiceItem id='sportsSingle' label='Sports Shoes (Single)' price='149' />
                        <ServiceItem id='sportsPair' label='Sports Shoes (Pair)' price='210' />
                        <ServiceItem id='formalSingle' label='Formal Shoes (Single)' price='149' />
                        <ServiceItem id='formalPair' label='Formal Shoes (Pair)' price='210' />
                        <ServiceItem id='casualSingle' label='Casual Shoes (Single)' price='149' />
                        <ServiceItem id='casualPair' label='Casual Shoes (Pair)' price='210' />
                        <ServiceItem id='leatherSingle' label='Leather Shoes (Single)' price='249' />
                        <ServiceItem id='leatherPair' label='Leather Shoes (Pair)' price='349' />
                        <ServiceItem id='boots' label='Boots' price='299' />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </section>

            {/* Customer Information */}
            <section className='space-y-6 border-t border-white/10 pt-10'>
              <h3 className='flex items-center gap-3 text-lg font-bold text-white'>
                <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400'>
                  <Users className='h-4 w-4' />
                </div>
                Customer Information
              </h3>
              <div className='space-y-4'>
                <div className='space-y-1.5'>
                  <label className='text-xs font-bold text-slate-400 uppercase tracking-wider ml-1'>Full Name <span className='text-rose-500'>*</span></label>
                  <input
                    type='text'
                    name='name'
                    placeholder='Enter your full name'
                    value={formData.name}
                    onChange={handleInputChange}
                    className='w-full rounded-2xl border border-white/5 bg-slate-900 px-5 py-4 text-white placeholder-slate-600 outline-none focus:border-cyan-500/50 transition'
                  />
                </div>
                <div className='space-y-1.5'>
                  <label className='text-xs font-bold text-slate-400 uppercase tracking-wider ml-1'>Phone Number <span className='text-rose-500'>*</span></label>
                  <input
                    type='tel'
                    name='phone'
                    placeholder='Enter your phone number'
                    value={formData.phone}
                    onChange={handleInputChange}
                    className='w-full rounded-2xl border border-white/5 bg-slate-900 px-5 py-4 text-white placeholder-slate-600 outline-none focus:border-cyan-500/50 transition'
                  />
                </div>
                <div className='space-y-1.5'>
                  <label className='text-xs font-bold text-slate-400 uppercase tracking-wider ml-1'>Email Address <span className='text-rose-500'>*</span></label>
                  <input
                    type='email'
                    name='email'
                    placeholder='Enter your email'
                    value={formData.email}
                    onChange={handleInputChange}
                    className='w-full rounded-2xl border border-white/5 bg-slate-900 px-5 py-4 text-white placeholder-slate-600 outline-none focus:border-cyan-500/50 transition'
                  />
                </div>
                <div className='space-y-1.5'>
                  <label className='text-xs font-bold text-slate-400 uppercase tracking-wider ml-1'>Pickup Address <span className='text-rose-500'>*</span></label>
                  <textarea
                    name='address'
                    placeholder='Enter complete pickup address'
                    value={formData.address}
                    onChange={handleInputChange}
                    className='w-full rounded-2xl border border-white/5 bg-slate-900 px-5 py-4 text-white placeholder-slate-600 outline-none focus:border-cyan-500/50 transition'
                    rows='3'
                  />
                </div>
                <div className='grid gap-4 sm:grid-cols-2'>
                  <input
                    type='text'
                    name='city'
                    placeholder='City'
                    value={formData.city}
                    onChange={handleInputChange}
                    className='rounded-2xl border border-white/5 bg-slate-900 px-5 py-4 text-white placeholder-slate-600 outline-none focus:border-cyan-500/50 transition'
                  />
                  <input
                    type='text'
                    name='pincode'
                    placeholder='Pincode'
                    value={formData.pincode}
                    onChange={handleInputChange}
                    className='rounded-2xl border border-white/5 bg-slate-900 px-5 py-4 text-white placeholder-slate-600 outline-none focus:border-cyan-500/50 transition'
                  />
                </div>
              </div>
            </section>

            {/* Schedule Pickup */}
            <section className='space-y-6 border-t border-white/10 pt-10'>
              <h3 className='flex items-center gap-3 text-lg font-bold text-white'>
                <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400'>
                  <Truck className='h-4 w-4' />
                </div>
                Schedule Pickup
              </h3>
              <div className='grid gap-4 sm:grid-cols-2'>
                <input
                  type='date'
                  name='pickupDate'
                  value={formData.pickupDate}
                  onChange={handleInputChange}
                  className='w-full rounded-2xl border border-white/5 bg-slate-900 px-5 py-4 text-white outline-none focus:border-cyan-500/50 transition'
                />
                <select
                  name='pickupTime'
                  value={formData.pickupTime}
                  onChange={handleInputChange}
                  className='w-full rounded-2xl border border-white/5 bg-slate-900 px-5 py-4 text-white outline-none focus:border-cyan-500/50 transition'
                >
                  <option value=''>Select time slot</option>
                  <option value='09:00'>09:00 AM - 12:00 PM</option>
                  <option value='12:00'>12:00 PM - 03:00 PM</option>
                  <option value='15:00'>03:00 PM - 06:00 PM</option>
                  <option value='18:00'>06:00 PM - 09:00 PM</option>
                </select>
              </div>
            </section>

            {/* Promo Code */}
            <section className='space-y-4 border-t border-white/10 pt-10'>
              <h3 className='flex items-center gap-3 text-lg font-bold text-white'>
                <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/20 text-rose-400'>
                  <Gift className='h-4 w-4' />
                </div>
                Promo Code
              </h3>
              <div className='flex gap-3'>
                <input
                  type='text'
                  name='promoCode'
                  placeholder='Enter promo code'
                  value={formData.promoCode}
                  onChange={handleInputChange}
                  className='flex-1 rounded-2xl border border-white/5 bg-slate-900 px-5 py-4 text-white placeholder-slate-600 outline-none focus:border-cyan-500/50 transition'
                />
                <button className='rounded-2xl bg-white px-8 py-4 font-bold text-slate-950 transition hover:bg-slate-200 active:scale-95'>
                  Apply
                </button>
              </div>
              <p className='text-xs text-slate-500 ml-1'>Available: FIRST10, WASH20, SAVE50</p>
            </section>

            {/* Action Buttons */}
            <div className='sticky bottom-0 z-10 flex gap-4 border-t border-white/10 bg-slate-950/80 backdrop-blur-xl pt-6'>
              <button
                onClick={onClose}
                className='flex-1 rounded-2xl border border-white/10 bg-slate-900 py-4 font-bold text-white transition hover:bg-slate-800 active:scale-95'
              >
                Cancel
              </button>
              <button
                onClick={onClose}
                className='flex-[1.5] rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 py-4 font-bold text-white shadow-xl shadow-cyan-500/10 transition hover:shadow-cyan-500/20 active:scale-95'
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}



export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (service) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.name === service.name);
      if (existing) {
        return prev.map((i) => i.name === service.name ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...service, qty: 1 }];
    });
  };

  const removeFromCart = (name) => {
    setCart((prev) => prev.filter((i) => i.name !== name));
  };

  const changeQty = (name, delta) => {
    setCart((prev) =>
      prev
        .map((i) => i.name === name ? { ...i, qty: i.qty + delta } : i)
        .filter((i) => i.qty > 0)
    );
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className='min-h-screen bg-slate-50 text-slate-900'>
      <div className='relative overflow-hidden pb-24'>
        <div className='absolute inset-x-0 top-0 h-[72vh] bg-gradient-to-b from-[#1E3A8A] via-[#1E40AF] to-[#38BDF8]' />
        <div className='absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.2),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.18),_transparent_22%)]' />
        <div className='absolute right-0 top-24 hidden h-80 w-80 rounded-full bg-cyan-300/30 blur-3xl md:block' />
        <div className='absolute left-0 top-44 hidden h-72 w-72 rounded-full bg-blue-500/20 blur-3xl md:block' />

        <header className={`sticky top-0 z-40 border-b transition-all duration-300 ${scrolled ? 'bg-white/95 border-slate-200 py-3 shadow-sm' : 'bg-white/90 border-white/80 py-5'} backdrop-blur-xl`}>
          <div className='mx-auto flex max-w-[1600px] items-center justify-between px-4 sm:px-8 lg:px-12'>
            <div className='flex items-center gap-2'>
              <img
                src='/images/left-photo.jpg'
                alt='Mr. WashWala'
                className='h-16 w-auto object-contain drop-shadow-md'
              />
              <div>
                <p className='text-sm font-semibold uppercase tracking-[0.25em] text-blue-900'>Mr. WashWala</p>
                <p className='text-xs text-slate-500'>Laundry care, reimagined.</p>
              </div>
            </div>
            <nav className='hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex'>
              <a href='#services' className='transition hover:text-blue-900'>Services</a>
              <a href='#how-it-works' className='transition hover:text-blue-900'>How it Works</a>
              <a href='#contact' className='transition hover:text-blue-900'>Contact</a>
            </nav>
            <div className='flex items-center gap-4 lg:gap-6'>
              <div className='flex items-center gap-3'>
                <button
                  onClick={() => setCartOpen(true)}
                  className='relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50'
                >
                  <ShoppingCart className='h-5 w-5' />
                  {cartCount > 0 && (
                    <span className='absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white'>
                      {cartCount}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setBookingModalOpen(true)}
                  className='hidden rounded-full bg-[#1E3A8A] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-800 md:inline-flex'
                >
                  Book Now
                </button>
              </div>

              <AnimatePresence>
                {!scrolled && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className='hidden items-center md:flex'
                  >
                    <div className='mr-4 h-8 w-px bg-slate-200 lg:mr-6'></div>
                    <img
                      src='/images/C%20LOGO.png'
                      alt='Powered by Connect2future'
                      className='h-9 w-auto object-contain opacity-90 transition hover:opacity-100'
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        <main className='relative z-10 mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8'>
          <section className='grid gap-12 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center'>
            <motion.div
              initial='hidden'
              animate='visible'
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.8 }}
              className='space-y-8'
            >
              <div className='inline-flex items-center gap-3 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-blue-900 shadow-md shadow-slate-200'>
                <Sparkles className='h-4 w-4 text-[#38BDF8]' />
                Premium laundry care at your doorstep
              </div>

              <div className='max-w-2xl space-y-6'>
                <h1 className='text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl'>
                  Premium Laundry Care at Your Doorstep
                </h1>
                <p className='max-w-xl text-base text-white/95 sm:text-lg'>
                  Experience fast, reliable laundry service designed for busy homes and modern professionals. Quality cleaning, eco-friendly processes, and doorstep pickup make every wash effortless.
                </p>
                <div className='flex flex-wrap gap-4'>
                  <button
                    type='button'
                    onClick={() => setBookingModalOpen(true)}
                    className='inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#1E3A8A] shadow-lg transition hover:bg-slate-100'
                  >
                    Book Now
                  </button>
                  <button
                    type='button'
                    onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                    className='inline-flex items-center justify-center gap-2 rounded-full border border-white/60 bg-white/10 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/20'
                  >
                    View Services
                    <ArrowRight className='h-4 w-4' />
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial='hidden'
              animate='visible'
              variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className='relative overflow-hidden rounded-[2.5rem] border border-white/20 bg-gradient-to-br from-slate-900 via-blue-900 to-[#0EA5E9] p-6 shadow-[0_40px_120px_rgba(15,23,42,0.35)]'
            >
              <div className='absolute inset-x-0 top-0 h-24 bg-white/5 blur-3xl' />
              <div className='space-y-5'>
                <div className='flex items-center justify-between gap-4 rounded-3xl bg-white/10 p-4 text-white shadow-inner shadow-slate-900/20'>
                  <div>
                    <p className='text-sm uppercase tracking-[0.3em] text-cyan-200/90'>Trusted by families</p>
                    <p className='mt-1 text-3xl font-bold'>15,000+</p>
                  </div>
                  <div className='rounded-3xl bg-white/15 px-4 py-3 text-sm text-slate-100'>Delivery in 24H</div>
                </div>

                <div className='grid gap-4 sm:grid-cols-2'>
                  {trustHighlights.map((badge) => (
                    <Badge key={badge.label} icon={badge.icon} label={badge.label} />
                  ))}
                </div>
              </div>
            </motion.div>
          </section>

          <section id='services' className='space-y-10 py-10'>
            <div className='max-w-3xl'>
              <p className='text-sm font-semibold uppercase tracking-[0.25em] text-blue-700'>Our services</p>
              <h2 className='mt-4 text-3xl font-bold text-slate-900 sm:text-4xl'>Designed for convenience, care, and speed.</h2>
              <p className='mt-4 text-base text-slate-600'>Choose tailored laundry solutions with transparent pricing and instant pickup scheduling.</p>
            </div>

            <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
              {services.map((service) => (
                <ServiceCard
                  key={service.name}
                  {...service}
                  onAddToCart={addToCart}
                  cartQty={cart.find((i) => i.name === service.name)?.qty ?? 0}
                />
              ))}
            </div>
          </section>

          <section id='how-it-works' className='space-y-10 py-10'>
            <div className='max-w-3xl'>
              <p className='text-sm font-semibold uppercase tracking-[0.25em] text-blue-700'>How it works</p>
              <h2 className='mt-4 text-3xl font-bold text-slate-900 sm:text-4xl'>Three easy steps to fresher laundry.</h2>
            </div>

            <div className='grid gap-6 md:grid-cols-3'>
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  className='rounded-[2rem] border border-slate-200 bg-white p-8 text-slate-900 shadow-xl'
                >
                  <div className='flex h-14 w-14 items-center justify-center rounded-3xl bg-blue-50 text-blue-700'>
                    <step.icon className='h-6 w-6' />
                  </div>
                  <h3 className='mt-6 text-xl font-semibold'>{step.title}</h3>
                  <p className='mt-3 text-sm leading-6 text-slate-600'>{step.description}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <section className='space-y-10 py-10'>
            <div className='grid gap-6 lg:grid-cols-[1.05fr_0.95fr]'>
              <div className='rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl'>
                <p className='text-sm font-semibold uppercase tracking-[0.3em] text-blue-700'>Feature highlight</p>
                <h2 className='mt-4 text-3xl font-bold text-slate-900'>Laundry care built for modern homes.</h2>
                <p className='mt-4 max-w-xl text-base text-slate-600'>From eco-friendly choices to premium garment treatments, we deliver a polished experience across every item you entrust to us.</p>
                <div className='mt-8 grid gap-4 sm:grid-cols-2'>
                  {featureCards.map((feature, index) => (
                    <FeaturePanel key={feature.title} {...feature} />
                  ))}
                </div>
              </div>
              <div className='rounded-[2rem] bg-gradient-to-br from-[#1E3A8A] via-[#2563EB] to-[#38BDF8] p-8 text-white shadow-2xl'>
                <div className='space-y-6'>
                  <div className='inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-white/90'>
                    <Sparkles className='h-5 w-5' />
                    Trusted hygiene
                  </div>
                  <h3 className='text-3xl font-bold'>Premium care with a playful shine.</h3>
                  <p className='text-base leading-7 text-slate-100/90'>Our process blends expert garment treatment, gentle detergents, and intuitive pickup scheduling to feel effortless every time.</p>
                  <div className='grid gap-4 mt-6'>
                    <div className='rounded-3xl border border-white/15 bg-white/10 p-5'>
                      <p className='text-sm text-cyan-100'>Quality Promise</p>
                      <p className='mt-2 text-lg font-semibold'>Satisfaction guaranteed on every order.</p>
                    </div>
                    <div className='rounded-3xl border border-white/15 bg-white/10 p-5'>
                      <p className='text-sm text-cyan-100'>Speed & Clarity</p>
                      <p className='mt-2 text-lg font-semibold'>Live updates from pickup to delivery.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className='space-y-10 py-10'>
            <div className='max-w-3xl'>
              <p className='text-sm font-semibold uppercase tracking-[0.25em] text-blue-700'>Testimonials</p>
              <h2 className='mt-4 text-3xl font-bold text-slate-900 sm:text-4xl'>Loved by customers in every neighborhood.</h2>
            </div>
            <div className='grid gap-6 lg:grid-cols-3'>
              {testimonials.map((testimonial) => (
                <Testimonial key={testimonial.name} {...testimonial} />
              ))}
            </div>
          </section>

          <section className='space-y-10 py-10'>
            <div className='rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl'>
              <div className='flex flex-col items-start justify-between gap-6 md:flex-row md:items-center'>
                <div>
                  <p className='text-sm font-semibold uppercase tracking-[0.25em] text-blue-700'>By the numbers</p>
                  <h2 className='mt-4 text-3xl font-bold text-slate-900'>The numbers that prove our premium care.</h2>
                </div>
                <div className='inline-flex items-center gap-3 rounded-full bg-blue-50 px-5 py-3 text-sm font-semibold text-blue-900'>
                  <Sparkles className='h-4 w-4' />
                  94% repeat bookings
                </div>
              </div>
              <div className='mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                {stats.map((item) => (
                  <div key={item.label} className='rounded-[1.75rem] bg-slate-50 p-6 text-center'>
                    <p className='text-3xl font-bold text-slate-900'>{item.value}</p>
                    <p className='mt-2 text-sm text-slate-500'>{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id='contact' className='space-y-10 py-10'>
            <div className='grid gap-8 lg:grid-cols-[0.9fr_0.95fr]'>
              <div className='rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl'>
                <p className='text-sm font-semibold uppercase tracking-[0.25em] text-blue-700'>Get in touch</p>
                <h2 className='mt-4 text-3xl font-bold text-slate-900'>Let’s make your laundry routine effortless.</h2>
                <p className='mt-4 text-base leading-7 text-slate-600'>Whether you need a same-day pickup or want to partner with us, our team is ready to help.</p>
                <div className='mt-8 space-y-4'>
                  {contactDetails.map((contact) => (
                    <div key={contact.label} className='flex items-center gap-4 rounded-3xl bg-slate-50 p-5'>
                      <div className='flex h-12 w-12 items-center justify-center rounded-3xl bg-blue-100 text-blue-700'>
                        <contact.icon className='h-5 w-5' />
                      </div>
                      <div>
                        <p className='text-sm font-semibold text-slate-900'>{contact.label}</p>
                        <p className='text-sm text-slate-500'>{contact.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className='rounded-[2rem] border border-slate-200 bg-gradient-to-br from-[#EFF6FF] via-[#DBEAFE] to-white p-8 shadow-xl'>
                <div className='space-y-5'>
                  <p className='text-sm font-semibold uppercase tracking-[0.25em] text-blue-700'>Partner with us</p>
                  <h3 className='text-3xl font-bold text-slate-900'>Become a laundry partner today.</h3>
                  <p className='text-base text-slate-600'>Grow with a trusted service partner and access a steady flow of orders with full operational support.</p>
                  <div className='mt-8 grid gap-4'>
                    <div className='rounded-[1.75rem] bg-white p-5 shadow-sm'>
                      <p className='text-sm font-semibold text-slate-900'>Flexible onboarding</p>
                      <p className='mt-2 text-sm text-slate-500'>Simple steps to join our partner network.</p>
                    </div>
                    <div className='rounded-[1.75rem] bg-white p-5 shadow-sm'>
                      <p className='text-sm font-semibold text-slate-900'>Local support</p>
                      <p className='mt-2 text-sm text-slate-500'>Dedicated onboarding and marketing resources.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>

      <BookingModal isOpen={bookingModalOpen} onClose={() => setBookingModalOpen(false)} />
      <PartnerModal isOpen={partnerModalOpen} onClose={() => setPartnerModalOpen(false)} />
      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onQtyChange={changeQty}
          onCheckout={() => { setCartOpen(false); setBookingModalOpen(true); }}
        />
      )}
      <div className='fixed bottom-6 left-6 z-30 flex flex-col gap-4'>
        <FloatingButton icon={MessageCircle} label='WhatsApp' href='https://wa.me/919876543210' />
        <FloatingButton icon={Instagram} label='Instagram' href='https://instagram.com' variant='dark' />
      </div>

      <div className='fixed bottom-6 right-6 z-30 flex flex-col items-end gap-4'>
        <AnimatePresence>
          {cartCount > 0 && (
            <motion.button
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              onClick={() => setCartOpen(true)}
              className='group flex items-center gap-3 rounded-full border border-blue-100 bg-white px-6 py-4 text-sm font-bold text-blue-900 shadow-2xl transition hover:scale-105'
            >
              <div className='relative'>
                <ShoppingCart className='h-5 w-5' />
                <span className='absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white shadow-lg'>
                  {cartCount}
                </span>
              </div>
              View Cart
            </motion.button>
          )}
        </AnimatePresence>
        <button
          onClick={() => setPartnerModalOpen(true)}
          className='inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#1E3A8A] to-[#38BDF8] px-6 py-4 text-sm font-semibold text-white shadow-2xl transition hover:scale-105'
        >
          Become a Partner
          <ChevronRight className='h-4 w-4' />
        </button>
      </div>

      <footer className='border-t border-slate-200 bg-white py-8'>
        <div className='mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:px-8 lg:flex-row lg:items-center lg:justify-between'>
          <div className='flex items-center gap-3'>
            <img
              src='/images/left-photo.jpg'
              alt='Mr. WashWala'
              className='h-14 w-auto object-contain'
            />
            <p className='text-sm text-slate-500'>Laundry care that feels premium and simple.</p>
          </div>
          <div className='flex flex-wrap items-center gap-6 text-sm text-slate-600'>
            <a href='#services' className='transition hover:text-blue-900'>Home</a>
            <a href='#services' className='transition hover:text-blue-900'>Services</a>
            <a href='#contact' className='transition hover:text-blue-900'>Contact</a>
          </div>
          <div className='flex items-center gap-4 text-slate-600'>
            <a href='https://instagram.com' target='_blank' rel='noreferrer' className='transition hover:text-blue-900'>
              <Instagram className='h-5 w-5' />
            </a>
            <a href='https://wa.me/919876543210' target='_blank' rel='noreferrer' className='transition hover:text-blue-900'>
              <MessageCircle className='h-5 w-5' />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
