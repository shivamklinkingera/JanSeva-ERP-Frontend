'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Hospital, 
  ArrowRight, 
  Users, 
  Calendar, 
  FileText, 
  Shield, 
  Clock, 
  Star,
  Phone,
  Mail
} from 'lucide-react'

export default function Home() {

  const features = [
    {
      icon: Users,
      title: "Patient Management",
      description: "Comprehensive patient records, medical history, and secure data management"
    },
    {
      icon: Calendar,
      title: "Appointment Scheduling",
      description: "Smart scheduling system with automated reminders and conflict resolution"
    },
    {
      icon: FileText,
      title: "Digital Prescriptions",
      description: "Electronic prescription management with drug interaction checks"
    },
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description: "Enterprise-grade security ensuring patient data privacy and compliance"
    }
  ]

  const stats = [
    { number: "10,000+", label: "Patients Managed" },
    { number: "500+", label: "Healthcare Providers" },
    { number: "99.9%", label: "Uptime Guarantee" },
    { number: "24/7", label: "Support Available" }
  ]

  const testimonials = [
    {
      name: "Dr. Rajesh Kumar",
      role: "Senior Physician, Apollo Hospitals",
      content: "JanSeva ERM has revolutionized our patient management system. The seamless integration with Indian healthcare standards makes it perfect for our multi-specialty hospital.",
      rating: 5,
      location: "Mumbai"
    },
    {
      name: "Dr. Priya Sharma",
      role: "Chief Medical Officer, Fortis Healthcare",
      content: "The digital prescription feature with drug interaction checks has significantly improved patient safety. Our doctors love the intuitive interface and comprehensive patient records.",
      rating: 5,
      location: "Delhi"
    },
    {
      name: "Dr. Anil Gupta",
      role: "Cardiologist, Max Healthcare",
      content: "Appointment scheduling has become effortless. The automated reminders have reduced no-shows by 60% in our cardiology department.",
      rating: 5,
      location: "Gurgaon"
    },
    {
      name: "Dr. Meera Patel",
      role: "Pediatrician, Manipal Hospitals",
      content: "The patient history tracking and vaccination reminders are excellent. Parents appreciate the digital health records for their children.",
      rating: 5,
      location: "Bangalore"
    },
    {
      name: "Dr. Suresh Reddy",
      role: "Orthopedic Surgeon, KIMS Hospitals",
      content: "Lab integration and report management have streamlined our workflow. The mobile app allows me to check patient reports even during surgeries.",
      rating: 5,
      location: "Hyderabad"
    },
    {
      name: "Dr. Kavitha Nair",
      role: "Gynecologist, Aster Medcity",
      content: "The telemedicine integration during COVID-19 was a lifesaver. Now we continue using it for follow-up consultations with great success.",
      rating: 5,
      location: "Kochi"
    }
  ]

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Modern Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-gray-900/95">
        <div className="container flex h-16 items-center justify-between px-6">
          <Link className="flex items-center space-x-3" href="/">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600">
              <Hospital className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              JanSeva ERM
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#about" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
              About
            </Link>
            <Link href="#features" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
              Features
            </Link>
            <Link href="/signup">
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-6">
                Get Started
              </Button>
            </Link>
          </nav>
          
          <Link href="/signup" className="md:hidden">
            <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-6">
              Get Started
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.1),transparent_50%)]" />
          <div className="container relative py-16 lg:py-20 px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <div className="space-y-6 max-w-2xl">
                <div className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-600/10 to-indigo-600/10 border border-blue-200/50 px-4 py-2 text-sm font-medium text-blue-700 backdrop-blur-sm">
                  <div className="mr-3 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </div>
                  Trusted by 500+ Healthcare Providers Worldwide
                </div>
                
                <div className="space-y-4">
                  <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                    <span className="block leading-tight">Transform Your</span>
                    <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight">
                      Healthcare Practice
                    </span>
                  </h1>
                  <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl">
                    Streamline operations, enhance patient care, and secure medical records with our comprehensive healthcare management platform.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/signup">
                    <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-4">
                      Start Free Trial
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Button variant="outline" size="lg" className="w-full sm:w-auto border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all duration-300 px-8 py-4">
                    Schedule Demo
                  </Button>
                </div>
                
                <div className="flex items-center space-x-8 pt-4">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">HIPAA Compliant</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">24/7 Support</span>
                  </div>
                </div>
              </div>
              
              {/* Image Content */}
              <div className="relative flex items-center justify-center lg:justify-end">
                <div className="relative">
                  {/* Background Elements */}
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-3xl blur-2xl" />
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/30 to-indigo-500/30 rounded-2xl blur-xl" />
                  
                  {/* Main Image Container */}
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-white">
                    <img 
                      src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                      alt="Modern healthcare professionals using advanced medical technology"
                      className="w-full h-[400px] lg:h-[450px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
                  </div>
                  
                  {/* Floating Stats Cards */}
                  <div className="absolute -top-4 -left-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 p-3">
                    <div className="flex items-center space-x-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100">
                        <Users className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900">10K+</div>
                        <div className="text-xs text-gray-500">Patients</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute -bottom-4 -right-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 p-3">
                    <div className="flex items-center space-x-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                        <Calendar className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900">99.9%</div>
                        <div className="text-xs text-gray-500">Uptime</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-white py-16">
          <div className="container px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent md:text-4xl">{stat.number}</div>
                  <div className="text-sm text-gray-600 mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
          <div className="container px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                  <span className="block">About</span>
                  <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    JanSeva ERM
                  </span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  JanSeva ERM is a comprehensive healthcare management platform designed to streamline clinic operations and enhance patient care. Our mission is to empower healthcare providers with modern, secure, and efficient tools.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100 mt-1">
                      <Shield className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Enterprise Security</h3>
                      <p className="text-gray-600">HIPAA compliant with end-to-end encryption and secure data storage.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 mt-1">
                      <Users className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Patient-Centered Care</h3>
                      <p className="text-gray-600">Comprehensive patient management with intuitive workflows.</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100 mt-1">
                      <Clock className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">24/7 Reliability</h3>
                      <p className="text-gray-600">99.9% uptime guarantee with round-the-clock support.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-3xl blur-2xl" />
                <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-white">
                  <img 
                    src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Healthcare team collaborating with modern technology"
                    className="w-full h-[400px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
          <div className="container px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl mb-6">
                <span className="block">Powerful Features for</span>
                <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Modern Healthcare
                </span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Everything you need to manage your healthcare practice efficiently and securely.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader className="pb-4">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-100 to-indigo-100">
                      <feature.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-white py-20">
          <div className="container px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl mb-6">
                <span className="block">Trusted by</span>
                <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Healthcare Professionals
                </span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                See what doctors across India are saying about JanSeva ERM.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-gradient-to-br from-slate-50 to-blue-50 border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="pt-6 pb-6">
                    <div className="mb-4 flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="mb-4 text-gray-700 leading-relaxed text-sm">"{testimonial.content}"</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center">
                          <span className="text-white font-bold text-sm">{testimonial.name.charAt(0)}</span>
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 text-sm">{testimonial.name}</div>
                          <div className="text-xs text-gray-600">{testimonial.role}</div>
                        </div>
                      </div>
                      <div className="text-xs text-blue-600 font-medium">{testimonial.location}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 py-20">
          <div className="container px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl mb-6">
                Ready to Transform Your Practice?
              </h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Join thousands of healthcare providers who trust JanSeva ERM for their daily operations.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Link href="/signup">
                  <Button size="lg" className="w-full sm:w-auto bg-white text-gray-900 hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 px-8 py-4 font-bold">
                    Start Your Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-2 border-white bg-white text-gray-900 hover:bg-gray-100 transition-all duration-300 px-8 py-4 font-bold">
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Enhanced Footer */}
      <footer id="contact" className="bg-gray-900 text-white">
        <div className="container px-6 lg:px-8 py-16">
          <div className="grid gap-12 md:grid-cols-4">
            <div className="md:col-span-2">
              <Link className="flex items-center space-x-3 mb-6" href="/">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600">
                  <Hospital className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">JanSeva ERM</span>
              </Link>
              <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
                Empowering healthcare providers with modern, secure, and efficient practice management solutions.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-300">
                  <Phone className="h-5 w-5 text-blue-400" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Mail className="h-5 w-5 text-blue-400" />
                  <span>support@janseva.com</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-6 text-white">Product</h3>
              <ul className="space-y-3 text-gray-300">
                <li><Link href="#features" className="hover:text-blue-400 transition-colors">Features</Link></li>
                <li><Link href="/dashboard" className="hover:text-blue-400 transition-colors">Dashboard</Link></li>
                <li><Link href="#" className="hover:text-blue-400 transition-colors">Security</Link></li>
                <li><Link href="#" className="hover:text-blue-400 transition-colors">Integrations</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-6 text-white">Support</h3>
              <ul className="space-y-3 text-gray-300">
                <li><Link href="#" className="hover:text-blue-400 transition-colors">Help Center</Link></li>
                <li><Link href="#" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
                <li><Link href="/login" className="hover:text-blue-400 transition-colors">Login</Link></li>
                <li><Link href="#about" className="hover:text-blue-400 transition-colors">About</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-400">
              © 2024 JanSeva ERM. All rights reserved.
            </p>
            <nav className="flex gap-6 mt-4 sm:mt-0">
              <Link className="text-gray-400 hover:text-blue-400 transition-colors" href="#">
                Privacy Policy
              </Link>
              <Link className="text-gray-400 hover:text-blue-400 transition-colors" href="#">
                Terms of Service
              </Link>
              <Link className="text-gray-400 hover:text-blue-400 transition-colors" href="#">
                Cookie Policy
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}
