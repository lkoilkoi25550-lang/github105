
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Product, Expense, Invoice, InvoiceItem } from './types';

// --- ICONS ---
const SaleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
);
const InventoryIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
);
const ExpenseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-5 4h.01M12 16h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const DataIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
);
const InvoiceIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
);
const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
);
const PencilIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
    </svg>
);
const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);
const ClipboardListIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
);
const WarningIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 text-red-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-4a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
    </svg>
);
const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const LockClosedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

const LoadingSpinnerIcon = () => (
    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

// --- DUMMY DATA ---
const initialProducts: Product[] = [
    { id: '1', name: 'لابتوب Dell XPS 15', category: 'لابتوبات', price: 6500, quantity: 15, minQuantity: 5 },
    { id: '2', name: 'شاشة Samsung Odyssey G7', category: 'شاشات', price: 2800, quantity: 22, minQuantity: 10 },
    { id: '3', name: 'كيبورد Logitech MX Keys', category: 'اكسسوارات', price: 450, quantity: 40, minQuantity: 15 },
    { id: '4', name: 'ماوس Logitech MX Master 3', category: 'اكسسوارات', price: 400, quantity: 35, minQuantity: 15 },
    { id: '5', name: 'معالج Intel Core i9-13900K', category: 'مكونات', price: 2500, quantity: 4, minQuantity: 5 },
    { id: '6', name: 'كرت شاشة NVIDIA RTX 4080', category: 'مكونات', price: 5000, quantity: 12, minQuantity: 8 },
];

const initialExpenses: Expense[] = [
    { id: '1', description: 'فاتورة كهرباء', amount: 350, date: '2023-10-15' },
    { id: '2', description: 'إيجار المحل', amount: 2000, date: '2023-10-01' },
];

const initialInvoices: Invoice[] = [];

// --- UTILITY & HELPER FUNCTIONS ---
const loadFromLocalStorage = <T,>(key: string, initialValue: T): T => {
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
    } catch (error) {
        console.error(`Error loading ${key} from localStorage`, error);
        return initialValue;
    }
};

const hashString = async (input: string): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};


// --- COMPONENTS ---
interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    size?: 'md' | 'lg' | 'xl';
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, size = 'md' }) => {
    if (!isOpen) return null;
    const sizeClasses = {
        md: 'max-w-md',
        lg: 'max-w-lg',
        xl: 'max-w-xl',
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 transition-opacity duration-300">
            <div className={`bg-slate-800 rounded-lg shadow-2xl p-6 w-full ${sizeClasses[size]} m-4 transform transition-all duration-300 scale-95 animate-fade-in-up`}>
                <div className="flex justify-between items-center border-b border-slate-700 pb-3 mb-4">
                    <h2 className="text-xl font-bold text-cyan-400">{title}</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors text-3xl leading-none">&times;</button>
                </div>
                <div>{children}</div>
            </div>
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px) scale(0.95); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

interface AutoBackupConfig {
    isEnabled: boolean;
    email: string;
    lastBackupTimestamp: string | null;
}

interface SecurityConfig {
    passwordHash: string | null;
    securityQuestion: string | null;
    securityAnswerHash: string | null;
}

interface AppState {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
    expenses: Expense[];
    setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
    invoices: Invoice[];
    setInvoices: React.Dispatch<React.SetStateAction<Invoice[]>>;
    setToastMessage: (message: string) => void;
    autoBackupConfig: AutoBackupConfig;
    setAutoBackupConfig: React.Dispatch<React.SetStateAction<AutoBackupConfig>>;
    securityConfig: SecurityConfig;
    setSecurityConfig: React.Dispatch<React.SetStateAction<SecurityConfig>>;
}

type CartItem = { 
    productId: string; 
    name: string; 
    quantity: number; 
    price: number;
    stock: number;
};

// --- PAGES ---
const SalesPage: React.FC<Omit<AppState, 'autoBackupConfig' | 'setAutoBackupConfig' | 'securityConfig' | 'setSecurityConfig'>> = ({ products, setProducts, invoices, setInvoices, setToastMessage }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (product: Product) => {
        if (product.quantity <= 0) {
            setToastMessage(`المنتج ${product.name} غير متوفر بالمخزون`);
            return;
        }
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.productId === product.id);
            if (existingItem) {
                if (existingItem.quantity < product.quantity) {
                    return prevCart.map(item =>
                        item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
                    );
                } else {
                    setToastMessage(`لا يمكن إضافة المزيد من ${product.name}, الكمية المتاحة ${product.quantity}`);
                    return prevCart;
                }
            } else {
                return [...prevCart, { productId: product.id, name: product.name, price: product.price, quantity: 1, stock: product.quantity }];
            }
        });
    };

    const updateCartQuantity = (productId: string, newQuantity: number) => {
        setCart(prevCart => {
            const itemToUpdate = prevCart.find(item => item.productId === productId);
            if (itemToUpdate && newQuantity > itemToUpdate.stock) {
                 setToastMessage(`الكمية القصوى المتاحة هي ${itemToUpdate.stock}`);
                 return prevCart;
            }
            if (newQuantity <= 0) {
                return prevCart.filter(item => item.productId !== productId);
            }
            return prevCart.map(item =>
                item.productId === productId ? { ...item, quantity: newQuantity } : item
            );
        });
    };
    
    const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.price * item.quantity), 0), [cart]);

    const handleCheckout = () => {
        if (cart.length === 0) return;

        const newInvoice: Invoice = {
            id: Date.now().toString(),
            invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
            date: new Date().toISOString().split('T')[0],
            items: cart.map(item => ({
                productId: item.productId,
                productName: item.name,
                quantity: item.quantity,
                price: item.price,
            })),
            totalAmount: cartTotal,
        };
        
        setInvoices(prevInvoices => [newInvoice, ...prevInvoices]);
        
        setProducts(prevProducts => {
            const newProducts = [...prevProducts];
            cart.forEach(cartItem => {
                const productIndex = newProducts.findIndex(p => p.id === cartItem.productId);
                if (productIndex > -1) {
                    newProducts[productIndex].quantity -= cartItem.quantity;
                }
            });
            return newProducts;
        });

        setCart([]);
        setToastMessage(`تم إنشاء الفاتورة رقم ${newInvoice.invoiceNumber} بنجاح.`);
    };

    const filteredProducts = useMemo(() =>
        products.filter(p =>
            p.name.toLowerCase().includes(searchTerm.toLowerCase())
        ), [products, searchTerm]);

    return (
        <div className="flex gap-6 h-full">
            <div className="flex-grow">
                <h1 className="text-3xl font-bold mb-6 text-cyan-400">صفحة المبيعات</h1>
                <input
                    type="text"
                    placeholder="ابحث عن منتج..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full p-3 mb-6 bg-slate-800 border border-slate-700 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                />
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map(product => (
                            <div key={product.id} className={`bg-slate-800 rounded-lg shadow-lg p-4 flex flex-col justify-between transition-transform transform hover:-translate-y-1 ${product.quantity === 0 ? 'opacity-50' : 'cursor-pointer'}`}
                                onClick={() => addToCart(product)}>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                                    <p className="text-sm text-slate-400">{product.category}</p>
                                </div>
                                <div className="flex justify-between items-center mt-4">
                                    <span className="text-cyan-400 font-bold">{product.price.toLocaleString()} جنيه</span>
                                    <span className={`px-3 py-1 text-sm rounded-full font-semibold ${
                                        (product.minQuantity !== undefined && product.quantity <= product.minQuantity) || product.quantity === 0
                                        ? 'bg-red-500/20 text-red-300'
                                        : product.quantity > 5 ? 'bg-green-500/20 text-green-300'
                                        : 'bg-yellow-500/20 text-yellow-300'
                                    }`}>
                                        المخزون: {product.quantity}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 bg-slate-800 rounded-lg">
                        <p className="text-slate-400">لا توجد منتجات تطابق بحثك.</p>
                    </div>
                )}
            </div>
            <div className="w-96 bg-slate-800 rounded-lg shadow-lg flex flex-col p-4">
                <h2 className="text-xl font-bold mb-4 border-b border-slate-700 pb-2 text-cyan-400">الفاتورة الحالية</h2>
                <div className="flex-grow overflow-y-auto pr-2">
                    {cart.length === 0 ? (
                        <p className="text-slate-400 text-center mt-8">السلة فارغة</p>
                    ) : (
                        <div className="space-y-3">
                            {cart.map(item => (
                                <div key={item.productId} className="flex justify-between items-center bg-slate-700/50 p-2 rounded-md">
                                    <div>
                                        <p className="font-semibold">{item.name}</p>
                                        <p className="text-sm text-slate-400">{item.price.toLocaleString()} جنيه</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button onClick={() => updateCartQuantity(item.productId, item.quantity - 1)} className="w-6 h-6 bg-slate-600 rounded">-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateCartQuantity(item.productId, item.quantity + 1)} className="w-6 h-6 bg-slate-600 rounded">+</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div className="border-t border-slate-700 pt-4 mt-4">
                    <div className="flex justify-between items-center mb-4 text-lg">
                        <span className="font-semibold">الإجمالي:</span>
                        <span className="font-bold text-cyan-400">{cartTotal.toLocaleString()} جنيه</span>
                    </div>
                    <button onClick={handleCheckout} disabled={cart.length === 0} className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed">
                        إتمام البيع
                    </button>
                     <button onClick={() => setCart([])} disabled={cart.length === 0} className="w-full mt-2 bg-red-600/80 hover:bg-red-700/80 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed">
                        إفراغ السلة
                    </button>
                </div>
            </div>
        </div>
    );
};


const InventoryPage: React.FC<Omit<AppState, 'autoBackupConfig' | 'setAutoBackupConfig' | 'securityConfig' | 'setSecurityConfig'>> = ({ products, setProducts, setToastMessage }) => {
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [isStockModalOpen, setStockModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const newProductFormRef = useRef<HTMLFormElement>(null);
    const editProductFormRef = useRef<HTMLFormElement>(null);
    const addStockFormRef = useRef<HTMLFormElement>(null);

    const totalInventoryValue = useMemo(() => products.reduce((total, product) => total + (product.price * product.quantity), 0), [products]);
    const totalItemsCount = useMemo(() => products.reduce((total, product) => total + product.quantity, 0), [products]);

    const handleAddProduct = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(newProductFormRef.current!);
        const minQtyValue = formData.get('minQuantity') as string;
        const newProduct: Product = {
            id: Date.now().toString(),
            name: formData.get('name') as string,
            category: formData.get('category') as string,
            price: Number(formData.get('price')),
            quantity: Number(formData.get('quantity')),
            minQuantity: minQtyValue ? Number(minQtyValue) : undefined,
        };
        setProducts(prev => [newProduct, ...prev]);
        setToastMessage(`تم إضافة المنتج: ${newProduct.name}`);
        setAddModalOpen(false);
    };

    const openEditModal = (product: Product) => {
        setSelectedProduct(product);
        setEditModalOpen(true);
    };

    const handleEditProduct = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedProduct) return;
        const formData = new FormData(editProductFormRef.current!);
        const minQtyValue = formData.get('minQuantity') as string;
        const updatedProduct: Product = {
            ...selectedProduct,
            name: formData.get('name') as string,
            category: formData.get('category') as string,
            price: Number(formData.get('price')),
            minQuantity: minQtyValue ? Number(minQtyValue) : undefined,
        };
        setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
        setToastMessage(`تم تعديل المنتج: ${updatedProduct.name}`);
        setEditModalOpen(false);
    };

    const openDeleteModal = (product: Product) => {
        setSelectedProduct(product);
        setDeleteModalOpen(true);
    };

    const handleDeleteProduct = () => {
        if (!selectedProduct) return;
        setProducts(prev => prev.filter(p => p.id !== selectedProduct.id));
        setToastMessage(`تم حذف المنتج: ${selectedProduct.name}`);
        setDeleteModalOpen(false);
    };
    
    const handleAddStock = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedProduct) return;
        const formData = new FormData(addStockFormRef.current!);
        const quantityToAdd = Number(formData.get('quantity'));
        
        setProducts(prev => prev.map(p => 
            p.id === selectedProduct.id ? { ...p, quantity: p.quantity + quantityToAdd } : p
        ));
        setToastMessage(`تم تحديث مخزون: ${selectedProduct.name}`);
        setStockModalOpen(false);
    };

    const openStockModal = (product: Product) => {
        setSelectedProduct(product);
        setStockModalOpen(true);
    };
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-cyan-400">صفحة المخازن</h1>
                <button onClick={() => setAddModalOpen(true)} className="flex items-center bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                    <PlusIcon />
                    إضافة منتج جديد
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                    <h2 className="text-lg text-slate-400">إجمالي قيمة المخزون</h2>
                    <p className="text-3xl font-bold text-green-400">{totalInventoryValue.toLocaleString()} جنيه</p>
                </div>
                 <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                    <h2 className="text-lg text-slate-400">إجمالي عدد القطع</h2>
                    <p className="text-3xl font-bold text-cyan-400">{totalItemsCount.toLocaleString()}</p>
                </div>
                <div className="bg-slate-800 rounded-lg shadow-lg p-6">
                    <h2 className="text-lg text-slate-400">عدد المنتجات الفريدة</h2>
                    <p className="text-3xl font-bold text-blue-400">{products.length}</p>
                </div>
            </div>

            <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden">
                <table className="w-full text-right">
                    <thead className="bg-slate-700">
                        <tr>
                            <th className="p-4">المنتج</th>
                            <th className="p-4">الفئة</th>
                            <th className="p-4">السعر</th>
                            <th className="p-4">الكمية المتوفرة</th>
                            <th className="p-4">الحد الأدنى</th>
                            <th className="p-4">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => {
                            const isLowStock = (product.minQuantity !== undefined && product.quantity <= product.minQuantity) || product.quantity === 0;
                            return (
                                <tr key={product.id} className={`border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50 ${isLowStock ? 'bg-red-900/40' : ''}`}>
                                    <td className="p-4 font-semibold">{product.name}</td>
                                    <td className="p-4 text-slate-400">{product.category}</td>
                                    <td className="p-4">{product.price.toLocaleString()} جنيه</td>
                                    <td className="p-4">
                                        <div className="flex items-center">
                                            <span className={`px-3 py-1 text-sm rounded-full font-semibold ${
                                                isLowStock
                                                ? 'bg-red-500/20 text-red-300'
                                                : product.quantity > 5 ? 'bg-green-500/20 text-green-300'
                                                : 'bg-yellow-500/20 text-yellow-300'
                                            }`}>
                                                {product.quantity}
                                            </span>
                                            {isLowStock && <WarningIcon />}
                                        </div>
                                    </td>
                                    <td className="p-4 text-slate-400">{product.minQuantity ?? 'غير محدد'}</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <button onClick={() => openStockModal(product)} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-1 px-3 rounded-md transition-colors text-sm">
                                                إضافة مخزون
                                            </button>
                                            <button onClick={() => openEditModal(product)} title="تعديل المنتج" className="p-2 bg-blue-600/80 hover:bg-blue-700/80 text-white rounded-md transition-colors">
                                                <PencilIcon />
                                            </button>
                                            <button onClick={() => openDeleteModal(product)} title="حذف المنتج" className="p-2 bg-red-600/80 hover:bg-red-700/80 text-white rounded-md transition-colors">
                                                <TrashIcon />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                    <tfoot className="bg-slate-900 font-bold border-t-2 border-slate-700">
                        <tr>
                            <td className="p-4" colSpan={2}>الإجمالي</td>
                            <td className="p-4 text-green-400">{totalInventoryValue.toLocaleString()} جنيه</td>
                            <td className="p-4 text-cyan-400">{totalItemsCount.toLocaleString()}</td>
                            <td className="p-4" colSpan={2}></td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title="إضافة منتج جديد">
                <form ref={newProductFormRef} onSubmit={handleAddProduct} className="space-y-4">
                    <input name="name" type="text" placeholder="اسم المنتج" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="category" type="text" placeholder="الفئة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="price" type="number" placeholder="السعر" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="quantity" type="number" placeholder="الكمية" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="minQuantity" type="number" placeholder="الحد الأدنى للكمية (اختياري)" className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">إضافة</button>
                </form>
            </Modal>

            <Modal isOpen={isEditModalOpen} onClose={() => setEditModalOpen(false)} title={`تعديل بيانات ${selectedProduct?.name}`}>
                <form ref={editProductFormRef} onSubmit={handleEditProduct} className="space-y-4">
                    <input name="name" type="text" placeholder="اسم المنتج" defaultValue={selectedProduct?.name} required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="category" type="text" placeholder="الفئة" defaultValue={selectedProduct?.category} required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="price" type="number" placeholder="السعر" defaultValue={selectedProduct?.price} required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="minQuantity" type="number" placeholder="الحد الأدنى للكمية (اختياري)" defaultValue={selectedProduct?.minQuantity ?? ''} className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">حفظ التعديلات</button>
                </form>
            </Modal>
            
            <Modal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} title={`حذف المنتج ${selectedProduct?.name}`}>
                <div className="space-y-6">
                    <p className="text-slate-300">هل أنت متأكد أنك تريد حذف هذا المنتج؟ لا يمكن التراجع عن هذا الإجراء.</p>
                    <div className="flex justify-end gap-4">
                        <button onClick={() => setDeleteModalOpen(false)} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition-colors">إلغاء</button>
                        <button onClick={handleDeleteProduct} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors">نعم، حذف</button>
                    </div>
                </div>
            </Modal>

            <Modal isOpen={isStockModalOpen} onClose={() => setStockModalOpen(false)} title={`إضافة مخزون لـ ${selectedProduct?.name}`}>
                <form ref={addStockFormRef} onSubmit={handleAddStock} className="space-y-4">
                    <input name="quantity" type="number" placeholder="الكمية المراد إضافتها" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">تحديث المخزون</button>
                </form>
            </Modal>
        </div>
    );
};

const ExpensesPage: React.FC<Omit<AppState, 'autoBackupConfig' | 'setAutoBackupConfig' | 'securityConfig' | 'setSecurityConfig'>> = ({ expenses, setExpenses, setToastMessage }) => {
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
    const newExpenseFormRef = useRef<HTMLFormElement>(null);
    const editExpenseFormRef = useRef<HTMLFormElement>(null);

    const handleAddExpense = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(newExpenseFormRef.current!);
        const newExpense: Expense = {
            id: Date.now().toString(),
            description: formData.get('description') as string,
            amount: Number(formData.get('amount')),
            date: new Date().toISOString().split('T')[0],
        };
        setExpenses(prev => [newExpense, ...prev]);
        setToastMessage(`تم تسجيل مصروف: ${newExpense.description}`);
        setAddModalOpen(false);
    };

    const openEditModal = (expense: Expense) => {
        setSelectedExpense(expense);
        setEditModalOpen(true);
    };

    const handleEditExpense = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedExpense) return;
        const formData = new FormData(editExpenseFormRef.current!);
        const updatedExpense: Expense = {
            ...selectedExpense,
            description: formData.get('description') as string,
            amount: Number(formData.get('amount')),
        };
        setExpenses(prev => prev.map(ex => ex.id === updatedExpense.id ? updatedExpense : ex));
        setToastMessage(`تم تعديل المصروف: ${updatedExpense.description}`);
        setEditModalOpen(false);
    };

    const openDeleteModal = (expense: Expense) => {
        setSelectedExpense(expense);
        setDeleteModalOpen(true);
    };

    const handleDeleteExpense = () => {
        if (!selectedExpense) return;
        setExpenses(prev => prev.filter(ex => ex.id !== selectedExpense.id));
        setToastMessage(`تم حذف المصروف: ${selectedExpense.description}`);
        setDeleteModalOpen(false);
    };
    
    const totalExpenses = useMemo(() => expenses.reduce((sum, exp) => sum + exp.amount, 0), [expenses]);
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-cyan-400">صفحة المصروفات</h1>
                <button onClick={() => setAddModalOpen(true)} className="flex items-center bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                    <PlusIcon />
                    تسجيل مصروف
                </button>
            </div>
            
            <div className="bg-slate-800 rounded-lg shadow-lg p-6 mb-6">
                <h2 className="text-lg text-slate-400">إجمالي المصروفات</h2>
                <p className="text-4xl font-bold text-red-400">{totalExpenses.toLocaleString()} جنيه</p>
            </div>

            <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden">
                <table className="w-full text-right">
                    <thead className="bg-slate-700">
                        <tr>
                            <th className="p-4">الوصف</th>
                            <th className="p-4">المبلغ</th>
                            <th className="p-4">التاريخ</th>
                            <th className="p-4">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {expenses.map(expense => (
                            <tr key={expense.id} className="border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50">
                                <td className="p-4">{expense.description}</td>
                                <td className="p-4 text-red-400">{expense.amount.toLocaleString()} جنيه</td>
                                <td className="p-4 text-slate-400">{expense.date}</td>
                                <td className="p-4">
                                    <div className="flex items-center gap-2">
                                        <button onClick={() => openEditModal(expense)} title="تعديل المصروف" className="p-2 bg-blue-600/80 hover:bg-blue-700/80 text-white rounded-md transition-colors">
                                            <PencilIcon />
                                        </button>
                                        <button onClick={() => openDeleteModal(expense)} title="حذف المصروف" className="p-2 bg-red-600/80 hover:bg-red-700/80 text-white rounded-md transition-colors">
                                            <TrashIcon />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title="تسجيل مصروف جديد">
                <form ref={newExpenseFormRef} onSubmit={handleAddExpense} className="space-y-4">
                    <input name="description" type="text" placeholder="وصف المصروف" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="amount" type="number" placeholder="المبلغ" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">تسجيل</button>
                </form>
            </Modal>

            <Modal isOpen={isEditModalOpen} onClose={() => setEditModalOpen(false)} title={`تعديل مصروف: ${selectedExpense?.description}`}>
                <form ref={editExpenseFormRef} onSubmit={handleEditExpense} className="space-y-4">
                    <input name="description" type="text" placeholder="وصف المصروف" defaultValue={selectedExpense?.description} required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <input name="amount" type="number" placeholder="المبلغ" defaultValue={selectedExpense?.amount} required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
                    <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">حفظ التعديلات</button>
                </form>
            </Modal>
            
            <Modal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} title={`حذف مصروف: ${selectedExpense?.description}`}>
                <div className="space-y-6">
                    <p className="text-slate-300">هل أنت متأكد أنك تريد حذف هذا المصروف؟ لا يمكن التراجع عن هذا الإجراء.</p>
                    <div className="flex justify-end gap-4">
                        <button onClick={() => setDeleteModalOpen(false)} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition-colors">إلغاء</button>
                        <button onClick={handleDeleteExpense} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors">نعم، حذف</button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

const InvoicesPage: React.FC<Omit<AppState, 'autoBackupConfig' | 'setAutoBackupConfig' | 'securityConfig' | 'setSecurityConfig'>> = ({ invoices }) => {
    const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-cyan-400">الفواتير</h1>
             <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden">
                <table className="w-full text-right">
                    <thead className="bg-slate-700">
                        <tr>
                            <th className="p-4">رقم الفاتورة</th>
                            <th className="p-4">التاريخ</th>
                            <th className="p-4">عدد الأصناف</th>
                            <th className="p-4">الإجمالي</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoices.length > 0 ? invoices.map(invoice => (
                            <tr key={invoice.id} className="border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50 cursor-pointer" onClick={() => setSelectedInvoice(invoice)}>
                                <td className="p-4 font-mono">{invoice.invoiceNumber}</td>
                                <td className="p-4 text-slate-400">{invoice.date}</td>
                                <td className="p-4">{invoice.items.length}</td>
                                <td className="p-4 text-cyan-400 font-bold">{invoice.totalAmount.toLocaleString()} جنيه</td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={4} className="text-center p-8 text-slate-400">لا توجد فواتير بعد.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            {selectedInvoice && (
                <Modal isOpen={!!selectedInvoice} onClose={() => setSelectedInvoice(null)} title={`تفاصيل الفاتورة ${selectedInvoice.invoiceNumber}`} size="lg">
                    <div className="space-y-4">
                        <p><span className="font-semibold text-slate-400">التاريخ:</span> {selectedInvoice.date}</p>
                        <div className="border-t border-slate-700 pt-2">
                             <table className="w-full text-right">
                                <thead className="border-b border-slate-600">
                                    <tr>
                                        <th className="py-2">المنتج</th>
                                        <th className="py-2">الكمية</th>
                                        <th className="py-2">سعر الوحدة</th>
                                        <th className="py-2">المجموع</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {selectedInvoice.items.map(item => (
                                        <tr key={item.productId} className="border-b border-slate-700 last:border-b-0">
                                            <td className="py-2">{item.productName}</td>
                                            <td className="py-2">{item.quantity}</td>
                                            <td className="py-2">{item.price.toLocaleString()} جنيه</td>
                                            <td className="py-2">{(item.quantity * item.price).toLocaleString()} جنيه</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="flex justify-end items-center pt-4 border-t border-slate-700 mt-4">
                             <span className="text-xl font-bold">الإجمالي:</span>
                             <span className="text-xl font-bold text-cyan-400 mr-4">{selectedInvoice.totalAmount.toLocaleString()} جنيه</span>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
};

const DataManagementPage: React.FC<Omit<AppState, 'securityConfig' | 'setSecurityConfig'>> = ({ products, expenses, invoices, setProducts, setExpenses, setInvoices, setToastMessage, autoBackupConfig, setAutoBackupConfig }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [email, setEmail] = useState(autoBackupConfig.email);
    const [autoBackup, setAutoBackup] = useState<{ data: any; timestamp: string } | null>(null);

    useEffect(() => {
        const backupDataString = localStorage.getItem('autoBackupData');
        if (backupDataString) {
            try {
                setAutoBackup(JSON.parse(backupDataString));
            } catch (e) {
                console.error("Failed to parse auto backup data", e);
            }
        }
    }, [autoBackupConfig.lastBackupTimestamp]);

    const handleExport = () => {
        const data = { products, expenses, invoices };
        const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
        const link = document.createElement("a");
        link.href = jsonString;
        const date = new Date().toISOString().split('T')[0];
        link.download = `backup-${date}.json`;
        link.click();
        setToastMessage("تم تصدير البيانات بنجاح.");
    };

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const text = e.target?.result;
                if (typeof text !== 'string') throw new Error("File content is not readable");
                const data = JSON.parse(text);

                if (data.products && Array.isArray(data.products) && data.expenses && Array.isArray(data.expenses)) {
                    setProducts(data.products);
                    setExpenses(data.expenses);
                    setInvoices(data.invoices && Array.isArray(data.invoices) ? data.invoices : []);
                    setToastMessage("تم استيراد البيانات بنجاح!");
                } else {
                    throw new Error("ملف البيانات غير صالح.");
                }
            } catch (error) {
                console.error("Failed to import data:", error);
                const errorMessage = error instanceof Error ? error.message : "حدث خطأ أثناء استيراد الملف.";
                setToastMessage(`فشل الاستيراد: ${errorMessage}`);
            }
        };
        reader.readAsText(file);
        event.target.value = '';
    };

    const handleToggleAutoBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAutoBackupConfig(prev => ({ ...prev, isEnabled: e.target.checked }));
        setToastMessage(e.target.checked ? "تم تفعيل النسخ الاحتياطي التلقائي." : "تم إيقاف النسخ الاحتياطي التلقائي.");
    };

    const handleSaveConfig = () => {
        setAutoBackupConfig(prev => ({ ...prev, email: email }));
        setToastMessage("تم حفظ إعدادات النسخ الاحتياطي.");
    };

    const handleRestoreAutoBackup = () => {
        if (!autoBackup) {
            setToastMessage("لا توجد نسخة احتياطية تلقائية لاستعادتها.");
            return;
        }
        if (window.confirm(`هل أنت متأكد من أنك تريد استعادة البيانات من النسخة الاحتياطية بتاريخ ${new Date(autoBackup.timestamp).toLocaleString('ar-EG')}؟ سيتم الكتابة فوق جميع البيانات الحالية.`)) {
            setProducts(autoBackup.data.products || []);
            setExpenses(autoBackup.data.expenses || []);
            setInvoices(autoBackup.data.invoices || []);
            setToastMessage("تم استعادة البيانات بنجاح من النسخة التلقائية.");
        }
    };
    
    const getNextBackupTime = () => {
        if (!autoBackupConfig.isEnabled || !autoBackupConfig.lastBackupTimestamp) return null;
        const lastBackupDate = new Date(autoBackupConfig.lastBackupTimestamp);
        const nextBackupDate = new Date(lastBackupDate.getTime() + 6 * 60 * 60 * 1000);
        return nextBackupDate.toLocaleString('ar-EG');
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-cyan-400">الملف والنسخ الاحتياطي</h1>
            <div className="bg-slate-800 rounded-lg shadow-lg p-6 space-y-6">
                <div>
                    <h2 className="text-xl font-semibold mb-2">تصدير البيانات (يدوي)</h2>
                    <p className="text-slate-400 mb-4">
                        احفظ نسخة احتياطية من جميع بياناتك الحالية في ملف. يمكنك استخدام هذا الملف لاستعادة بياناتك لاحقًا.
                    </p>
                    <button onClick={handleExport} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                        تصدير البيانات
                    </button>
                </div>
                <div className="border-t border-slate-700"></div>
                <div>
                    <h2 className="text-xl font-semibold mb-2">استيراد البيانات (يدوي)</h2>
                    <p className="text-slate-400 mb-4">
                        استرجع بياناتك من ملف نسخ احتياطي. سيتم استبدال جميع البيانات الحالية بالبيانات الموجودة في الملف.
                    </p>
                    <button onClick={handleImportClick} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                        استيراد البيانات
                    </button>
                    <input type="file" accept=".json" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                </div>
                
                <div className="border-t-2 border-cyan-700/50 pt-6"></div>

                <div>
                    <h2 className="text-xl font-semibold mb-2">النسخ الاحتياطي التلقائي</h2>
                    <p className="text-slate-400 mb-4 text-sm bg-slate-700/50 p-3 rounded-md">
                        ملاحظة: لأسباب أمنية، لا يمكن للتطبيق إرسال بريد إلكتروني مباشرة. بدلاً من ذلك، عند تفعيل هذه الميزة، سيقوم التطبيق بحفظ نسخة احتياطية إضافية في متصفحك كل 6 ساعات كنقطة استعادة آمنة.
                    </p>
                    <div className="space-y-4 mt-6">
                         <div className="flex items-center">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" checked={autoBackupConfig.isEnabled} onChange={handleToggleAutoBackup} className="sr-only peer" />
                                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-cyan-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600"></div>
                                <span className="mr-3 text-sm font-medium text-slate-300">تفعيل النسخ الاحتياطي التلقائي (كل 6 ساعات)</span>
                            </label>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 items-center">
                            <input 
                                type="email" 
                                placeholder="البريد الإلكتروني (للتذكير)" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="flex-grow w-full p-2 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none" 
                            />
                            <button onClick={handleSaveConfig} className="w-full sm:w-auto bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded-md transition-colors">حفظ الإعدادات</button>
                        </div>
                        <div className="bg-slate-900/50 p-4 rounded-lg text-sm space-y-2">
                             <p><strong>الحالة:</strong> {autoBackupConfig.isEnabled ? <span className="text-green-400">مفعل</span> : <span className="text-red-400">معطل</span>}</p>
                             <p><strong>آخر نسخة احتياطية:</strong> {autoBackupConfig.lastBackupTimestamp ? new Date(autoBackupConfig.lastBackupTimestamp).toLocaleString('ar-EG') : 'لم تتم بعد'}</p>
                             <p><strong>النسخة القادمة مجدولة في:</strong> {getNextBackupTime() || 'N/A'}</p>
                        </div>
                        <button onClick={handleRestoreAutoBackup} disabled={!autoBackup} className="w-full sm:w-auto bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed">
                            استعادة من آخر نسخة تلقائية
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InventoryCountPage: React.FC<Omit<AppState, 'autoBackupConfig' | 'setAutoBackupConfig' | 'securityConfig' | 'setSecurityConfig'>> = ({ products }) => {
    const totalValue = useMemo(() => {
        return products.reduce((sum, product) => sum + (product.price * product.quantity), 0);
    }, [products]);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-cyan-400">جرد المخازن</h1>
            <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden">
                <table className="w-full text-right">
                    <thead className="bg-slate-700">
                        <tr>
                            <th className="p-4">المنتج</th>
                            <th className="p-4">الكمية</th>
                            <th className="p-4">سعر الوحدة</th>
                            <th className="p-4">الإجمالي</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id} className="border-b border-slate-700 last:border-b-0 hover:bg-slate-700/50">
                                <td className="p-4 font-semibold">{product.name}</td>
                                <td className="p-4">{product.quantity.toLocaleString()}</td>
                                <td className="p-4">{product.price.toLocaleString()} جنيه</td>
                                <td className="p-4 text-cyan-400 font-semibold">{(product.quantity * product.price).toLocaleString()} جنيه</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-8">
                <div className="bg-slate-800 rounded-lg shadow-lg p-8 max-w-lg mx-auto text-center">
                    <h2 className="text-xl text-slate-400 mb-4">القيمة الإجمالية الكلية للمخزون</h2>
                    <p className="text-5xl font-bold text-green-400">{totalValue.toLocaleString()} جنيه</p>
                </div>
            </div>
        </div>
    );
};

const SecurityPage: React.FC<Pick<AppState, 'securityConfig' | 'setSecurityConfig' | 'setToastMessage'>> = ({ securityConfig, setSecurityConfig, setToastMessage }) => {
    const [mode, setMode] = useState<'setup' | 'change' | 'recover'>(securityConfig.passwordHash ? 'change' : 'setup');
    const [error, setError] = useState('');

    const handleSetup = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const password = formData.get('password') as string;
        const confirmPassword = formData.get('confirmPassword') as string;
        const question = formData.get('question') as string;
        const answer = formData.get('answer') as string;

        if (password !== confirmPassword) {
            setError('كلمتا المرور غير متطابقتين.');
            return;
        }
        if (password.length < 4) {
            setError('يجب أن تكون كلمة المرور 4 أحرف على الأقل.');
            return;
        }
        setError('');

        const passwordHash = await hashString(password);
        const securityAnswerHash = await hashString(answer.trim().toLowerCase());
        
        setSecurityConfig({ passwordHash, securityQuestion: question, securityAnswerHash });
        setToastMessage('تم تعيين كلمة المرور بنجاح. سيتم قفل التطبيق عند إعادة التحميل.');
        setMode('change');
    };

    const handleChangePassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const currentPassword = formData.get('currentPassword') as string;
        const newPassword = formData.get('newPassword') as string;
        const confirmNewPassword = formData.get('confirmNewPassword') as string;

        const currentPasswordHash = await hashString(currentPassword);
        if (currentPasswordHash !== securityConfig.passwordHash) {
            setError('كلمة المرور الحالية غير صحيحة.');
            return;
        }
        if (newPassword !== confirmNewPassword) {
            setError('كلمتا المرور الجديدتان غير متطابقتين.');
            return;
        }
        if (newPassword.length < 4) {
            setError('يجب أن تكون كلمة المرور الجديدة 4 أحرف على الأقل.');
            return;
        }
        setError('');
        
        const newPasswordHash = await hashString(newPassword);
        setSecurityConfig(prev => ({ ...prev, passwordHash: newPasswordHash }));
        setToastMessage('تم تغيير كلمة المرور بنجاح.');
        e.currentTarget.reset();
    };
    
    const handleRecover = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const answer = formData.get('answer') as string;
        const newPassword = formData.get('newPassword') as string;
        const confirmNewPassword = formData.get('confirmNewPassword') as string;

        const answerHash = await hashString(answer.trim().toLowerCase());
        if (answerHash !== securityConfig.securityAnswerHash) {
            setError('إجابة سؤال الأمان غير صحيحة.');
            return;
        }
        if (newPassword !== confirmNewPassword) {
            setError('كلمتا المرور الجديدتان غير متطابقتين.');
            return;
        }
        if (newPassword.length < 4) {
            setError('يجب أن تكون كلمة المرور الجديدة 4 أحرف على الأقل.');
            return;
        }
        setError('');

        const newPasswordHash = await hashString(newPassword);
        setSecurityConfig(prev => ({ ...prev, passwordHash: newPasswordHash }));
        setToastMessage('تم تعيين كلمة مرور جديدة بنجاح.');
        setMode('change');
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-cyan-400">إعدادات الأمان</h1>
            <div className="bg-slate-800 rounded-lg shadow-lg p-6 max-w-lg mx-auto">
                {mode === 'setup' && (
                    <form onSubmit={handleSetup} className="space-y-4">
                        <h2 className="text-xl font-semibold mb-2">إعداد كلمة المرور لأول مرة</h2>
                        <p className="text-slate-400 text-sm mb-4">
                            بما أن التطبيق يعمل بدون خادم، فإن سؤال الأمان هو طريقتك الوحيدة لاستعادة الوصول إذا نسيت كلمة المرور.
                        </p>
                        <input name="password" type="password" placeholder="كلمة المرور الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                        <input name="confirmPassword" type="password" placeholder="تأكيد كلمة المرور الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                        <div className="border-t border-slate-700 pt-4">
                            <input name="question" type="text" placeholder="سؤال الأمان (مثال: ما هو اسم حيوانك الأليف الأول؟)" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                        </div>
                        <input name="answer" type="text" placeholder="جواب سؤال الأمان (حساس لحالة الأحرف)" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                        {error && <p className="text-red-400">{error}</p>}
                        <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md">حفظ الإعدادات</button>
                    </form>
                )}
                {mode === 'change' && (
                    <form onSubmit={handleChangePassword} className="space-y-4">
                        <h2 className="text-xl font-semibold mb-2">تغيير كلمة المرور</h2>
                        <input name="currentPassword" type="password" placeholder="كلمة المرور الحالية" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                        <input name="newPassword" type="password" placeholder="كلمة المرور الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                        <input name="confirmNewPassword" type="password" placeholder="تأكيد كلمة المرور الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                        {error && <p className="text-red-400">{error}</p>}
                        <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md">تغيير كلمة المرور</button>
                        <button type="button" onClick={() => setMode('recover')} className="w-full text-center text-sm text-cyan-400 hover:underline mt-2">هل نسيت كلمة المرور؟</button>
                    </form>
                )}
                {mode === 'recover' && (
                    <form onSubmit={handleRecover} className="space-y-4">
                        <h2 className="text-xl font-semibold mb-2">استعادة كلمة المرور</h2>
                        <div className="bg-slate-700/50 p-3 rounded-md">
                            <p className="text-slate-400 text-sm">سؤال الأمان الخاص بك:</p>
                            <p className="font-semibold">{securityConfig.securityQuestion}</p>
                        </div>
                        <input name="answer" type="text" placeholder="جواب سؤال الأمان" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                        <div className="border-t border-slate-700 pt-4">
                            <input name="newPassword" type="password" placeholder="كلمة المرور الجديدة" required className="w-full p-2 bg-slate-700 border border-slate-600 rounded-md" />
                            <input name="confirmNewPassword" type="password" placeholder="تأكيد كلمة المرور الجديدة" required className="w-full p-2 mt-4 bg-slate-700 border border-slate-600 rounded-md" />
                        </div>
                        {error && <p className="text-red-400">{error}</p>}
                        <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md">تعيين كلمة مرور جديدة</button>
                        <button type="button" onClick={() => setMode('change')} className="w-full text-center text-sm text-slate-400 hover:underline mt-2">العودة</button>
                    </form>
                )}
            </div>
        </div>
    );
};

const NavLink: React.FC<{ to: string; icon: React.ReactNode; label: string }> = ({ to, icon, label }) => {
    const location = useLocation();
    const isActive = location.pathname === to;
    return (
        <Link 
            to={to} 
            className={`flex items-center space-x-3 space-x-reverse p-3 rounded-md transition-colors text-lg ${isActive ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-300 hover:bg-slate-700 hover:text-white'}`}
        >
            {icon}
            <span>{label}</span>
        </Link>
    );
};

const Toast: React.FC<{ message: string; onDismiss: () => void }> = ({ message, onDismiss }) => {
    useEffect(() => {
        const timer = setTimeout(onDismiss, 3000);
        return () => clearTimeout(timer);
    }, [onDismiss]);

    return (
        <div className="fixed bottom-5 left-5 bg-slate-700 text-white py-3 px-5 rounded-lg shadow-lg z-50 animate-fade-in-out">
            {message}
             <style>{`
                @keyframes fade-in-out {
                    0% { opacity: 0; transform: translateY(20px); }
                    10% { opacity: 1; transform: translateY(0); }
                    90% { opacity: 1; transform: translateY(0); }
                    100% { opacity: 0; transform: translateY(20px); }
                }
                .animate-fade-in-out {
                    animation: fade-in-out 3s ease-in-out forwards;
                }
            `}</style>
        </div>
    );
};

const LockScreen: React.FC<{ passwordHash: string, onUnlock: () => void }> = ({ passwordHash, onUnlock }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const enteredPasswordHash = await hashString(password);
        if (enteredPasswordHash === passwordHash) {
            onUnlock();
        } else {
            setError('كلمة المرور غير صحيحة.');
            setPassword('');
        }
    };

    return (
        <div className="fixed inset-0 bg-slate-900 bg-opacity-95 flex flex-col justify-center items-center z-[100]">
            <div className="bg-slate-800 p-8 rounded-lg shadow-2xl w-full max-w-sm text-center">
                 <LockClosedIcon className="h-12 w-12 mx-auto text-cyan-400 mb-4" />
                <h1 className="text-2xl font-bold mb-2">التطبيق مقفل</h1>
                <p className="text-slate-400 mb-6">الرجاء إدخال كلمة المرور للمتابعة.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        ref={inputRef}
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="كلمة المرور"
                        className="w-full p-3 bg-slate-700 border border-slate-600 rounded-md focus:ring-2 focus:ring-cyan-500 focus:outline-none text-center"
                    />
                    {error && <p className="text-red-400">{error}</p>}
                    <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-md transition-colors">
                        فتح
                    </button>
                </form>
            </div>
        </div>
    );
};


// --- MAIN APP ---
export default function App() {
    const [products, setProducts] = useState<Product[]>(() => loadFromLocalStorage('products', initialProducts));
    const [expenses, setExpenses] = useState<Expense[]>(() => loadFromLocalStorage('expenses', initialExpenses));
    const [invoices, setInvoices] = useState<Invoice[]>(() => loadFromLocalStorage('invoices', initialInvoices));
    const [toast, setToast] = useState<string | null>(null);
    const [saveStatus, setSaveStatus] = useState<'saving' | 'saved'>('saved');
    
    const [autoBackupConfig, setAutoBackupConfig] = useState<AutoBackupConfig>(() => loadFromLocalStorage('autoBackupConfig', {
        isEnabled: false,
        email: '',
        lastBackupTimestamp: null,
    }));
    
    const [securityConfig, setSecurityConfig] = useState<SecurityConfig>(() => loadFromLocalStorage('securityConfig', {
        passwordHash: null,
        securityQuestion: null,
        securityAnswerHash: null,
    }));
    
    const [isLocked, setIsLocked] = useState(!!securityConfig.passwordHash);

    const isMounted = useRef(false);

    const setToastMessage = useCallback((message: string) => {
        setToast(message);
    }, []);

    // Effect for saving main data to localStorage
    useEffect(() => {
        if (!isMounted.current) {
            isMounted.current = true;
            return; 
        }
    
        setSaveStatus('saving');
        const handler = setTimeout(() => {
            try {
                window.localStorage.setItem('products', JSON.stringify(products));
                window.localStorage.setItem('expenses', JSON.stringify(expenses));
                window.localStorage.setItem('invoices', JSON.stringify(invoices));
                setSaveStatus('saved');
            } catch (error) {
                console.error("Failed to save data to localStorage", error);
            }
        }, 1200);
    
        return () => clearTimeout(handler);
    }, [products, expenses, invoices]);

    // Effect for saving auto backup config
    useEffect(() => {
        window.localStorage.setItem('autoBackupConfig', JSON.stringify(autoBackupConfig));
    }, [autoBackupConfig]);
    
    // Effect for saving security config
    useEffect(() => {
        window.localStorage.setItem('securityConfig', JSON.stringify(securityConfig));
    }, [securityConfig]);

    // Effect for running the automatic backup timer
    useEffect(() => {
        if (!autoBackupConfig.isEnabled) {
            return;
        }

        const performBackup = () => {
            console.log("Performing automatic backup...");
            const productsData = JSON.parse(localStorage.getItem('products') || '[]');
            const expensesData = JSON.parse(localStorage.getItem('expenses') || '[]');
            const invoicesData = JSON.parse(localStorage.getItem('invoices') || '[]');
            
            const backupPayload = {
                data: { products: productsData, expenses: expensesData, invoices: invoicesData },
                timestamp: new Date().toISOString(),
            };

            localStorage.setItem('autoBackupData', JSON.stringify(backupPayload));
            
            setAutoBackupConfig(currentConfig => ({
                ...currentConfig,
                lastBackupTimestamp: backupPayload.timestamp
            }));
            setToastMessage('تم إنشاء نسخة احتياطية تلقائية بنجاح.');
        };
        
        const backupInterval = 6 * 60 * 60 * 1000; // 6 hours
        
        const lastBackupTime = autoBackupConfig.lastBackupTimestamp ? new Date(autoBackupConfig.lastBackupTimestamp).getTime() : 0;
        if (Date.now() - lastBackupTime > backupInterval) {
            performBackup();
        }

        const timerId = setInterval(performBackup, backupInterval);
        
        return () => clearInterval(timerId);
    }, [autoBackupConfig.isEnabled, setToastMessage]);

    
    const SaveStatusIndicator = () => {
        switch (saveStatus) {
            case 'saving':
                return (
                    <div className="w-full flex items-center justify-center space-x-3 space-x-reverse p-3 rounded-md text-lg bg-yellow-500/20 text-yellow-300 transition-all duration-300">
                        <LoadingSpinnerIcon />
                        <span>جاري الحفظ...</span>
                    </div>
                );
            case 'saved':
            default:
                 return (
                    <div className="w-full flex items-center justify-center space-x-3 space-x-reverse p-3 rounded-md text-lg bg-slate-700/50 text-slate-400 transition-all duration-300">
                        <CheckCircleIcon />
                        <span>البيانات محفوظة تلقائياً</span>
                    </div>
                );
        }
    };

    const appState: AppState = {
        products, setProducts, 
        expenses, setExpenses,
        invoices, setInvoices, 
        setToastMessage,
        autoBackupConfig, setAutoBackupConfig,
        securityConfig, setSecurityConfig
    };
    
    if (isLocked && securityConfig.passwordHash) {
        return <LockScreen passwordHash={securityConfig.passwordHash} onUnlock={() => setIsLocked(false)} />;
    }
    
    return (
        <HashRouter>
            <div className="flex h-screen bg-slate-900 text-slate-100">
                <aside className="w-64 bg-slate-800 p-6 flex flex-col shadow-2xl flex-shrink-0">
                    <h1 className="text-2xl font-bold text-white mb-10">نظام المبيعات</h1>
                    <nav className="space-y-4 flex-grow">
                        <NavLink to="/" icon={<SaleIcon />} label="المبيعات" />
                        <NavLink to="/inventory" icon={<InventoryIcon />} label="المخازن" />
                        <NavLink to="/inventory-count" icon={<ClipboardListIcon />} label="جرد المخازن" />
                        <NavLink to="/invoices" icon={<InvoiceIcon />} label="الفواتير" />
                        <NavLink to="/expenses" icon={<ExpenseIcon />} label="المصروفات" />
                        <NavLink to="/data" icon={<DataIcon />} label="الملف والنسخ" />
                        <NavLink to="/security" icon={<LockClosedIcon />} label="الأمان" />
                    </nav>
                    <SaveStatusIndicator />
                </aside>
                <main className="flex-1 p-8 overflow-y-auto">
                    <Routes>
                        <Route path="/" element={<SalesPage {...appState} />} />
                        <Route path="/inventory" element={<InventoryPage {...appState} />} />
                        <Route path="/inventory-count" element={<InventoryCountPage {...appState} />} />
                        <Route path="/invoices" element={<InvoicesPage {...appState} />} />
                        <Route path="/expenses" element={<ExpensesPage {...appState} />} />
                        <Route path="/data" element={<DataManagementPage {...appState} />} />
                        <Route path="/security" element={<SecurityPage {...appState} />} />
                    </Routes>
                </main>
            </div>
            {toast && <Toast message={toast} onDismiss={() => setToast(null)} />}
        </HashRouter>
    );
}
