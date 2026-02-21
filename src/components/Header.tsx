import React, { useState } from 'react';
import { ShoppingCart, Ghost, Menu, X, Search } from 'lucide-react';
import { useCart } from './CartContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from './ui/command';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const { cart, totalItems, totalPrice, removeFromCart, updateQuantity } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'monsters', label: 'Hire Monsters' },
    { id: 'accessories', label: 'Potions & Gadgets' },
    { id: 'story', label: 'Our Story' },
  ];

  const searchItems = [
    { name: 'Count Dracula', type: 'Monster', page: 'monsters' },
    { name: 'Wolfman Warren', type: 'Monster', page: 'monsters' },
    { name: 'Spectral Sally', type: 'Monster', page: 'monsters' },
    { name: 'Frankenstein\'s Friend', type: 'Monster', page: 'monsters' },
    { name: 'Banshee Bella', type: 'Monster', page: 'monsters' },
    { name: 'Zombie Zack', type: 'Monster', page: 'monsters' },
    { name: 'Eternal Youth Elixir', type: 'Potion', page: 'accessories' },
    { name: 'Invisibility Brew', type: 'Potion', page: 'accessories' },
    { name: 'Spirit Communication Crystal', type: 'Gadget', page: 'accessories' },
    { name: 'Cursed Amulet Detector', type: 'Gadget', page: 'accessories' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-amber-500/40 bg-slate-950/95 backdrop-blur-sm shadow-lg shadow-amber-500/5">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 transition-transform hover:scale-105"
          >
            <Ghost className="h-8 w-8 text-amber-400" />
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-clip-text text-transparent">
              <span className="text-xl">Hallow Hirers</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`transition-colors ${
                  currentPage === item.id
                    ? 'text-amber-400'
                    : 'text-slate-300 hover:text-amber-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900/50 border border-amber-500/40 text-slate-400 hover:text-amber-400 hover:border-amber-400/70 transition-colors"
            >
              <Search className="h-4 w-4" />
              <span className="hidden md:inline">Search...</span>
            </button>
            <button
              onClick={() => setSearchOpen(true)}
              className="sm:hidden text-slate-300 hover:text-amber-400 transition-colors"
            >
              <Search className="h-6 w-6" />
            </button>
            {/* Cart */}
            <Sheet>
              <SheetTrigger asChild>
                <button className="relative text-slate-300 hover:text-amber-400 transition-colors">
                  <ShoppingCart className="h-6 w-6" />
                  {totalItems > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-amber-500 border-0">
                      {totalItems}
                    </Badge>
                  )}
                </button>
              </SheetTrigger>
              <SheetContent className="bg-slate-950 border-amber-500/40 w-full sm:max-w-lg">
                <SheetHeader>
                  <SheetTitle className="text-amber-400">Your Cart</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  {cart.length === 0 ? (
                    <p className="text-slate-400 text-center py-8">Your cart is empty</p>
                  ) : (
                    <>
                      <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                        {cart.map((item) => (
                          <div
                            key={item.id}
                            className="flex gap-4 p-3 bg-slate-900/50 rounded-lg border border-amber-500/30"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-20 object-cover rounded"
                            />
                            <div className="flex-1">
                              <h4 className="text-slate-200">{item.name}</h4>
                              <p className="text-amber-400">${item.price}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="px-2 py-1 bg-slate-800 rounded hover:bg-slate-700 text-slate-300"
                                >
                                  -
                                </button>
                                <span className="text-slate-300">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="px-2 py-1 bg-slate-800 rounded hover:bg-slate-700 text-slate-300"
                                >
                                  +
                                </button>
                                <button
                                  onClick={() => removeFromCart(item.id)}
                                  className="ml-auto text-red-400 hover:text-red-300"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-amber-500/30 pt-4">
                        <div className="flex justify-between mb-4">
                          <span className="text-slate-300">Total:</span>
                          <span className="text-amber-400">${totalPrice.toFixed(2)}</span>
                        </div>
                        <Button
                          onClick={() => onNavigate('checkout')}
                          className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/20"
                        >
                          Proceed to Checkout
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>

            {/* Mobile Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-slate-300 hover:text-amber-400"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden mt-4 pt-4 border-t border-amber-500/30 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded transition-colors ${
                  currentPage === item.id
                    ? 'bg-amber-500/20 text-amber-400'
                    : 'text-slate-300 hover:bg-slate-900/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>

      {/* Search Dialog */}
      <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
        <div className="bg-slate-950 border-amber-500/40">
          <CommandInput 
            placeholder="Search monsters, potions, and gadgets..." 
            className="border-amber-500/30 text-slate-200"
          />
          <CommandList className="bg-slate-950">
            <CommandEmpty className="text-slate-400 py-6 text-center">No results found.</CommandEmpty>
            <CommandGroup heading="Monsters" className="text-amber-400">
              {searchItems.filter(item => item.type === 'Monster').map((item) => (
                <CommandItem
                  key={item.name}
                  onSelect={() => {
                    onNavigate(item.page);
                    setSearchOpen(false);
                  }}
                  className="text-slate-300 hover:bg-slate-900 cursor-pointer"
                >
                  <Ghost className="mr-2 h-4 w-4 text-amber-400" />
                  {item.name}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Potions & Gadgets" className="text-purple-400">
              {searchItems.filter(item => item.type !== 'Monster').map((item) => (
                <CommandItem
                  key={item.name}
                  onSelect={() => {
                    onNavigate(item.page);
                    setSearchOpen(false);
                  }}
                  className="text-slate-300 hover:bg-slate-900 cursor-pointer"
                >
                  <span className="mr-2">{item.type === 'Potion' ? '🧪' : '🔮'}</span>
                  {item.name}
                  <Badge variant="outline" className="ml-auto border-purple-400/50 text-purple-400">
                    {item.type}
                  </Badge>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </div>
      </CommandDialog>
    </header>
  );
}
