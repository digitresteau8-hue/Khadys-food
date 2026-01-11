
import React, { useState, useEffect, useMemo, useRef } from 'react';
import Navbar from './components/Navbar.tsx';
import AIChat from './components/AIChat.tsx';
import AdminDashboard from './components/AdminDashboard.tsx';
import DeliveryEstimator from './components/DeliveryEstimator.tsx';
import ItemDetailsModal from './components/ItemDetailsModal.tsx';
import TraiteurView from './components/TraiteurView.tsx';
import OrderTracking from './components/OrderTracking.tsx';
import Receipt from './components/Receipt.tsx';
import Toast, { ToastType } from './components/Toast.tsx';
import { KhadyLogo } from './components/KhadyLogo.tsx';
import { playSound } from './utils/audio.ts';
import { Page, MenuItem, CartItem, Order, UserProfile, MenuCategory } from './types.ts';
import { MENU_ITEMS, LOGO_VIDEO_URL, LOGO_URL, REVIEWS, ADMIN_PASSWORD } from './constants.ts';
import { 
  User, Package, Calendar, ArrowLeft, UtensilsCrossed, Settings, LogOut, Camera, 
  ChevronRight, Search, ShoppingBag, Plus, Minus, Star, Quote, Trash2, MessageSquare, TrendingUp
} from 'lucide-react';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [splashFade, setSplashFade] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);
  const [toast, setToast] = useState<{message: string, type: ToastType} | null>(null);
  const [heroIndex, setHeroIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'Touts'>('Touts');
  const [greetingIdx, setGreetingIdx] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => localStorage.getItem('khadys_auth') === 'true');
  const [isAdmin, setIsAdmin] = useState<boolean>(() => localStorage.getItem('khadys_is_admin') === 'true');
  const [authData, setAuthData] = useState({ phone: '+227 ', password: '', name: '', email: '' });

  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('khadys_user_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Client VIP', phone: '', points: 0, rank: 'Silver', referralCode: 'KHADY-227-VIP'
    };
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('khadys_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [items, setItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('khadys_menu_items');
    return saved ? JSON.parse(saved) : MENU_ITEMS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('khadys_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [showReceipt, setShowReceipt] = useState<Order | null>(null);

  const heroImages = useMemo(() => items.filter(i => i.isSpécialitéMaison).map(i => i.image), [items]);
  const incontournables = useMemo(() => items.filter(i => i.isSpécialitéMaison).slice(0, 10), [items]);

  // Messages Dynamiques strictement en haut à droite
  const greetings = useMemo(() => {
    return [
      "Salam 👋🏾",
      "Bonjour 👋🏾",
      "Qu'est-ce que vous voulez manger ?"
    ];
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setGreetingIdx(prev => (prev + 1) % greetings.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [greetings]);

  useEffect(() => {
    localStorage.setItem('khadys_menu_items', JSON.stringify(items));
    localStorage.setItem('khadys_user_profile', JSON.stringify(user));
    localStorage.setItem('khadys_cart', JSON.stringify(cart));
    localStorage.setItem('khadys_orders', JSON.stringify(orders));
    localStorage.setItem('khadys_auth', isAuthenticated.toString());
    localStorage.setItem('khadys_is_admin', isAdmin.toString());
  }, [items, user, cart, orders, isAuthenticated, isAdmin]);

  useEffect(() => {
    if (currentPage === Page.HOME && heroImages.length > 0) {
      const interval = setInterval(() => setHeroIndex(prev => (prev + 1) % heroImages.length), 4000);
      return () => clearInterval(interval);
    }
  }, [currentPage, heroImages]);

  useEffect(() => {
    if (showSplash) {
      const timer = setTimeout(() => { 
        setSplashFade(true); 
        setTimeout(() => setShowSplash(false), 800); 
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [showSplash]);

  const showNotification = (message: string, type: ToastType = 'success') => setToast({ message, type });

  const exitSplash = () => {
    setSplashFade(true);
    setTimeout(() => setShowSplash(false), 800);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (authData.email === 'admin@khadys.com' || authData.password === ADMIN_PASSWORD) {
      setIsAdmin(true);
      setIsAuthenticated(true);
      setUser(prev => ({ ...prev, name: 'Chef Khady (Admin)', rank: 'Platinum' }));
      showNotification("Accès Gérante accordé ! ✨");
    } else {
      setIsAuthenticated(true);
      setIsAdmin(false);
      setUser(prev => ({ ...prev, name: authData.name || 'Client', phone: authData.phone }));
      showNotification(`Bienvenue chez Khady's !`);
    }
    playSound('success');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdmin(false);
    showNotification("À bientôt ! 👋🏾", "info");
    playSound('pop');
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (showSplash) {
    return (
      <div className={`fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center transition-opacity duration-1000 ${splashFade ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
          <video 
            ref={videoRef} 
            autoPlay 
            muted 
            playsInline 
            onCanPlay={() => setVideoLoaded(true)} 
            onEnded={exitSplash} 
            className={`w-full h-full object-cover transition-opacity duration-1000 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
          >
            <source src={LOGO_VIDEO_URL} type="video/mp4" />
          </video>
          {!videoLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white animate-pulse">
               <img src={LOGO_URL} className="w-32 h-32 rounded-full border-2 border-brand-brown mb-4" />
               <p className="text-brand-brown font-black uppercase tracking-tighter text-[10px]">Chargement du Logo...</p>
            </div>
          )}
          <button onClick={exitSplash} className="absolute bottom-12 px-8 py-4 bg-brand-brown text-brand-gold rounded-full font-black uppercase italic text-[10px] tracking-[0.2em] flex items-center gap-3 shadow-2xl active:scale-95 transition-all">
            Entrer chez Khady's <ChevronRight size={14} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-light flex flex-col items-center">
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      
      {activeOrder && (
        <div className="fixed inset-0 z-[120] bg-brand-light overflow-y-auto p-6 animate-fade-in">
          <header className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-black italic uppercase text-brand-brown">Suivi Commande</h2>
            <button onClick={() => setActiveOrder(null)} className="p-3 bg-white rounded-2xl shadow-sm"><ArrowLeft size={20}/></button>
          </header>
          <OrderTracking order={activeOrder} onComplete={() => {}} />
          <button onClick={() => { setShowReceipt(activeOrder); setActiveOrder(null); }} className="w-full mt-8 bg-brand-brown text-brand-gold py-5 rounded-3xl font-black uppercase shadow-xl italic">Voir le Ticket</button>
        </div>
      )}
      
      {showReceipt && <Receipt order={showReceipt} onClose={() => setShowReceipt(null)} />}

      <main className={`flex-1 w-full max-lg bg-brand-light min-h-screen ${currentPage !== Page.ADMIN ? 'pb-32' : ''}`}>
        
        {currentPage === Page.HOME && (
          <div className="animate-fade-in">
            {/* Header Fidèle : Logo gauche, Greeting & Profil à droite */}
            <header className="flex justify-between items-center p-6 bg-white sticky top-0 z-40 shadow-sm">
              <KhadyLogo />
              <div className="flex items-center gap-2">
                <div className="text-right pr-1">
                   <p key={greetingIdx} className="text-[10px] font-black uppercase italic text-brand-brown animate-fade-in leading-tight">
                      {greetings[greetingIdx]}
                   </p>
                </div>
                <div className="flex items-center gap-1.5">
                   <div className="w-9 h-9 bg-brand-gold/20 rounded-xl flex items-center justify-center text-brand-brown shadow-sm border border-brand-gold/10">
                      <TrendingUp size={16} className="text-brand-orange" />
                   </div>
                   <button onClick={() => setCurrentPage(Page.COMPTE)} className="w-10 h-10 rounded-2xl bg-brand-brown/5 flex items-center justify-center overflow-hidden border border-brand-orange/20">
                      {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <User size={16} className="text-brand-brown/60" />}
                   </button>
                </div>
              </div>
            </header>

            {/* Bande Annonce Défilante (Marquee) */}
            <div className="bg-brand-brown py-3 overflow-hidden whitespace-nowrap border-y border-white/5">
              <div className="animate-marquee inline-block text-[10px] font-black uppercase italic text-brand-gold tracking-[0.2em]">
                 ✨ BUFFET ROYAL DISPONIBLE ! 🍛 LIVRAISON EXPRESS BILLO ! 🏍️ LE GOÛT DE NIAMEY EN UN CLIC ! &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                 ✨ BUFFET ROYAL DISPONIBLE ! 🍛 LIVRAISON EXPRESS BILLO ! 🏍️ LE GOÛT DE NIAMEY EN UN CLIC ! &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              </div>
            </div>

            {/* Hero Slider AUTOMATIQUE */}
            <section className="px-6 mt-6">
              <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden shadow-2xl bg-brand-brown cursor-pointer" onClick={() => setCurrentPage(Page.MENU)}>
                {heroImages.map((img, idx) => (
                  <img key={idx} src={img} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${heroIndex === idx ? 'opacity-60' : 'opacity-0'}`} />
                ))}
                <div className="absolute bottom-10 left-10 z-10">
                   <span className="bg-brand-orange text-white text-[8px] font-black uppercase px-4 py-1.5 rounded-full mb-3 inline-block tracking-widest shadow-xl">Premium Niamey</span>
                   <h3 className="text-4xl font-black italic uppercase leading-none tracking-tighter text-white drop-shadow-2xl">LE GOÛT DE <br/> L'AFRIQUE</h3>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              </div>
            </section>

            {/* Cartes de Navigation */}
            <nav className="grid grid-cols-2 gap-4 px-6 mt-8">
              <button onClick={() => setCurrentPage(Page.MENU)} className="bg-brand-brown h-44 rounded-[3rem] text-brand-gold flex flex-col items-center justify-center gap-4 shadow-xl active:scale-95 transition-transform">
                <div className="bg-brand-gold/10 p-5 rounded-full border border-brand-gold/20"><UtensilsCrossed size={40} /></div>
                <span className="font-black text-[12px] uppercase italic tracking-widest">La Carte</span>
              </button>
              <div className="grid grid-rows-3 gap-4">
                <button onClick={() => setCurrentPage(Page.PACKS)} className="bg-brand-gold text-brand-brown rounded-2xl flex items-center justify-center gap-3 font-black text-[9px] uppercase italic shadow-lg active:scale-95 transition-transform"><Package size={16} /> Pack-Buffet</button>
                <button onClick={() => setCurrentPage(Page.BOX)} className="bg-brand-orange text-white rounded-2xl flex items-center justify-center gap-3 font-black text-[9px] uppercase italic shadow-lg active:scale-95 transition-transform"><Package size={16} /> Box Sauce</button>
                <button onClick={() => setCurrentPage(Page.TRAITEUR)} className="bg-white border-2 border-brand-brown/5 rounded-2xl flex items-center justify-center gap-3 font-black text-[9px] uppercase italic active:scale-95 transition-transform"><Calendar size={16} /> Event/Devis</button>
              </div>
            </nav>

            {/* Section Les Incontournables en défilement automatique infini */}
            <section className="mt-12 overflow-hidden">
               <div className="px-6 flex justify-between items-end mb-6">
                  <h3 className="text-xl font-black italic uppercase text-brand-brown leading-none flex items-center gap-3">
                    <span className="text-brand-orange text-2xl animate-pulse">🧡</span> LES INCONTOURNABLES
                  </h3>
               </div>
               
               {/* Container du défilement automatique */}
               <div className="relative w-full overflow-hidden pb-8">
                  <div className="flex gap-6 animate-infinite-scroll hover:pause-animation">
                    {/* On double la liste pour l'effet infini parfait */}
                    {[...incontournables, ...incontournables].map((item, idx) => (
                      <div 
                        key={`${item.id}-${idx}`} 
                        onClick={() => setSelectedItem(item)} 
                        className="flex-shrink-0 w-72 bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-gray-50 active:scale-95 transition-transform"
                      >
                         <div className="relative h-44">
                            <img src={item.image} className="w-full h-full object-cover" />
                            <div className="absolute top-4 right-4 bg-brand-gold text-brand-brown p-2 rounded-xl shadow-lg border border-white/20">
                               <Star size={14} fill="currentColor"/>
                            </div>
                         </div>
                         <div className="p-6">
                            <h4 className="font-black italic uppercase text-[11px] text-brand-brown mb-2 truncate">{item.name}</h4>
                            <div className="flex justify-between items-center">
                               <span className="font-black text-brand-orange text-sm">{item.price} F</span>
                               <div className="flex text-brand-gold gap-0.5">
                                  <Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/><Star size={10} className="text-gray-200" fill="currentColor"/>
                               </div>
                            </div>
                         </div>
                      </div>
                    ))}
                  </div>
               </div>
            </section>

            {/* Billo Express Estimator */}
            <div className="px-6 my-8"><DeliveryEstimator /></div>

            {/* Avis Clients avec Réponses Admin */}
            <section className="mt-12 px-6 mb-12">
               <h3 className="text-xl font-black italic uppercase text-brand-brown leading-none mb-8 text-center">Ce que disent les Gourmets</h3>
               <div className="space-y-8">
                  {REVIEWS.map((rev) => (
                    <div key={rev.id} className="space-y-4 animate-fade-in">
                      <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-50 relative overflow-hidden">
                         <Quote className="absolute -top-2 -right-2 text-brand-orange/5 w-24 h-24" />
                         <div className="flex gap-4 items-center mb-4">
                            <img src={rev.image} className="w-14 h-14 rounded-2xl object-cover border-2 border-brand-orange/20 shadow-md" />
                            <div>
                               <p className="font-black text-[11px] text-brand-brown uppercase italic leading-none mb-1">{rev.name}</p>
                               <div className="flex text-brand-gold">
                                 {[...Array(5)].map((_, i) => <Star key={i} size={10} fill={i < rev.rating ? "currentColor" : "none"}/>)}
                               </div>
                            </div>
                         </div>
                         <p className="text-[12px] text-gray-500 font-medium leading-relaxed italic">"{rev.comment}"</p>
                      </div>
                      
                      {rev.adminReply && (
                        <div className="ml-10 bg-brand-orange/5 p-5 rounded-[2rem] border-l-4 border-brand-orange flex gap-4 animate-slide-up shadow-sm">
                           <div className="w-10 h-10 rounded-full bg-brand-brown flex items-center justify-center text-brand-gold shrink-0 shadow-lg border-2 border-white">
                              <MessageSquare size={16} />
                           </div>
                           <div>
                              <p className="text-[9px] font-black uppercase text-brand-orange tracking-widest mb-1.5">Chef Khady's</p>
                              <p className="text-[11px] text-brand-brown font-bold italic leading-snug">"{rev.adminReply}"</p>
                           </div>
                        </div>
                      )}
                    </div>
                  ))}
               </div>
            </section>
          </div>
        )}

        {/* Autres pages (Menu, Cart, etc.) */}
        {currentPage === Page.MENU && (
          <div className="animate-fade-in p-6">
            <header className="flex items-center gap-4 mb-8">
               <button onClick={() => setCurrentPage(Page.HOME)} className="p-3 bg-white rounded-2xl shadow-sm"><ArrowLeft size={20}/></button>
               <div className="flex-1 bg-white flex items-center px-5 py-4 rounded-2xl shadow-sm">
                  <Search size={18} className="text-gray-300 mr-3"/>
                  <input type="text" placeholder="Rechercher..." className="bg-transparent border-none outline-none text-xs font-bold w-full" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
               </div>
            </header>
            <div className="grid grid-cols-1 gap-6">
               {items.filter(i => (activeCategory === 'Touts' || i.category === activeCategory) && i.name.toLowerCase().includes(searchQuery.toLowerCase())).map(item => (
                 <div key={item.id} onClick={() => setSelectedItem(item)} className="bg-white p-4 rounded-[2.5rem] flex gap-4 shadow-sm border border-gray-50 active:scale-95 transition-all">
                    <img src={item.image} className="w-24 h-24 rounded-[1.8rem] object-cover" />
                    <div className="flex-1 flex flex-col justify-center">
                       <h4 className="font-black text-xs uppercase italic text-brand-brown leading-tight mb-1">{item.name}</h4>
                       <p className="font-black text-brand-orange text-sm">{item.price} F</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        )}

        {currentPage === Page.TRAITEUR && <TraiteurView />}

        {currentPage === Page.COMPTE && (
          <div className="min-h-screen animate-fade-in p-6">
            <header className="flex items-center justify-between mb-8">
               <button onClick={() => setCurrentPage(Page.HOME)} className="p-3 bg-brand-brown/5 rounded-2xl"><ArrowLeft size={20}/></button>
               <h2 className="text-xl font-black italic uppercase text-brand-brown">Compte VIP</h2>
            </header>
            <div className="bg-brand-brown p-8 rounded-[3rem] text-white">
              <h3 className="text-2xl font-black italic text-brand-gold">{user.name}</h3>
              <p className="text-[10px] font-black uppercase text-white/40">Membre Silver Club</p>
            </div>
            {isAdmin && <button onClick={() => setCurrentPage(Page.ADMIN)} className="w-full mt-6 bg-brand-orange py-4 rounded-2xl font-black text-white uppercase italic">Dashboard Admin</button>}
          </div>
        )}

        {currentPage === Page.ADMIN && (
          <AdminDashboard items={items} setItems={setItems} orders={orders} setOrders={setOrders} reviews={[]} setReviews={() => {}} onExit={() => setCurrentPage(Page.COMPTE)} />
        )}
      </main>
      
      {currentPage !== Page.ADMIN && <Navbar currentPage={currentPage} setPage={setCurrentPage} cartCount={cart.length} />}
      <AIChat />
      <ItemDetailsModal item={selectedItem} isOpen={!!selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={(item, qty, instr) => {
        setCart(prev => [...prev, { ...item, quantity: qty, instructions: instr }]);
        showNotification(`${item.name} ajouté !`);
      }} />
    </div>
  );
};

export default App;
