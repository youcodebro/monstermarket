import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { useCart } from './CartContext';
import { toast } from 'sonner@2.0.3';
import { Star, Check, Info } from 'lucide-react';

export function MonstersPage() {
  const { addToCart } = useCart();

  const monsters = [
    {
      id: 'monster-1',
      name: 'Count Dracula',
      specialty: 'Classic Vampire Hauntings',
      price: 299,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1725314060496-f4385a151dca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YW1waXJlJTIwZ290aGljfGVufDF8fHx8MTc2MTc3MjQ5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Perfect for elegant haunts and sophisticated scares. Includes cape and dramatic entrances.',
      features: [
        'Expert in hypnotic gaze and mind control',
        'Shape-shifting into bat form for dramatic exits',
        'Centuries of haunting experience (Est. 1462)',
        'Multilingual (speaks 7 dead languages)',
        'Professional cape flourishing and fog entrance',
        'Allergic to garlic and sunlight (please accommodate)',
        'Can levitate up to 12 feet',
        'Complimentary coffin transport included'
      ],
      experience: '560+ years',
      availability: 'Nights only',
    },
    {
      id: 'monster-2',
      name: 'Wolfman Warren',
      specialty: 'Full Moon Events',
      price: 249,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1656704968981-c59ed723f523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZXJld29sZiUyMGJlYXN0fGVufDF8fHx8MTc2MTc4MDg0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Specializes in outdoor haunts and forest frights. Howling guaranteed.',
      features: [
        'Authentic werewolf transformation sequence',
        'Professional howling (can reach 120 decibels)',
        'Enhanced tracking and hunting demonstrations',
        'Moonlight-activated abilities',
        'Expert in forest stalking and lurking',
        'Can climb trees and scale walls',
        'Includes realistic fur and fangs',
        'Optional silver bullet dodge performances'
      ],
      experience: '15+ years',
      availability: 'Best during full moon',
    },
    {
      id: 'monster-3',
      name: 'Spectral Sally',
      specialty: 'Poltergeist Activities',
      price: 199,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1667144841840-e3b90ba27233?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25zdGVyJTIwY3JlYXR1cmUlMjBkYXJrfGVufDF8fHx8MTc2MTc4MDgzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Expert in moving objects and mysterious noises. Can phase through walls.',
      features: [
        'Phase through walls, doors, and solid objects',
        'Telekinetic object manipulation (up to 15 lbs)',
        'Ethereal moaning and chain rattling',
        'Temperature dropping abilities (-20°F radius)',
        'Flickering lights and electronic interference',
        'Mirror and reflection appearances',
        'Can possess inanimate objects temporarily',
        'Transparent to semi-transparent visibility options'
      ],
      experience: '200+ years (deceased 1823)',
      availability: '24/7',
    },
    {
      id: 'monster-4',
      name: 'Frankenstein\'s Friend',
      specialty: 'Laboratory Scares',
      price: 279,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1725804672796-c2598c5fd7c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVlcHklMjBmb3Jlc3QlMjBuaWdodHxlbnwxfHx8fDE3NjE3MzE3ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Perfect for scientific experiments gone wrong. Comes with bolts and groaning.',
      features: [
        'Authentic stitching and bolt accessories',
        'Superhuman strength demonstrations',
        'Slow, menacing walk (terrifyingly effective)',
        'Professional groaning and grunting',
        'Electricity-powered special effects available',
        'Fear of fire reactions (very convincing)',
        'Limited vocabulary for authenticity',
        'Laboratory equipment interaction skills'
      ],
      experience: '8+ years',
      availability: 'All weather conditions',
    },
    {
      id: 'monster-5',
      name: 'Banshee Bella',
      specialty: 'Wailing & Warnings',
      price: 229,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1666324573758-8d20df1be617?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9va3klMjBtYW5zaW9uJTIwaGFsbG93ZWVufGVufDF8fHx8MTc2MTc4MDgzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Specializes in eerie wails and ominous prophecies. Very atmospheric.',
      features: [
        'Spine-chilling wails (can be heard for miles)',
        'Ominous prophecy delivery services',
        'Flowing ethereal hair and robes',
        'Expert in creating atmospheric dread',
        'Pre-death warnings and omens',
        'Levitation up to 8 feet',
        'Ancient Celtic knowledge and lore',
        'Customizable wail intensity levels'
      ],
      experience: '400+ years',
      availability: 'Twilight to dawn',
    },
    {
      id: 'monster-6',
      name: 'Zombie Zack',
      specialty: 'Undead Events',
      price: 189,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1725804672796-c2598c5fd7c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVlcHklMjBmb3Jlc3QlMjBuaWdodHxlbnwxfHx8fDE3NjE3MzE3ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Shambling and groaning specialist. Great for apocalypse-themed parties.',
      features: [
        'Authentic shambling and stumbling gait',
        'Professional groaning and moaning',
        'Realistic undead makeup and prosthetics',
        'Horde coordination (can work with other zombies)',
        'Brain-seeking behavior demonstrations',
        'Slow but relentless pursuit tactics',
        'Apocalypse survival scenario acting',
        'Various decay stages available'
      ],
      experience: '6+ years',
      availability: 'Anytime (never sleeps)',
    },
  ];

  const handleHire = (monster: typeof monsters[0]) => {
    addToCart({
      id: monster.id,
      name: monster.name,
      price: monster.price,
      image: monster.image,
      type: 'monster',
    });
    toast.success(`${monster.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-24 px-4 overflow-hidden bg-gradient-to-b from-amber-950/20 to-transparent">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1667144841840-e3b90ba27233?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25zdGVyJTIwY3JlYXR1cmUlMjBkYXJrfGVufDF8fHx8MTc2MTc4MDgzOXww&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-10" />
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h1 className="mb-6 text-amber-400 text-5xl md:text-6xl">Hire Our Monsters</h1>
            <p className="text-slate-200 max-w-2xl mx-auto text-lg">
              Professional monsters available for haunting, scaring, and special events. All creatures are certified and experienced.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-12">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {monsters.map((monster) => (
            <Card
              key={monster.id}
              className="bg-slate-900/50 border-2 border-amber-500/30 hover:border-amber-400/70 transition-all overflow-hidden group hover:shadow-2xl hover:shadow-amber-500/20"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={monster.image}
                  alt={monster.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-110"
                />
                <Badge className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-orange-600 border-0 shadow-lg text-base">
                  ${monster.price}/night
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-slate-100 text-xl">{monster.name}</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="text-slate-200">{monster.rating}</span>
                  </div>
                  <span className="text-slate-500">•</span>
                  <span className="text-amber-400">{monster.specialty}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 mb-4">{monster.description}</p>
                
                {/* Feature Preview */}
                <div className="space-y-2 mb-4">
                  <p className="text-slate-200">Featured Abilities:</p>
                  <ul className="space-y-1">
                    {monster.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-300">
                        <Check className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* View All Features Dialog */}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full border-2 border-amber-400/60 text-amber-400 hover:bg-amber-400/10 hover:border-amber-300 mb-3"
                    >
                      <Info className="h-4 w-4 mr-2" />
                      View All Features
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-slate-950 border-2 border-amber-500/40 max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="text-amber-400 text-2xl">{monster.name}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6">
                      {/* Monster Image */}
                      <div className="relative h-64 rounded-lg overflow-hidden">
                        <img
                          src={monster.image}
                          alt={monster.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-slate-900/50 p-3 rounded-lg border-2 border-amber-500/30">
                          <p className="text-slate-400 mb-1">Rating</p>
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                            <span className="text-slate-100">{monster.rating}</span>
                          </div>
                        </div>
                        <div className="bg-slate-900/50 p-3 rounded-lg border-2 border-amber-500/30">
                          <p className="text-slate-400 mb-1">Experience</p>
                          <p className="text-slate-100">{monster.experience}</p>
                        </div>
                        <div className="bg-slate-900/50 p-3 rounded-lg border-2 border-amber-500/30">
                          <p className="text-slate-400 mb-1">Price</p>
                          <p className="text-amber-400">${monster.price}/night</p>
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <h3 className="text-amber-400 mb-2 text-xl">About</h3>
                        <p className="text-slate-200">{monster.description}</p>
                        <p className="text-slate-300 mt-2">Specialty: <span className="text-amber-400">{monster.specialty}</span></p>
                        <p className="text-slate-300">Availability: <span className="text-amber-400">{monster.availability}</span></p>
                      </div>

                      {/* All Features */}
                      <div>
                        <h3 className="text-amber-400 mb-3 text-xl">Complete Feature List</h3>
                        <ul className="space-y-2">
                          {monster.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-slate-200">
                              <Check className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Action Button */}
                      <Button
                        onClick={() => {
                          handleHire(monster);
                          // Close dialog by clicking the close button programmatically
                          document.querySelector('[data-state="open"]')?.querySelector('button')?.click();
                        }}
                        className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/30"
                      >
                        Hire {monster.name}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
              <CardFooter>
                <Button
                  onClick={() => handleHire(monster)}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/20"
                >
                  Hire This Monster
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
