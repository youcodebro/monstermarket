import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Users, Globe, Award, Zap, Shield, Heart, Target } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

export function StoryPage() {
  const stats = [
    { label: 'Active Monsters', value: '10,000+', icon: Users },
    { label: 'Successful Hauntings', value: '2.5M+', icon: Target },
    { label: 'Countries Served', value: '150+', icon: Globe },
    { label: 'Customer Satisfaction', value: '98.7%', icon: Heart },
  ];

  const milestones = [
    {
      year: '1823',
      title: 'The Beginning',
      description: 'Founded by Victoria Blackwood after discovering monsters were being exploited for unpaid haunting work.',
    },
    {
      year: '1899',
      title: 'First Monster Union',
      description: 'Established fair wages and working conditions for supernatural beings worldwide.',
    },
    {
      year: '1952',
      title: 'Global Expansion',
      description: 'Opened offices in 50 countries, becoming the premier supernatural staffing agency.',
    },
    {
      year: '2020',
      title: 'Digital Revolution',
      description: 'Launched our online platform, making monster hiring accessible to everyone.',
    },
    {
      year: '2025',
      title: 'Market Leader',
      description: 'Serving millions of customers with 10,000+ certified monsters across 150 countries.',
    },
  ];

  const values = [
    {
      icon: Shield,
      title: 'Monster Rights',
      description: 'Every creature deserves fair compensation and safe working conditions.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Pioneering technology to connect humans and monsters seamlessly.',
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'Only certified, experienced monsters with proven track records.',
    },
    {
      icon: Heart,
      title: 'Community',
      description: 'Building bridges between the mortal and supernatural worlds.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-950/20 to-transparent" />
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="mb-4 bg-orange-600 border-0">Est. 1823</Badge>
            <h1 className="mb-6 bg-gradient-to-r from-orange-500 via-red-500 to-purple-500 bg-clip-text text-transparent">
              Revolutionizing the Supernatural Economy
            </h1>
            <p className="text-slate-300 mb-8">
              From a small haunted house operation to the world's largest monster marketplace,
              we've been connecting humans with supernatural talent for over 200 years.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Problem & Solution */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-orange-950/10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-4 text-orange-500">The Problem We Solved</h2>
              <p className="text-slate-300 mb-4">
                In the early 1800s, monsters faced severe exploitation. They were forced to haunt
                for free, work in unsafe conditions, and had no legal protections. Meanwhile,
                humans struggled to find reliable, professional supernatural services.
              </p>
              <p className="text-slate-400">
                The industry was fragmented, dangerous, and lacked any standards or regulations.
                Both monsters and humans deserved better.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-4 text-orange-500">Our Solution</h2>
              <p className="text-slate-300 mb-4">
                Monster Marketplace created the first certified platform where monsters are
                fairly compensated, thoroughly vetted, and work in safe environments. We
                established industry standards, licensing requirements, and ethical guidelines.
              </p>
              <p className="text-slate-400">
                Today, we're the trusted bridge between two worlds, ensuring quality service
                for humans and dignified work for monsters.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="mb-4 text-orange-500">Making an Impact</h2>
            <p className="text-slate-300 max-w-2xl mx-auto">
              Our platform has transformed the supernatural economy, creating opportunities
              for thousands of monsters while delivering exceptional experiences to millions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-slate-900/50 border-orange-900/30 hover:border-orange-500/50 transition-all text-center">
                    <CardContent className="p-6">
                      <Icon className="h-10 w-10 mx-auto mb-3 text-orange-500" />
                      <div className="mb-2 text-orange-500">{stat.value}</div>
                      <p className="text-slate-400">{stat.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-gradient-to-b from-orange-950/10 to-transparent">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="mb-4 text-orange-500">Our Journey</h2>
            <p className="text-slate-300">
              Over two centuries of innovation, growth, and commitment to the supernatural community.
            </p>
          </motion.div>

          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 border-l-2 border-orange-500/30"
              >
                <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-orange-600 border-4 border-slate-950" />
                <Badge className="mb-2 bg-orange-600 border-0">{milestone.year}</Badge>
                <h3 className="mb-2 text-orange-500">{milestone.title}</h3>
                <p className="text-slate-400">{milestone.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="mb-4 text-orange-500">Our Core Values</h2>
            <p className="text-slate-300 max-w-2xl mx-auto">
              The principles that guide everything we do at Monster Marketplace.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-slate-900/50 border-orange-900/30 hover:border-orange-500/50 transition-all h-full">
                    <CardContent className="p-6">
                      <Icon className="h-10 w-10 mb-4 text-orange-500" />
                      <h3 className="mb-2 text-slate-200">{value.title}</h3>
                      <p className="text-slate-400">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Growth Metrics - Investor Appeal */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-purple-950/10">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <TrendingUp className="h-16 w-16 mx-auto mb-6 text-orange-500" />
            <h2 className="mb-4 text-orange-500">Exponential Growth</h2>
            <p className="text-slate-300 mb-8">
              We've experienced 340% year-over-year growth with a 98.7% customer retention rate.
              Our platform processes over $50M in transactions monthly, with monsters earning
              fair wages averaging $2,400 per month.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-gradient-to-br from-orange-600/20 to-purple-600/20 border-orange-500/50">
                <CardContent className="p-6 text-center">
                  <div className="mb-2 text-orange-500">$600M+</div>
                  <p className="text-slate-300">Annual Revenue</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-orange-600/20 to-purple-600/20 border-orange-500/50">
                <CardContent className="p-6 text-center">
                  <div className="mb-2 text-orange-500">340%</div>
                  <p className="text-slate-300">YoY Growth</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-orange-600/20 to-purple-600/20 border-orange-500/50">
                <CardContent className="p-6 text-center">
                  <div className="mb-2 text-orange-500">$2.4B</div>
                  <p className="text-slate-300">Market Valuation</p>
                </CardContent>
              </Card>
            </div>
            <p className="text-slate-400">
              We're not just building a marketplace—we're creating an entirely new economy
              that brings supernatural services into the mainstream.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 bg-gradient-to-r from-orange-500 via-red-500 to-purple-500 bg-clip-text text-transparent">
              The Future is Supernatural
            </h2>
            <p className="text-slate-300 mb-6">
              By 2030, we envision a world where supernatural services are as common as ridesharing.
              Where every haunted house, every paranormal event, every mystical need is met by
              certified, fairly-compensated professionals through our platform.
            </p>
            <p className="text-slate-400">
              We're expanding into ghost tourism, paranormal real estate, supernatural education,
              and even monster insurance. The supernatural economy is just getting started,
              and we're leading the way.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
