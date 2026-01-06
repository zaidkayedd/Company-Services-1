'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Menu,
  X,
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Send
} from 'lucide-react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

export default function CompanyWebsite() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-background/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex items-center">
              <button
                onClick={() => scrollToSection('home')}
                className="text-2xl font-bold tracking-tight text-foreground"
              >
                <span className="text-primary">Nex</span>Vista
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('team')}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                Team
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                Contact
              </button>
              <Button onClick={() => scrollToSection('contact')}>
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <div className="flex flex-col space-y-3">
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-left px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-left px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-left px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection('team')}
                  className="text-left px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
                >
                  Team
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-left px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
                >
                  Contact
                </button>
                <div className="px-4 pt-2">
                  <Button className="w-full" onClick={() => scrollToSection('contact')}>
                    Get Started
                  </Button>
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-24 sm:pt-32 pb-16 sm:pb-24 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <Badge className="bg-primary/10 text-primary border-primary/20">
                Welcome to NexVista
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                Building the Future of{' '}
                <span className="text-primary">Digital Innovation</span>
              </h1>
              <p className="text-lg text-foreground-secondary leading-relaxed max-w-xl">
                We craft exceptional digital experiences that transform businesses and delight users.
                Our team combines creativity, strategy, and technology to deliver results that matter.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="text-base px-8"
                  onClick={() => scrollToSection('contact')}
                >
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base px-8"
                  onClick={() => scrollToSection('services')}
                >
                  Explore Services
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-primary">150+</div>
                  <div className="text-sm text-foreground-secondary">Projects Completed</div>
                </div>
                <Separator orientation="vertical" className="h-12" />
                <div>
                  <div className="text-3xl font-bold text-primary">98%</div>
                  <div className="text-sm text-foreground-secondary">Client Satisfaction</div>
                </div>
                <Separator orientation="vertical" className="h-12" />
                <div>
                  <div className="text-3xl font-bold text-primary">10+</div>
                  <div className="text-sm text-foreground-secondary">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="relative animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
                <div className="relative h-full flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-32 h-32 mx-auto bg-primary rounded-2xl flex items-center justify-center shadow-2xl">
                      <span className="text-6xl font-bold text-primary-foreground">N</span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 bg-primary/30 rounded-full w-48 mx-auto" />
                      <div className="h-4 bg-primary/20 rounded-full w-32 mx-auto" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-primary/10 text-primary border-primary/20">About Us</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                We're More Than Just a Tech Company
              </h2>
              <p className="text-foreground-secondary leading-relaxed">
                Founded in 2014, NexVista has grown from a small startup to a leading digital solutions
                provider. We believe in the power of technology to transform businesses and create meaningful
                impact.
              </p>
              <p className="text-foreground-secondary leading-relaxed">
                Our team of designers, developers, and strategists work together to create solutions that
                are not just functional, but exceptional. We measure our success by the success of our clients.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                {[
                  'Innovation-Driven Approach',
                  'Client-Centric Solutions',
                  'Agile Development Process',
                  '24/7 Support & Maintenance'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="text-3xl font-bold text-primary">10+</CardTitle>
                  <CardDescription>Years of Excellence</CardDescription>
                </CardHeader>
              </Card>
              <Card className="bg-card mt-8">
                <CardHeader>
                  <CardTitle className="text-3xl font-bold text-primary">50+</CardTitle>
                  <CardDescription>Team Members</CardDescription>
                </CardHeader>
              </Card>
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="text-3xl font-bold text-primary">150+</CardTitle>
                  <CardDescription>Projects Delivered</CardDescription>
                </CardHeader>
              </Card>
              <Card className="bg-card mt-8">
                <CardHeader>
                  <CardTitle className="text-3xl font-bold text-primary">30+</CardTitle>
                  <CardDescription>Awards Won</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <Badge className="bg-primary/10 text-primary border-primary/20">Our Services</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Comprehensive Digital Solutions
            </h2>
            <p className="text-foreground-secondary text-lg">
              From concept to launch, we provide end-to-end solutions tailored to your unique business needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: '🎨',
                title: 'UI/UX Design',
                description: 'Creating intuitive and beautiful interfaces that users love. Our design process focuses on user research, wireframing, and iterative testing.'
              },
              {
                icon: '💻',
                title: 'Web Development',
                description: 'Building responsive, high-performance websites using cutting-edge technologies. From landing pages to complex web applications.'
              },
              {
                icon: '📱',
                title: 'Mobile Apps',
                description: 'Native and cross-platform mobile applications that deliver seamless experiences across all devices and operating systems.'
              },
              {
                icon: '☁️',
                title: 'Cloud Solutions',
                description: 'Scalable cloud infrastructure and services that help businesses grow without worrying about server management.'
              },
              {
                icon: '🔒',
                title: 'Cybersecurity',
                description: 'Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.'
              },
              {
                icon: '📊',
                title: 'Data Analytics',
                description: 'Transform your data into actionable insights with our advanced analytics and business intelligence solutions.'
              }
            ].map((service, index) => (
              <Card
                key={index}
                className="bg-card hover:shadow-lg transition-all duration-300 group cursor-pointer border-2 hover:border-primary/30"
              >
                <CardHeader>
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <span className="text-3xl">{service.icon}</span>
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-foreground-secondary leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-16 sm:py-24 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <Badge className="bg-primary/10 text-primary border-primary/20">Our Team</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Meet Our Experts
            </h2>
            <p className="text-foreground-secondary text-lg">
              Our talented team brings together diverse skills and experiences to deliver exceptional results
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {[
                  {
                    name: 'Sarah Johnson',
                    role: 'CEO & Founder',
                    initials: 'SJ',
                    social: { linkedin: true, twitter: true }
                  },
                  {
                    name: 'Michael Chen',
                    role: 'CTO',
                    initials: 'MC',
                    social: { linkedin: true, twitter: true }
                  },
                  {
                    name: 'Emily Rodriguez',
                    role: 'Creative Director',
                    initials: 'ER',
                    social: { linkedin: true, instagram: true }
                  },
                  {
                    name: 'David Park',
                    role: 'Lead Developer',
                    initials: 'DP',
                    social: { linkedin: true, twitter: true }
                  },
                  {
                    name: 'Jessica Williams',
                    role: 'UX Designer',
                    initials: 'JW',
                    social: { linkedin: true, twitter: true, instagram: true }
                  },
                  {
                    name: 'Robert Taylor',
                    role: 'Backend Engineer',
                    initials: 'RT',
                    social: { linkedin: true, twitter: true }
                  },
                  {
                    name: 'Amanda Foster',
                    role: 'Product Manager',
                    initials: 'AF',
                    social: { linkedin: true, twitter: true }
                  },
                  {
                    name: 'James Wilson',
                    role: 'DevOps Engineer',
                    initials: 'JW',
                    social: { linkedin: true, github: true }
                  },
                  {
                    name: 'Maria Garcia',
                    role: 'Marketing Lead',
                    initials: 'MG',
                    social: { linkedin: true, twitter: true, instagram: true }
                  },
                  {
                    name: 'Christopher Lee',
                    role: 'Frontend Developer',
                    initials: 'CL',
                    social: { linkedin: true, twitter: true }
                  },
                  {
                    name: 'Sophie Martin',
                    role: 'Data Scientist',
                    initials: 'SM',
                    social: { linkedin: true, twitter: true }
                  },
                  {
                    name: 'Daniel Brown',
                    role: 'Security Analyst',
                    initials: 'DB',
                    social: { linkedin: true, twitter: true }
                  }
                ].map((member, index) => (
                  <CarouselItem key={index} className="sm:basis-1/2 lg:basis-1/3 pl-4">
                    <Card className="bg-card hover:shadow-lg transition-all duration-300 text-center h-full">
                      <CardHeader>
                        <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-primary/60 rounded-full flex items-center justify-center mb-4">
                          <span className="text-3xl font-bold text-primary-foreground">{member.initials}</span>
                        </div>
                        <CardTitle className="text-lg">{member.name}</CardTitle>
                        <CardDescription className="text-primary font-medium">
                          {member.role}
                        </CardDescription>
                        <div className="flex justify-center gap-3 pt-4">
                          {member.social.linkedin && (
                            <button className="p-2 hover:bg-secondary rounded-lg transition-colors" aria-label="LinkedIn">
                              <Linkedin className="h-4 w-4" />
                            </button>
                          )}
                          {member.social.twitter && (
                            <button className="p-2 hover:bg-secondary rounded-lg transition-colors" aria-label="Twitter">
                              <Twitter className="h-4 w-4" />
                            </button>
                          )}
                          {member.social.instagram && (
                            <button className="p-2 hover:bg-secondary rounded-lg transition-colors" aria-label="Instagram">
                              <Instagram className="h-4 w-4" />
                            </button>
                          )}
                          {member.social.github && (
                            <button className="p-2 hover:bg-secondary rounded-lg transition-colors" aria-label="GitHub">
                              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                              </svg>
                            </button>
                          )}
                        </div>
                      </CardHeader>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-primary/10 text-primary border-primary/20">Contact Us</Badge>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Let's Start a Conversation
                </h2>
                <p className="text-foreground-secondary text-lg">
                  Ready to transform your business? Get in touch with us and let's discuss how we can help
                  you achieve your goals.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email Us</h3>
                    <p className="text-foreground-secondary">hello@nexvista.com</p>
                    <p className="text-foreground-secondary">support@nexvista.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Call Us</h3>
                    <p className="text-foreground-secondary">+1 (555) 123-4567</p>
                    <p className="text-foreground-secondary">+1 (555) 987-6543</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Visit Us</h3>
                    <p className="text-foreground-secondary">
                      123 Innovation Drive, Suite 400
                      <br />
                      San Francisco, CA 94105
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  className="w-10 h-10 bg-primary/10 hover:bg-primary/20 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </button>
                <button
                  className="w-10 h-10 bg-primary/10 hover:bg-primary/20 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </button>
                <button
                  className="w-10 h-10 bg-primary/10 hover:bg-primary/20 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </button>
                <button
                  className="w-10 h-10 bg-primary/10 hover:bg-primary/20 rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </button>
              </div>
            </div>

            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium">
                      First Name
                    </label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium">
                      Last Name
                    </label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      className="bg-background"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="bg-background"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    placeholder="How can we help?"
                    className="bg-background"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project..."
                    rows={5}
                    className="bg-background resize-none"
                  />
                </div>

                <Button className="w-full" size="lg">
                  Send Message
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-950 text-white py-12 sm:py-16 mt-auto">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
            <div className="space-y-4">
              <button
                onClick={() => scrollToSection('home')}
                className="text-2xl font-bold tracking-tight"
              >
                <span className="text-white">Nex</span>Vista
              </button>
              <p className="text-white/80 text-sm leading-relaxed">
                Building exceptional digital experiences that transform businesses and delight users.
              </p>
              <div className="flex gap-3">
                <button
                  className="w-9 h-9 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-4 w-4" />
                </button>
                <button
                  className="w-9 h-9 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </button>
                <button
                  className="w-9 h-9 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </button>
                <button
                  className="w-9 h-9 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-white">Company</h3>
              <div className="space-y-2">
                <button
                  onClick={() => scrollToSection('about')}
                  className="block text-white/70 hover:text-white transition-colors text-sm"
                >
                  About Us
                </button>
                <button className="block text-white/70 hover:text-white transition-colors text-sm">
                  Careers
                </button>
                <button className="block text-white/70 hover:text-white transition-colors text-sm">
                  Blog
                </button>
                <button className="block text-white/70 hover:text-white transition-colors text-sm">
                  Press
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-white">Services</h3>
              <div className="space-y-2">
                <button className="block text-white/70 hover:text-white transition-colors text-sm">
                  UI/UX Design
                </button>
                <button className="block text-white/70 hover:text-white transition-colors text-sm">
                  Web Development
                </button>
                <button className="block text-white/70 hover:text-white transition-colors text-sm">
                  Mobile Apps
                </button>
                <button className="block text-white/70 hover:text-white transition-colors text-sm">
                  Cloud Solutions
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-white">Legal</h3>
              <div className="space-y-2">
                <button className="block text-white/70 hover:text-white transition-colors text-sm">
                  Privacy Policy
                </button>
                <button className="block text-white/70 hover:text-white transition-colors text-sm">
                  Terms of Service
                </button>
                <button className="block text-white/70 hover:text-white transition-colors text-sm">
                  Cookie Policy
                </button>
                <button className="block text-white/70 hover:text-white transition-colors text-sm">
                  Disclaimer
                </button>
              </div>
            </div>
          </div>

          <Separator className="mb-8 bg-white/20" />

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/70">
            <p>© 2024 NexVista. All rights reserved.</p>
            <p>Made with ❤️ for exceptional digital experiences</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
