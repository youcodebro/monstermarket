import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useCart } from './CartContext';
import { toast } from 'sonner@2.0.3';
import { Sparkles } from 'lucide-react';

export function AccessoriesPage() {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('all');

  const accessories = [
    {
      id: 'acc-1',
      name: 'Eternal Youth Elixir',
      category: 'potion',
      price: 149,
      image: 'https://images.unsplash.com/photo-1748467390346-e94ad7852366?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXRjaCUyMHBvdGlvbiUyMGJvdHRsZXN8ZW58MXx8fHwxNzYxNzgwODM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Reverses aging by 10 years. Effects last for one lunar cycle.',
      inStock: true,
    },
    {
      id: 'acc-2',
      name: 'Invisibility Brew',
      category: 'potion',
      price: 199,
      image: 'https://images.unsplash.com/photo-1748467390346-e94ad7852366?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXRjaCUyMHBvdGlvbiUyMGJvdHRsZXN8ZW58MXx8fHwxNzYxNzgwODM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Complete invisibility for up to 3 hours. Perfect for sneaking around.',
      inStock: true,
    },
    {
      id: 'acc-3',
      name: 'Nightmare Essence',
      category: 'potion',
      price: 89,
      image: 'https://images.unsplash.com/photo-1748467390346-e94ad7852366?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXRjaCUyMHBvdGlvbiUyMGJvdHRsZXN8ZW58MXx8fHwxNzYxNzgwODM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Induces vivid nightmares in those who smell it. Use responsibly.',
      inStock: true,
    },
    {
      id: 'acc-4',
      name: 'Spirit Communication Crystal',
      category: 'gadget',
      price: 249,
      image: 'https://images.unsplash.com/photo-1725804672796-c2598c5fd7c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVlcHklMjBmb3Jlc3QlMjBuaWdodHxlbnwxfHx8fDE3NjE3MzE3ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Allows direct communication with spirits and ghosts. Batteries included.',
      inStock: true,
    },
    {
      id: 'acc-5',
      name: 'Cursed Amulet Detector',
      category: 'gadget',
      price: 179,
      image: 'https://images.unsplash.com/photo-1666324573758-8d20df1be617?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9va3klMjBtYW5zaW9uJTIwaGFsbG93ZWVufGVufDF8fHx8MTc2MTc4MDgzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Beeps when cursed objects are nearby. Essential for treasure hunters.',
      inStock: true,
    },
    {
      id: 'acc-6',
      name: 'Ectoplasm Collector',
      category: 'gadget',
      price: 299,
      image: 'https://images.unsplash.com/photo-1667144841840-e3b90ba27233?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25zdGVyJTIwY3JlYXR1cmUlMjBkYXJrfGVufDF8fHx8MTc2MTc4MDgzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Safely collects and stores ectoplasm. High capacity tank included.',
      inStock: false,
    },
    {
      id: 'acc-7',
      name: 'Moonlight Potion',
      category: 'potion',
      price: 129,
      image: 'https://images.unsplash.com/photo-1748467390346-e94ad7852366?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXRjaCUyMHBvdGlvbiUyMGJvdHRsZXN8ZW58MXx8fHwxNzYxNzgwODM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Grants night vision and enhanced reflexes during nighttime.',
      inStock: true,
    },
    {
      id: 'acc-8',
      name: 'Hex Reversal Kit',
      category: 'gadget',
      price: 349,
      image: 'https://images.unsplash.com/photo-1725804672796-c2598c5fd7c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVlcHklMjBmb3Jlc3QlMjBuaWdodHxlbnwxfHx8fDE3NjE3MzE3ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Complete kit for reversing curses and hexes. Professional grade.',
      inStock: true,
    },
  ];

  const handleAddToCart = (accessory: typeof accessories[0]) => {
    if (!accessory.inStock) {
      toast.error('This item is currently out of stock');
      return;
    }
    addToCart({
      id: accessory.id,
      name: accessory.name,
      price: accessory.price,
      image: accessory.image,
      type: 'accessory',
    });
    toast.success(`${accessory.name} added to cart!`);
  };

  const filteredAccessories = activeTab === 'all' 
    ? accessories 
    : accessories.filter(acc => acc.category === activeTab);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-24 px-4 overflow-hidden bg-gradient-to-b from-purple-950/20 to-transparent">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1748467390346-e94ad7852366?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXRjaCUyMHBvdGlvbiUyMGJvdHRsZXN8ZW58MXx8fHwxNzYxNzgwODM5fDA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <Sparkles className="h-16 w-16 mx-auto mb-4 text-purple-400 animate-pulse" />
            <h1 className="mb-6 text-amber-400 text-5xl md:text-6xl">Potions & Gadgets</h1>
            <p className="text-slate-200 max-w-2xl mx-auto text-lg">
              Mystical potions and supernatural gadgets to enhance your haunting experience.
              All items are handcrafted by certified witches and warlocks.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 bg-slate-900/50 border-2 border-amber-500/30">
            <TabsTrigger value="all" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-orange-600 data-[state=active]:shadow-lg">
              All Items
            </TabsTrigger>
            <TabsTrigger value="potion" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-orange-600 data-[state=active]:shadow-lg">
              Potions
            </TabsTrigger>
            <TabsTrigger value="gadget" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-orange-600 data-[state=active]:shadow-lg">
              Gadgets
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAccessories.map((accessory) => (
            <Card
              key={accessory.id}
              className="bg-slate-900/50 border-2 border-amber-500/30 hover:border-amber-400/70 transition-all overflow-hidden group hover:shadow-2xl hover:shadow-amber-500/20"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={accessory.image}
                  alt={accessory.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
                <Badge className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-purple-700 border-0 shadow-lg">
                  {accessory.category}
                </Badge>
                {!accessory.inStock && (
                  <div className="absolute inset-0 bg-slate-950/80 flex items-center justify-center">
                    <Badge variant="destructive" className="text-base">Out of Stock</Badge>
                  </div>
                )}
              </div>
              <CardHeader>
                <CardTitle className="text-slate-100 flex items-center gap-2 text-lg">
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  {accessory.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 mb-4">{accessory.description}</p>
                <p className="text-amber-400 text-xl">${accessory.price}</p>
              </CardContent>
              <CardFooter>
                <Button
                  onClick={() => handleAddToCart(accessory)}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 disabled:opacity-50 shadow-lg shadow-amber-500/20"
                  disabled={!accessory.inStock}
                >
                  {accessory.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
