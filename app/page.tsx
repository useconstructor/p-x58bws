'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Flower2,
  Truck,
  Heart,
  Check,
  ChevronDown,
  Menu,
  X,
  Star,
  Leaf,
  Calendar,
  Gift,
  Mail,
  Instagram,
  Facebook,
  ArrowRight,
} from 'lucide-react'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const navLinks = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Arrangements', href: '#arrangements' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ]

  const arrangements = [
    {
      name: 'The Garden Party',
      description: 'A cheerful mix of seasonal blooms in soft pastels',
      image: '/images/product-1.png',
    },
    {
      name: 'Sunset Boulevard',
      description: 'Warm peaches and corals with romantic garden roses',
      image: '/images/product-2.png',
    },
    {
      name: 'Midnight Romance',
      description: 'Deep burgundy dahlias with eucalyptus accents',
      image: '/images/product-3.png',
    },
  ]

  const pricingPlans = [
    {
      name: 'Petite',
      description: 'Perfect for brightening a small space',
      price: 45,
      frequency: 'per delivery',
      features: [
        '8 to 10 stems',
        'Seasonal varieties',
        'Care guide included',
        'Free delivery',
      ],
      popular: false,
    },
    {
      name: 'Classic',
      description: 'Our most loved arrangement size',
      price: 65,
      frequency: 'per delivery',
      features: [
        '15 to 18 stems',
        'Premium seasonal blooms',
        'Designer vase included',
        'Free delivery',
        'Flower food packets',
      ],
      popular: true,
    },
    {
      name: 'Luxe',
      description: 'Statement arrangements for any occasion',
      price: 95,
      frequency: 'per delivery',
      features: [
        '25 to 30 stems',
        'Rare and exotic varieties',
        'Artisan ceramic vase',
        'Free priority delivery',
        'Personal florist consultation',
      ],
      popular: false,
    },
  ]

  const testimonials = [
    {
      name: 'Sarah M.',
      location: 'Brooklyn, NY',
      text: 'Every delivery feels like unwrapping a gift. The flowers last over a week and my apartment has never looked more beautiful.',
      rating: 5,
    },
    {
      name: 'Emily R.',
      location: 'Austin, TX',
      text: 'I subscribed as a treat for myself and it has become the highlight of my week. The arrangements are always stunning.',
      rating: 5,
    },
    {
      name: 'Jessica L.',
      location: 'Seattle, WA',
      text: 'Gifted this to my mom and she absolutely loves it. The quality is exceptional and customer service is wonderful.',
      rating: 5,
    },
  ]

  const faqs = [
    {
      question: 'How often are flowers delivered?',
      answer: 'You choose your delivery frequency: weekly, bi weekly, or monthly. You can pause or adjust your schedule anytime from your account.',
    },
    {
      question: 'Where do you source your flowers?',
      answer: 'We partner with sustainable farms across California and South America. Every stem is hand selected for freshness and quality within 48 hours of delivery.',
    },
    {
      question: 'Can I skip a delivery or pause my subscription?',
      answer: 'Absolutely. You have full control over your subscription. Skip individual deliveries, pause for vacation, or adjust your frequency with just a few clicks.',
    },
    {
      question: 'What if my flowers arrive damaged?',
      answer: 'Your satisfaction is guaranteed. If any flowers arrive less than perfect, send us a photo and we will send a replacement arrangement or full refund.',
    },
    {
      question: 'Do you deliver nationwide?',
      answer: 'We currently deliver to most addresses in the continental United States. Enter your zip code at checkout to confirm delivery availability in your area.',
    },
  ]

  const stats = [
    { value: '50,000+', label: 'Happy Subscribers' },
    { value: '2M+', label: 'Bouquets Delivered' },
    { value: '98%', label: 'Satisfaction Rate' },
    { value: '7+ Days', label: 'Average Bloom Life' },
  ]

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-blush">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="font-serif text-2xl font-semibold text-charcoal">
              PetalBox
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-taupe hover:text-charcoal transition-colors text-sm font-medium"
                >
                  {link.label}
                </a>
              ))}
              <Button
                asChild
                className="bg-copper hover:bg-copper/90 text-white rounded-full px-6"
              >
                <a href="#pricing">Subscribe Now</a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-charcoal"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <div
          className={`md:hidden absolute top-16 left-0 right-0 bg-cream border-b border-blush transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileMenuOpen
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 -translate-y-4 pointer-events-none'
          }`}
        >
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-charcoal text-lg font-medium transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  mobileMenuOpen
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 -translate-y-4'
                }`}
                style={{ transitionDelay: mobileMenuOpen ? `${index * 60}ms` : '0ms' }}
              >
                {link.label}
              </a>
            ))}
            <Button
              asChild
              className={`w-full bg-copper hover:bg-copper/90 text-white rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                mobileMenuOpen
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 -translate-y-4'
              }`}
              style={{ transitionDelay: mobileMenuOpen ? `${navLinks.length * 60}ms` : '0ms' }}
            >
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>
                Subscribe Now
              </a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-blush text-taupe border-0 px-4 py-1.5 text-sm font-medium">
                Farm Fresh to Your Door
              </Badge>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-charcoal leading-tight">
                Beautiful blooms, delivered on repeat
              </h1>
              <p className="text-taupe text-lg max-w-lg">
                Experience the joy of fresh, artfully arranged flowers arriving at your doorstep.
                No more wilted grocery store bouquets. Just pure, petal perfection.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-copper hover:bg-copper/90 text-white rounded-full px-8 text-base"
                >
                  <a href="#pricing">Start My Garden</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-taupe text-taupe hover:bg-blush rounded-full px-8 text-base"
                >
                  <a href="#how-it-works">See How It Works</a>
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-2">
                  {['A', 'M', 'K', 'J'].map((initial, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-blush border-2 border-cream flex items-center justify-center text-taupe font-medium text-sm"
                    >
                      {initial}
                    </div>
                  ))}
                </div>
                <div className="text-sm text-taupe">
                  <span className="font-semibold text-charcoal">50,000+</span> happy subscribers
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-square rounded-3xl overflow-hidden">
                <Image
                  src="/images/hero.png"
                  alt="Beautiful curated flower arrangement from PetalBox"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blush rounded-full flex items-center justify-center">
                    <Truck className="w-6 h-6 text-copper" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">Free Delivery</p>
                    <p className="text-sm text-taupe">On all subscriptions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Quote */}
      <div className="py-8 bg-cream text-center">
        <p className="text-taupe text-lg italic">
          &ldquo;Best flowers I&apos;ve ever received!&rdquo; — Maria G.
        </p>
      </div>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-4">
              Fresh flowers in three simple steps
            </h2>
            <p className="text-taupe text-lg max-w-2xl mx-auto">
              No commitment, no fuss. Just beautiful blooms arriving when you want them.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {[
              {
                step: '01',
                icon: Calendar,
                title: 'Choose Your Plan',
                description:
                  'Pick your bouquet size and delivery frequency. Weekly, bi weekly, or monthly — whatever suits your lifestyle.',
              },
              {
                step: '02',
                icon: Flower2,
                title: 'We Curate',
                description:
                  'Our florists hand select the freshest seasonal blooms and arrange them into a stunning bouquet just for you.',
              },
              {
                step: '03',
                icon: Gift,
                title: 'Enjoy Your Blooms',
                description:
                  'Your flowers arrive at your door, ready to brighten your space. Each delivery is a delightful surprise.',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blush rounded-2xl mb-6">
                  <item.icon className="w-8 h-8 text-copper" />
                </div>
                <div className="text-copper font-semibold text-sm mb-2">{item.step}</div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">
                  {item.title}
                </h3>
                <p className="text-taupe">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Arrangements */}
      <section id="arrangements" className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-4">
                This season&apos;s favorites
              </h2>
              <p className="text-taupe text-lg max-w-xl">
                Each arrangement is thoughtfully designed by our master florists using the freshest seasonal blooms.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {arrangements.map((arrangement, index) => (
              <Card
                key={index}
                className="overflow-hidden bg-white border-0 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={arrangement.image}
                    alt={arrangement.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                    {arrangement.name}
                  </h3>
                  <p className="text-taupe">{arrangement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-copper text-copper hover:bg-copper hover:text-white rounded-full px-8"
            >
              <a href="#pricing">
                View All Plans <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Feature Image Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              <Image
                src="/images/feature.png"
                alt="Sustainably sourced flowers from partner farms"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
                Sustainably sourced, lovingly arranged
              </h2>
              <p className="text-taupe text-lg">
                We believe beautiful flowers should come with a clear conscience. That&apos;s why
                we partner exclusively with farms that prioritize sustainable growing practices.
              </p>
              <ul className="space-y-4">
                {[
                  'Eco friendly packaging that composts completely',
                  'Carbon neutral delivery on every order',
                  'Direct partnerships with family farms',
                  'No floral foam — ever',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blush rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Leaf className="w-3.5 h-3.5 text-copper" />
                    </div>
                    <span className="text-charcoal">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-blush">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-4">
              Find your perfect subscription
            </h2>
            <p className="text-taupe text-lg max-w-2xl mx-auto">
              All plans include free delivery, a satisfaction guarantee, and the flexibility to pause or cancel anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative bg-white border-0 ${
                  plan.popular ? 'ring-2 ring-copper shadow-lg' : 'shadow-sm'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-copper text-white border-0 px-4">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-4 pt-8">
                  <CardTitle className="font-serif text-2xl text-charcoal">{plan.name}</CardTitle>
                  <p className="text-taupe text-sm mt-1">{plan.description}</p>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="mb-6">
                    <span className="text-4xl font-serif font-semibold text-charcoal">
                      €{plan.price}
                    </span>
                    <span className="text-taupe text-sm ml-1">{plan.frequency}</span>
                  </div>
                  <ul className="space-y-3 text-left mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-copper flex-shrink-0" />
                        <span className="text-charcoal text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className={`w-full rounded-full ${
                      plan.popular
                        ? 'bg-copper hover:bg-copper/90 text-white'
                        : 'bg-charcoal hover:bg-charcoal/90 text-white'
                    }`}
                  >
                    <a href="#subscribe">Choose {plan.name}</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-4">
              Loved by flower enthusiasts
            </h2>
            <p className="text-taupe text-lg">
              Join thousands who have made fresh flowers part of their routine.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="bg-blush rounded-3xl p-8 md:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-copper text-copper" />
                ))}
              </div>
              <p className="font-serif text-xl md:text-2xl text-charcoal mb-8 italic">
                &ldquo;{testimonials[activeTestimonial].text}&rdquo;
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 bg-copper rounded-full flex items-center justify-center text-white font-medium">
                  {testimonials[activeTestimonial].name.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-charcoal">
                    {testimonials[activeTestimonial].name}
                  </p>
                  <p className="text-sm text-taupe">
                    {testimonials[activeTestimonial].location}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === activeTestimonial ? 'bg-copper' : 'bg-blush'
                  }`}
                  aria-label={`View testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="font-serif text-3xl md:text-4xl font-semibold text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-blush text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mb-4">
              Common questions
            </h2>
            <p className="text-taupe text-lg">
              Everything you need to know about your PetalBox subscription.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-charcoal pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-taupe flex-shrink-0 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`transition-all duration-300 ease-out ${
                    openFaq === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                  } overflow-hidden`}
                >
                  <p className="px-6 pb-6 text-taupe">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="subscribe" className="py-20 bg-copper">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-12 h-12 text-white/80 mx-auto mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-4">
            Ready for a brighter home?
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Join our newsletter and get 15% off your first delivery. Fresh flowers await.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-white border-0 rounded-full px-6 h-12"
            />
            <Button
              type="submit"
              className="bg-charcoal hover:bg-charcoal/90 text-white rounded-full px-8 h-12"
            >
              Get 15% Off
            </Button>
          </form>
          <p className="text-white/70 text-sm mt-4">
            No spam, unsubscribe anytime. First order discount sent instantly.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <h3 className="font-serif text-2xl font-semibold text-white mb-4">PetalBox</h3>
              <p className="text-blush max-w-sm mb-6">
                Bringing farm fresh flowers to doorsteps across America. Every stem tells a story of
                sustainable beauty.
              </p>
              <div className="flex gap-4">
                <a
                  href="mailto:hello@petalbox.com"
                  className="w-10 h-10 bg-taupe/30 rounded-full flex items-center justify-center text-blush hover:bg-copper hover:text-white transition-colors"
                  aria-label="Email us"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-taupe/30 rounded-full flex items-center justify-center text-blush hover:bg-copper hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-taupe/30 rounded-full flex items-center justify-center text-blush hover:bg-copper hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-blush hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-3">
                <li>
                  <a href="mailto:help@petalbox.com" className="text-blush hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-blush hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="mailto:gifts@petalbox.com" className="text-blush hover:text-white transition-colors">
                    Gift Subscriptions
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-taupe/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-taupe text-sm">
              © {new Date().getFullYear()} PetalBox. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="mailto:legal@petalbox.com" className="text-taupe hover:text-blush transition-colors">
                Privacy Policy
              </a>
              <a href="mailto:legal@petalbox.com" className="text-taupe hover:text-blush transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
