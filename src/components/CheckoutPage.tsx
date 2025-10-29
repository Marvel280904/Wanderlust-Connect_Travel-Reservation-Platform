import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Wallet, Building2, Check, ChevronLeft } from 'lucide-react';
import { useBooking } from '../contexts/BookingContext';
import { toast } from 'sonner';

interface CheckoutPageProps {
  onNavigate: (page: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate }) => {
  const { bookings, getTotalPrice, clearBookings } = useBooking();
  const [step, setStep] = useState<'form' | 'payment' | 'success'>('form');
  const [paymentMethod, setPaymentMethod] = useState<'credit-card' | 'e-wallet' | 'bank-transfer'>('credit-card');
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: ''
  });

  const handleApplyPromo = () => {
    const validCodes: Record<string, number> = {
      'BALI50': 0.5,
      'LEBARAN30': 0.3,
      'KERETA100': 100000
    };

    if (validCodes[promoCode]) {
      const discountValue = typeof validCodes[promoCode] === 'number' && validCodes[promoCode] < 1
        ? getTotalPrice() * validCodes[promoCode]
        : validCodes[promoCode];
      setDiscount(discountValue);
      toast.success('Kode promo berhasil diterapkan!');
    } else {
      toast.error('Kode promo tidak valid');
    }
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      toast.error('Mohon lengkapi semua data yang diperlukan');
      return;
    }
    setStep('payment');
  };

  const handleConfirmPayment = () => {
    setStep('success');
    toast.success('Pembayaran berhasil!');
    setTimeout(() => {
      clearBookings();
      onNavigate('home');
    }, 3000);
  };

  if (bookings.length === 0 && step !== 'success') {
    onNavigate('cart');
    return null;
  }

  const finalTotal = getTotalPrice() - discount;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-pink-500 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => step === 'form' ? onNavigate('cart') : setStep('form')}
            className="flex items-center text-white/90 hover:text-white transition-colors mb-4"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            Kembali
          </button>
          <h1 className="mb-2">Checkout</h1>
          <p className="text-white/90">Lengkapi data dan pilih metode pembayaran</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {/* Step 1: Form */}
          {step === 'form' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h2 className="text-gray-800 mb-6">Data Pemesan</h2>
                <form onSubmit={handleSubmitForm} className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Nama Lengkap *</label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Nomor Telepon *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="+62 812 3456 7890"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Alamat</label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={3}
                      placeholder="Alamat lengkap (opsional)"
                    />
                  </div>
                  
                  <div className="border-t border-gray-200 pt-6 mt-6">
                    <h3 className="text-gray-800 mb-4">Kode Promo</h3>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Masukkan kode promo"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-shadow"
                      >
                        Terapkan
                      </button>
                    </div>
                    {discount > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 text-sm text-green-600"
                      >
                        ✓ Diskon Rp {discount.toLocaleString('id-ID')} berhasil diterapkan
                      </motion.div>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-500 to-pink-500 text-white py-4 rounded-lg hover:shadow-xl transition-shadow mt-6"
                  >
                    Lanjut ke Pembayaran
                  </motion.button>
                </form>
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-gray-800 mb-4">Ringkasan Pesanan</h2>
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>Rp {getTotalPrice().toLocaleString('id-ID')}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Diskon</span>
                      <span>- Rp {discount.toLocaleString('id-ID')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Biaya Layanan</span>
                    <span>Rp 0</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-800">Total Pembayaran</span>
                      <span className="text-blue-600">
                        Rp {finalTotal.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Payment */}
          {step === 'payment' && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
                <h2 className="text-gray-800 mb-6">Pilih Metode Pembayaran</h2>
                
                <div className="space-y-3 mb-6">
                  {[
                    { id: 'credit-card', icon: CreditCard, label: 'Kartu Kredit/Debit', desc: 'Visa, Mastercard, JCB' },
                    { id: 'e-wallet', icon: Wallet, label: 'E-Wallet', desc: 'GoPay, OVO, Dana, ShopeePay' },
                    { id: 'bank-transfer', icon: Building2, label: 'Transfer Bank', desc: 'BCA, Mandiri, BNI, BRI' }
                  ].map(({ id, icon: Icon, label, desc }) => (
                    <label
                      key={id}
                      className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        paymentMethod === id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={id}
                        checked={paymentMethod === id as any}
                        onChange={(e) => setPaymentMethod(e.target.value as any)}
                        className="mr-4"
                      />
                      <Icon className="w-6 h-6 text-blue-500 mr-3" />
                      <div className="flex-1">
                        <div className="text-gray-800">{label}</div>
                        <div className="text-sm text-gray-500">{desc}</div>
                      </div>
                    </label>
                  ))}
                </div>

                {/* Mock Payment Details */}
                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="text-gray-800 mb-4">Detail Pembayaran</h3>
                  {paymentMethod === 'credit-card' && (
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Nomor Kartu"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white"
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="border border-gray-300 rounded-lg px-4 py-3 bg-white"
                        />
                        <input
                          type="text"
                          placeholder="CVV"
                          className="border border-gray-300 rounded-lg px-4 py-3 bg-white"
                        />
                      </div>
                    </div>
                  )}
                  {paymentMethod === 'e-wallet' && (
                    <div className="text-center py-4">
                      <p className="text-gray-600 mb-2">Pilih aplikasi E-Wallet Anda</p>
                      <div className="grid grid-cols-4 gap-3">
                        {['GoPay', 'OVO', 'Dana', 'ShopeePay'].map((wallet) => (
                          <button
                            key={wallet}
                            className="p-3 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
                          >
                            {wallet}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {paymentMethod === 'bank-transfer' && (
                    <div className="text-center py-4">
                      <p className="text-gray-600 mb-2">Pilih bank tujuan transfer</p>
                      <div className="grid grid-cols-4 gap-3">
                        {['BCA', 'Mandiri', 'BNI', 'BRI'].map((bank) => (
                          <button
                            key={bank}
                            className="p-3 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
                          >
                            {bank}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleConfirmPayment}
                  className="w-full bg-gradient-to-r from-blue-500 to-pink-500 text-white py-4 rounded-lg hover:shadow-xl transition-shadow"
                >
                  Konfirmasi Pembayaran
                </motion.button>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-gray-800 mb-3">Ringkasan</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-600 text-sm">
                    <span>Nama</span>
                    <span>{formData.fullName}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 text-sm">
                    <span>Email</span>
                    <span>{formData.email}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-800">Total</span>
                      <span className="text-blue-600">
                        Rp {finalTotal.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Success */}
          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-xl shadow-lg p-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Check className="w-12 h-12 text-white" />
              </motion.div>
              <h2 className="text-gray-800 mb-4">Pembayaran Berhasil!</h2>
              <p className="text-gray-600 mb-8">
                Terima kasih telah memesan melalui Wanderlust Connect.<br />
                Detail pemesanan telah dikirim ke email Anda.
              </p>
              <div className="bg-blue-50 rounded-lg p-6 mb-6">
                <div className="text-sm text-gray-600 mb-2">Total Pembayaran</div>
                <div className="text-blue-600 mb-4">
                  Rp {finalTotal.toLocaleString('id-ID')}
                </div>
                <div className="text-xs text-gray-500">ID Transaksi: WC-{Date.now()}</div>
              </div>
              <p className="text-gray-500 text-sm">
                Anda akan diarahkan ke halaman utama dalam beberapa detik...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
