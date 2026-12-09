export type SectorCategory = 'todos' | 'droguerias' | 'opticas' | 'minimercados' | 'recepcion';

export type FinishId = 'blanco-clinico' | 'negro-grafito' | 'roble-nordico' | 'titanio-antracita';

export interface ProductFinish {
  id: FinishId;
  name: string;
  colorHex: string;
  accentHex: string;
  materialLabel: string;
  description: string;
}

export interface ProductDimensions {
  widthMm: number;
  heightMm: number;
  depthMm: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  tagline: string;
  sector: SectorCategory;
  categoryName: string;
  priceCop: number;
  originalPriceCop?: number;
  dimensions: ProductDimensions;
  specs: ProductSpec[];
  description: string;
  features: string[];
  finishes: ProductFinish[];
  defaultFinishId: FinishId;
  leadTimeDays: number;
  modelType: 'gondola' | 'mostrador' | 'gavetero' | 'optica-panel' | 'checkout' | 'vitrina';
  inStock: boolean;
  isPopular?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  id: string; // unique item uuid (productId + finishId)
  product: Product;
  selectedFinish: ProductFinish;
  quantity: number;
  customNotes?: string;
}

export type PaymentMethodType = 'pse' | 'nequi' | 'tarjeta' | 'credito_idl';

export interface CheckoutCustomerData {
  fullName: string;
  documentType: 'CC' | 'NIT' | 'CE' | 'Pasaporte';
  documentNumber: string;
  email: string;
  phone: string;
  companyName?: string;
  city: string;
  department: string;
  address: string;
  notes?: string;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  subtotalCop: number;
  shippingCop: number;
  taxCop: number;
  totalCop: number;
  paymentMethod: PaymentMethodType;
  customer: CheckoutCustomerData;
  status: 'aprobado' | 'pendiente' | 'en_fabricacion';
  estimatedDeliveryDate: string;
}

export interface CustomProjectEstimate {
  sector: 'drogueria' | 'optica' | 'minimercado' | 'oficina';
  areaSquareMeters: number;
  finishPreference: FinishId;
  lightingPack: boolean;
  includeCheckout: boolean;
  includeStorageGaveteros: boolean;
  expressInstallation: boolean;
}
