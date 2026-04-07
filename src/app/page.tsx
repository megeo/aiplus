import Image from "next/image";
import {
  Sparkles,
  BookOpen,
  Users,
  ArrowRight,
  Wifi,
  Layers,
  Award,
  Lightbulb,
  Clock,
  DollarSign,
  HeartHandshake,
  CheckCircle2,
  Star,
  Globe,
  Mail,
  ChevronDown,
  ExternalLink,
} from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[65px]">
          <a href="/" className="flex-shrink-0">
            <Image
              src="/images/ai-plus-logo.png"
              alt="AI Plus"
              width={48}
              height={48}
              className="h-10 w-auto"
            />
          </a>

          <div className="hidden md:flex items-center space-x-8">
            <a
              href="/"
              className="text-gray-700 hover:text-gray-900 font-medium text-sm transition-colors"
            >
              Home
            </a>
            <a
              href="/courses"
              className="text-gray-700 hover:text-gray-900 font-medium text-sm transition-colors"
            >
              Our Courses
            </a>
            <a
              href="/for-business"
              className="text-gray-700 hover:text-gray-900 font-medium text-sm transition-colors"
            >
              For Business
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors">
              <Globe className="h-5 w-5" />
              <ChevronDown className="h-3 w-3" />
            </button>
            <a
              href="#"
              className="inline-flex items-center border-2 border-purple-500 rounded-full px-4 py-1.5 hover:bg-purple-50 transition-colors"
            >
              <Image
                src="/images/aipro-logo.png"
                alt="AI+ PRO"
                width={80}
                height={28}
                className="h-7 w-auto"
              />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-orange-900 to-amber-900 overflow-hidden min-h-screen flex items-center py-8 sm:py-12">
      {/* Background gradient overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-orange-900/80 to-amber-900/70" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-600/15 rounded-full blur-3xl" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left side - Text content */}
          <div className="text-white space-y-6 sm:space-y-8">
            <div className="space-y-4 sm:space-y-6">
              <div className="inline-flex items-center bg-gradient-to-r from-orange-600/20 to-amber-600/20 backdrop-blur-sm text-white/90 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-medium border border-white/10">
                <Sparkles className="w-4 h-4 mr-2" />
                AI+ Program
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight">
                AI Strategy for Public Sector Leadership: Your Complete
                Transformation Guide
              </h1>

              <div className="space-y-4">
                <p className="text-base sm:text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl">
                  FROM AI UNCERTAIN → TRANSFORMATION CHAMPION
                </p>

                <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg">
                  <div className="text-center p-2 sm:p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                    <BookOpen className="w-5 h-5 mx-auto mb-1 text-orange-400" />
                    <div className="text-xs sm:text-sm font-semibold">
                      Comprehensive
                    </div>
                    <div className="text-xs text-white/70">
                      In-Depth Training
                    </div>
                  </div>
                  <div className="text-center p-2 sm:p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                    <Users className="w-5 h-5 mx-auto mb-1 text-orange-400" />
                    <div className="text-xs sm:text-sm font-semibold">
                      Limited Class Size
                    </div>
                    <div className="text-xs text-white/70">
                      Personalized Attention
                    </div>
                  </div>
                  <div className="text-center p-2 sm:p-3 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
                    <Award className="w-5 h-5 mx-auto mb-1 text-orange-400" />
                    <div className="text-xs sm:text-sm font-semibold">
                      Certificate
                    </div>
                    <div className="text-xs text-white/70">Upon Completion</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 sm:gap-4">
              <a
                href="#enroll"
                className="inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Wifi className="w-5 h-5" />
                Enroll Now
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#details"
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-semibold text-lg px-8 py-4 rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                <BookOpen className="w-5 h-5" />
                Course Details
              </a>
            </div>
          </div>

          {/* Right side - Course card */}
          <div className="relative lg:order-last mt-8 lg:mt-0">
            <div className="relative">
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-white/20 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 to-amber-600/20 rounded-3xl opacity-0 transition-opacity duration-700" />
                <div className="relative space-y-6">
                  {/* Card header */}
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      Live Session
                    </span>
                    <span className="text-white font-bold text-xl">AI+</span>
                  </div>

                  {/* Course image */}
                  <div className="rounded-xl overflow-hidden">
                    <Image
                      src="/images/ai-manager-workplace.png"
                      alt="AI+ Manager workplace"
                      width={1408}
                      height={768}
                      className="w-full h-auto object-cover"
                    />
                  </div>

                  {/* Stats */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-white/90">
                      <span className="text-sm">Total Sections</span>
                      <span className="font-semibold">0</span>
                    </div>
                    <div className="flex items-center justify-between text-white/90">
                      <span className="text-sm">Total Units</span>
                      <span className="font-semibold">0</span>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                      Expert-Led
                    </span>
                    <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                      Popular
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KeyFeaturesSection() {
  const features = [
    {
      icon: Lightbulb,
      title: "SME-Specific Solutions",
      description: "Practical AI tools that work with limited resources",
    },
    {
      icon: Clock,
      title: "Quick Implementation",
      description: "See results in 30 days with our proven framework",
    },
    {
      icon: DollarSign,
      title: "Cost-Effective AI",
      description: "Affordable AI solutions with clear ROI",
    },
    {
      icon: HeartHandshake,
      title: "Local Support",
      description: "Singapore-based support and networking",
    },
  ];

  return (
    <div className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Key Features
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Everything you need to master AI in your field
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border bg-white text-gray-900 shadow-sm group hover:shadow-xl transition-all duration-300"
            >
              <div className="p-6 sm:p-8">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-amber-600 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-base text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WhatYouLearnSection() {
  const learningItems = [
    "Understand AI capabilities from a leadership perspective",
    "Experience AI-enhanced strategic thinking for complex policy decisions",
    "Leading AI Adoption in Your Department",
    "Leverage AI for competitive advantage",
  ];

  return (
    <div className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What You&apos;ll Learn
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Master the essential skills and knowledge
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {learningItems.map((item) => (
            <div
              key={item}
              className="flex items-start space-x-4 p-4 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700 text-base">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WhoShouldAttendSection() {
  const audiences = [
    { title: "Civil Service Leaders", icon: Users },
    { title: "Department Heads", icon: Layers },
    { title: "Senior Managers", icon: Award },
  ];

  return (
    <div className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Who Should Attend
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            This course is designed for
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {audiences.map((audience) => (
            <div
              key={audience.title}
              className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                <audience.icon className="w-5 h-5 text-white" />
              </div>
              <span className="font-medium text-gray-900">
                {audience.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        '"Revenue up 45% in 3 months. AI helped my small restaurant compete with chains."',
      name: "Peter Tan",
      role: "F&B Business Owner",
      initial: "P",
    },
    {
      quote:
        '"Inventory costs down 30%, online sales up 200%. Best investment for my business."',
      name: "Grace Lim",
      role: "Retail Shop Owner",
      initial: "G",
    },
    {
      quote:
        '"Customer service automated, team focused on growth. Game-changing for SMEs."',
      name: "Ahmad Rahman",
      role: "Service Company Director",
      initial: "A",
    },
  ];

  return (
    <div className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Success stories from course graduates
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="flex mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">{testimonial.quote}</p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-amber-600 rounded-full mr-4 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {testimonial.initial}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CTASection() {
  return (
    <div className="py-16 sm:py-24 bg-gradient-to-br from-slate-900 via-orange-900 to-amber-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
          Leading AI Adoption & Transformation
        </h2>
        <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10">
          Become AI leader and build AI-Ready Teams.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#enroll"
            className="inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Enroll Now
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-semibold text-lg px-8 py-4 rounded-xl hover:bg-white/10 transition-all duration-300"
          >
            Join Now
          </a>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <Image
              src="/images/ai-plus-logo.png"
              alt="AI Plus"
              width={160}
              height={40}
              className="h-10 w-auto mb-6"
            />
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering businesses with AI education and practical solutions.
            </p>
            <div className="flex space-x-3">
              {["LinkedIn", "Facebook", "Twitter", "Instagram", "YouTube"].map(
                (name, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                    aria-label={name}
                  >
                    <ExternalLink className="w-4 h-4 text-gray-300" />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Learning */}
          <div>
            <h3 className="font-semibold text-white mb-4">Learning</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/courses"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  AI Courses
                </a>
              </li>
              <li>
                <a
                  href="/for-business"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Corporate Training
                </a>
              </li>
              <li>
                <a
                  href="/insights"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  AI Insights
                </a>
              </li>
            </ul>
          </div>

          {/* Business Growth */}
          <div>
            <h3 className="font-semibold text-white mb-4">Business Growth</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/partners"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Partner Program
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  AI Insights & Guides
                </a>
              </li>
              <li>
                <a
                  href="/why-ai-plus"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Why AI Plus?
                </a>
              </li>
            </ul>
          </div>

          {/* Stay Connected */}
          <div>
            <h3 className="font-semibold text-white mb-4">Stay Connected</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:contact@aiplus.pro"
                  className="text-gray-400 hover:text-white transition-colors text-sm inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  contact@aiplus.pro
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Partner logos */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-center gap-8 mb-8">
            <Image
              src="/images/igroup-logo.png"
              alt="iGroup Logo"
              width={120}
              height={40}
              className="h-12 w-auto object-contain opacity-70"
            />
            <Image
              src="/images/aiplus-labs-logo.png"
              alt="AI+ Labs Logo"
              width={120}
              height={50}
              className="h-16 w-auto object-contain opacity-70"
            />
          </div>
          <p className="text-center text-gray-500 text-xs mb-2">
            AI+ Labs is a joint venture between Straits AI Group and iGroup
          </p>
          <p className="text-center text-gray-500 text-xs mb-4">
            &copy; 2025 AI PLUS LABS PTE LTD. All rights reserved
          </p>
          <div className="flex justify-center space-x-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <KeyFeaturesSection />
        <WhatYouLearnSection />
        <WhoShouldAttendSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
