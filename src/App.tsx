import React, { useState, useEffect } from 'react';
import { Product, ProductFinish, CartItem, SectorCategory } from './types';
import { PRODUCTS_CATALOG, COLOMBIAN_CITIES } from './data/products';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { CustomProjectCalculator } from './components/CustomProjectCalculator';
import { CompanyServices } from './components/CompanyServices';
import { Footer } from './components/Footer';
import { Product3DModal } from './components/Product3DModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { MessageCircle, Camera, Rotate3d, Boxes, Check } from 'lucide-react';

export default function App() {
  // Sector filter
  const [selectedSector, setSelectedSector] = useState<SectorCategory>('todos');

  // Cart state persisted to localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('idl_mobiliario_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedCity, setSelectedCity] = useState<string>(COLOMBIAN_CITIES[0].name);

  // Modals state
  const [active3DProduct, setActive3DProduct] = useState<Product | null>(null);
  const [active3DMode, setActive3DMode] = useState<'3d' | 'ar'>('3d');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('idl_mobiliario_cart', JSON.stringify(cartItems));
    } catch {
      // ignore
    }
  }, [cartItems]);

  // Cart handlers
  const handleAddToCart = (product: Product, finish: ProductFinish, quantity: number) => {
    const itemKey = `${product.id}-${finish.id}`;
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === itemKey);
      if (existingIdx >= 0) {
        const copy = [...prev];
        copy[existingIdx].quantity += quantity;
        return copy;
      }
      return [
        ...prev,
        {
          id: itemKey,
          product,
          selectedFinish: finish,
          quantity,
        },
      ];
    });
  };

  const handleUpdateQuantity = (itemId: string, qty: number) => {
    if (qty <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Open 3D / AR modal
  const handleOpenProduct3D = (product: Product, initialMode: '3d' | 'ar' = '3d') => {
    setActive3DProduct(product);
    setActive3DMode(initialMode);
  };

  const handleCloseProduct3D = () => {
    setActive3DProduct(null);
  };

  // Calculations for checkout
  const currentCityObj = COLOMBIAN_CITIES.find((c) => c.name === selectedCity) || COLOMBIAN_CITIES[0];
  const shippingCost = cartItems.length === 0 ? 0 : currentCityObj.shippingCost;
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.priceCop * item.quantity, 0);

  const featuredProduct = PRODUCTS_CATALOG[0];

  const scrollToCatalog = () => {
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCalculator = () => {
    const el = document.getElementById('cotizador');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar
        cartCount={cartItems.reduce((acc, it) => acc + it.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        selectedSector={selectedSector}
        onSelectSector={setSelectedSector}
      />

      {/* Main Hero Section */}
      <Hero
        featuredProduct={featuredProduct}
        onOpenProduct3D={handleOpenProduct3D}
        onExploreCatalog={scrollToCatalog}
        onOpenCalculator={scrollToCalculator}
      />

      {/* Interactive 3D & AR Catalog Section */}
      <CatalogSection
        products={PRODUCTS_CATALOG}
        selectedSector={selectedSector}
        onSelectSector={setSelectedSector}
        onOpenProduct3D={handleOpenProduct3D}
        onAddToCart={handleAddToCart}
      />

      {/* Custom Project Fit-Out Calculator by m² */}
      <CustomProjectCalculator />

      {/* IDL Mobiliario Company Services, Manufacturing Plant & Background */}
      <CompanyServices />

      {/* Official Footer with Bogotá Sede and Payment Badges */}
      <Footer />

      {/* 3D Studio & Realidad Aumentada Modal */}
      <Product3DModal
        product={active3DProduct}
        isOpen={active3DProduct !== null}
        onClose={handleCloseProduct3D}
        onAddToCart={handleAddToCart}
        initialMode={active3DMode}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
      />

      {/* Colombian Payment Gateway Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        subtotal={subtotal}
        shippingCost={shippingCost}
        selectedCity={selectedCity}
        onClearCart={handleClearCart}
      />

      {/* Floating WhatsApp Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
        <a
          href="https://wa.me/573174039930?text=Hola%20IDL%20Mobiliario,%20deseo%20asesor%C3%ADa%20personalizada%20para%20mi%20local"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-2xl shadow-emerald-500/30 transition-all hover:scale-105"
        >
          <MessageCircle className="w-5 h-5 fill-slate-950 text-emerald-500" />
          <span className="hidden sm:inline">WhatsApp Asesor Comercial (+57 317 4039930)</span>
          <span className="sm:hidden font-mono">Chat IDL</span>
        </a>
      </div>
    </div>
  );
}
