import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { CreditCard, Smartphone, Banknote } from 'lucide-react';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';
import axios from 'axios';

interface CheckoutForm {
  name: string;
  phone: string;
  address: string;
  city: string;
  paymentMethod: 'cod' | 'vodafone' | 'instapay';
}

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart } = useStore();

  const [isProcessing, setIsProcessing] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } =
    useForm<CheckoutForm>({
      defaultValues: { paymentMethod: 'cod' },
    });

  const total = getCartTotal();
  const shippingCost = total >= 500 ? 0 : 50;
  const finalTotal = total + shippingCost;
  const paymentMethod = watch('paymentMethod');

  const onSubmit = async (data: CheckoutForm) => {
    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setIsProcessing(true);

    try {
      const orderData = {
        name: data.name,
        phone: data.phone,
        address: data.address,
        city: data.city,
        paymentMethod: data.paymentMethod,
        items: cart,
        total: finalTotal,
      };

      const res = await axios.post(
        'http://localhost:5000/api/orders',
        orderData
      );

      clearCart();
      toast.success('Order placed successfully!');

      // ⭐ أهم تعديل — إرسال رقم الطلب للصفحة الجديدة
      navigate('/order-confirmation', {
        state: { orderId: res.data._id }
      });

    } catch (error) {
      toast.error('Failed to place order');
    }

    setIsProcessing(false);
  };

  if (cart.length === 0) {
    return (
      <div className="pt-16 min-h-screen flex justify-center items-center">
        <div className="text-center">
          <h1 className="text-3xl text-reaper-gold mb-2">Your cart is empty</h1>
          <button onClick={() => navigate('/shop')} className="btn-primary mt-3">
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const paymentOptions = [
    { id: 'cod', name: 'Cash on Delivery', icon: Banknote, description: 'Pay when the order arrives' },
    { id: 'vodafone', name: 'Vodafone Cash', icon: Smartphone, description: 'Pay with Vodafone wallet' },
    { id: 'instapay', name: 'InstaPay', icon: CreditCard, description: 'Pay using InstaPay transfer' },
  ];

  return (
    <div className="pt-16 lg:pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.h1
          className="text-4xl text-reaper-gold mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Checkout
        </motion.h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* LEFT */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">

              {/* CUSTOMER INFO */}
              <div className="card p-6">
                <h2 className="text-xl text-reaper-gold mb-4">Customer Information</h2>

                <div className="space-y-4">

                  {/* NAME */}
                  <div>
                    <label className="block mb-1 text-reaper-bone">Full Name *</label>
                    <input
                      {...register('name', { required: 'Name is required' })}
                      className="input bg-reaper-black"
                      placeholder="Enter full name"
                    />
                    {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                  </div>

                  {/* PHONE */}
                  <div>
                    <label className="block mb-1 text-reaper-bone">Phone *</label>
                    <input
                      {...register('phone', {
                        required: 'Phone number required',
                        pattern: { value: /^[0-9+\-\s]+$/, message: 'Invalid phone number' },
                      })}
                      className="input bg-reaper-black"
                      placeholder="Enter phone"
                    />
                    {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
                  </div>

                  {/* ADDRESS */}
                  <div>
                    <label className="block mb-1 text-reaper-bone">Address *</label>
                    <textarea
                      {...register('address', { required: 'Address required' })}
                      className="input h-24 bg-reaper-black"
                      placeholder="Street, building, etc"
                    />
                    {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
                  </div>

                  {/* CITY */}
                  <div>
                    <label className="block mb-1 text-reaper-bone">City *</label>
                    <select {...register('city', { required: 'City is required' })} className="input bg-reaper-black">
                      <option value="">Select city</option>
                      <option value="Cairo">Cairo</option>
                      <option value="Giza">Giza</option>
                      <option value="Alexandria">Alexandria</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
                  </div>
                </div>
              </div>

              {/* PAYMENT METHOD */}
              <div className="card p-6">
                <h2 className="text-xl text-reaper-gold mb-4">Payment Method</h2>

                <div className="space-y-3">
                  {paymentOptions.map((p) => (
                    <label
                      key={p.id}
                      className={`flex gap-4 p-4 border rounded cursor-pointer ${
                        paymentMethod === p.id
                          ? 'border-reaper-gold bg-reaper-gold/10'
                          : 'border-reaper-bone/20 hover:border-reaper-gold/50'
                      }`}
                    >
                      <input type="radio" {...register('paymentMethod')} value={p.id} className="hidden" />
                      <p.icon className={paymentMethod === p.id ? 'text-reaper-gold' : 'text-gray-400'} />
                      <div>
                        <p className="text-reaper-bone font-medium">{p.name}</p>
                        <p className="text-xs text-reaper-bone/60">{p.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* RIGHT SUMMARY */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="card p-6 sticky top-20 h-fit">
              <h2 className="text-xl text-reaper-gold mb-4">Order Summary</h2>

              <div className="space-y-3 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img src={item.image} className="w-14 h-14 object-cover" />
                    <div>
                      <p className="text-reaper-bone">{item.name}</p>
                      <p className="text-sm text-reaper-bone/60">
                        {item.size} - {item.color} - Qty {item.quantity}
                      </p>
                    </div>
                    <span className="ml-auto text-reaper-gold">EGP {item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-reaper-bone/20 pt-3 space-y-2 mb-6">
                <div className="flex justify-between text-reaper-bone/80">
                  <span>Subtotal</span>
                  <span>EGP {total}</span>
                </div>

                <div className="flex justify-between text-reaper-bone/80">
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? 'Free' : `EGP ${shippingCost}`}</span>
                </div>

                <div className="flex justify-between text-lg text-reaper-gold font-bold">
                  <span>Total</span>
                  <span>EGP {finalTotal}</span>
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isProcessing}
                className="btn-primary w-full flex gap-2 justify-center"
                whileHover={{ scale: isProcessing ? 1 : 1.02 }}
              >
                {isProcessing ? 'Processing...' : 'Place Order'}
              </motion.button>
            </motion.div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
