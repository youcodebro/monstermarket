import React from 'react';
import { Ghost, Skull, Zap, ShieldCheck } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: Ghost,
      title: 'Premium Monsters',
      description: 'Hand-picked creatures for any haunting need',
    },
    {
      icon: Skull,
      title: 'Expert Hauntings',
      description: 'Professional scares guaranteed or your money back',
    },
    {
      icon: Zap,
      title: 'Quick Deployment',
      description: 'Monsters delivered within 24 hours',
    },
    {
      icon: ShieldCheck,
      title: 'Safe & Secure',
      description: 'All creatures are properly licensed and insured',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1666324573758-8d20df1be617?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9va3klMjBtYW5zaW9uJTIwaGFsbG93ZWVufGVufDF8fHx8MTc2MTc4MDgzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/60 to-slate-950" />
        </div>
        <div className="relative z-10 text-center px-4">
          <div className="mb-8">
            <Ghost className="h-20 w-20 mx-auto mb-4 text-amber-400 animate-pulse" />
          </div>
          <h1 className="mb-6 bg-gradient-to-r from-amber-300 via-orange-400 to-red-500 bg-clip-text text-transparent text-5xl md:text-6xl lg:text-7xl">
            Welcome to Hallow Hirers
          </h1>
          <p className="mb-8 text-slate-200 max-w-2xl mx-auto text-lg md:text-xl">
            The premier destination for hiring professional monsters and acquiring mystical accessories.
            Whether you need a ghost for a haunting or potions for your spells, we've got you covered.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              onClick={() => onNavigate('monsters')}
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/30 text-lg px-8 py-6"
            >
              Hire a Monster
            </Button>
            <Button
              onClick={() => onNavigate('accessories')}
              variant="outline"
              className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400/10 hover:border-amber-300 text-lg px-8 py-6 shadow-lg shadow-amber-500/20"
            >
              Browse Accessories
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-amber-950/10">
        <div className="container mx-auto">
          <h2 className="text-center mb-4 text-amber-400 text-4xl">Why Choose Us?</h2>
          <p className="text-center text-slate-300 mb-12 max-w-2xl mx-auto text-lg">
            The most trusted platform in the supernatural industry
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="bg-slate-900/50 border-2 border-amber-500/30 hover:border-amber-400/70 transition-all hover:transform hover:scale-105 hover:shadow-xl hover:shadow-amber-500/20"
                >
                  <CardContent className="p-6 text-center">
                    <Icon className="h-14 w-14 mx-auto mb-4 text-amber-400" />
                    <h3 className="mb-2 text-slate-100 text-xl">{feature.title}</h3>
                    <p className="text-slate-400">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-amber-950/10 to-orange-950/20">
        <div className="container mx-auto text-center">
          <h2 className="mb-6 text-amber-400 text-4xl">Ready to Start Your Haunting?</h2>
          <p className="mb-8 text-slate-200 max-w-2xl mx-auto text-lg">
            Join thousands of satisfied customers who trust Hallow Hirers for all their supernatural needs.
          </p>
          <Button
            onClick={() => onNavigate('monsters')}
            className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/30 text-lg px-10 py-6"
          >
            Explore Our Monsters
          </Button>
        </div>
      </section>
    </div>
  );
}
