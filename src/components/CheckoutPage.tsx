import React, { useState } from 'react';
import { useCart } from './CartContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { CreditCard, Lock, CheckCircle2, ShoppingBag } from 'lucide-react';

interface CheckoutPageProps {
  onNavigate: (page: string) => void;
}

export function CheckoutPage({ onNavigate }: CheckoutPageProps) {
  const { cart, totalPrice, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value} = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    const requiredFields = Object.entries(formData);
    const emptyFields = requiredFields.filter(([_, value]) => !value);
    
    if (emptyFields.length > 0) {
      toast.error('Please fill in all fields');
      return;
    }

    // Simulate order processing
    setTimeout(() => {
      setOrderPlaced(true);
      clearCart();
      toast.success('Order placed successfully!');
    }, 1500);
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-slate-950">
        <section className="py-32 px-4">
          <div className="container mx-auto max-w-2xl text-center">
            <ShoppingBag className="h-24 w-24 mx-auto mb-6 text-amber-400 opacity-50" />
            <h1 className="mb-4 text-amber-400 text-5xl">Your Cart is Empty</h1>
            <p className="text-slate-200 mb-8 text-lg">Add some monsters or accessories to get started!</p>
            <Button
              onClick={() => onNavigate('home')}
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/20 px-8 py-6 text-lg"
            >
              Continue Shopping
            </Button>
          </div>
        </section>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-slate-950">
        <section className="py-32 px-4">
          <div className="container mx-auto max-w-2xl text-center">
            <CheckCircle2 className="h-28 w-28 text-green-400 mx-auto mb-6 animate-pulse" />
            <h1 className="mb-6 text-amber-400 text-5xl">Order Confirmed!</h1>
            <p className="text-slate-200 mb-6 text-lg">
              Thank you for your purchase! Your monsters will arrive within 24 hours, and your potions and gadgets will be shipped immediately.
            </p>
            <p className="text-slate-300 mb-8">
              A confirmation email has been sent to <span className="text-amber-400">{formData.email}</span>
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button
                onClick={() => onNavigate('home')}
                className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/20 px-8 py-6 text-lg"
              >
                Return Home
              </Button>
              <Button
                onClick={() => {
                  setOrderPlaced(false);
                  onNavigate('monsters');
                }}
                variant="outline"
                className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400/10 px-8 py-6 text-lg"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const tax = totalPrice * 0.1;
  const total = totalPrice + tax;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-b from-amber-950/20 to-transparent">
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-8">
            <Lock className="h-16 w-16 mx-auto mb-4 text-amber-400" />
            <h1 className="mb-4 text-amber-400 text-5xl md:text-6xl">Secure Checkout</h1>
            <p className="text-slate-200 text-lg">Complete your order safely and securely</p>
          </div>
        </div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 pb-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <Card className="bg-slate-900/50 border-2 border-amber-500/30">
                <CardHeader>
                  <CardTitle className="text-amber-400 text-2xl">Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="fullName" className="text-slate-200">Full Name</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="bg-slate-800 border-2 border-amber-500/30 text-slate-200 focus:border-amber-400"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-slate-200">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="bg-slate-800 border-2 border-amber-500/30 text-slate-200 focus:border-amber-400"
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Address */}
              <Card className="bg-slate-900/50 border-2 border-amber-500/30">
                <CardHeader>
                  <CardTitle className="text-amber-400 text-2xl">Shipping Address</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="address" className="text-slate-200">Street Address</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="bg-slate-800 border-2 border-amber-500/30 text-slate-200 focus:border-amber-400"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city" className="text-slate-200">City</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="bg-slate-800 border-2 border-amber-500/30 text-slate-200 focus:border-amber-400"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="zipCode" className="text-slate-200">ZIP Code</Label>
                      <Input
                        id="zipCode"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        className="bg-slate-800 border-2 border-amber-500/30 text-slate-200 focus:border-amber-400"
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Information */}
              <Card className="bg-slate-900/50 border-2 border-amber-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-400 text-2xl">
                    <Lock className="h-6 w-6" />
                    Secure Payment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber" className="text-slate-200">Card Number</Label>
                    <div className="relative">
                      <Input
                        id="cardNumber"
                        name="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        className="bg-slate-800 border-2 border-amber-500/30 text-slate-200 pl-10 focus:border-amber-400"
                        required
                      />
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-400" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiryDate" className="text-slate-200">Expiry Date</Label>
                      <Input
                        id="expiryDate"
                        name="expiryDate"
                        placeholder="MM/YY"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        className="bg-slate-800 border-2 border-amber-500/30 text-slate-200 focus:border-amber-400"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvv" className="text-slate-200">CVV</Label>
                      <Input
                        id="cvv"
                        name="cvv"
                        placeholder="123"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        className="bg-slate-800 border-2 border-amber-500/30 text-slate-200 focus:border-amber-400"
                        required
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/30 py-6 text-lg"
              >
                Complete Order
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-900/50 border-2 border-amber-500/30 sticky top-4">
              <CardHeader>
                <CardTitle className="text-amber-400 text-2xl">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3 p-2 bg-slate-800/50 rounded border border-amber-500/20">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="text-slate-100">{item.name}</p>
                        <p className="text-slate-400 text-sm">Qty: {item.quantity}</p>
                        <p className="text-amber-400">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Separator className="bg-amber-500/30" />
                
                <div className="space-y-2">
                  <div className="flex justify-between text-slate-200">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-200">
                    <span>Tax (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <Separator className="bg-amber-500/30" />
                  <div className="flex justify-between text-amber-400 text-xl">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-purple-900/20 border-2 border-purple-400/30 rounded p-3 mt-4">
                  <p className="text-purple-300 flex items-center gap-2 text-sm">
                    <Lock className="h-4 w-4" />
                    Secure SSL Encrypted Payment
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
