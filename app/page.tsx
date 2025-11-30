"use client"
import { ThemeToggle } from "@/components/theme-toggle"
import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { MapPin, ChevronUp, Play } from "lucide-react"
import { useState, useEffect } from "react"
import ChatBot from "@/components/chatbot"

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Navbar background change
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }

      // Back to top button visibility
      if (window.scrollY > 20) {
        setShowBackToTop(true)
      } else {
        setShowBackToTop(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [showMobileMenu])

  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault()
    setShowMobileMenu(false) // Close mobile menu if open

    const targetElement = document.getElementById(targetId.replace("#", ""))
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  const [showVideo, setShowVideo] = useState(false)

  const playVideo = () => {
    setShowVideo(true)
  }

  const closeVideo = () => {
    setShowVideo(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-amber-50/30 to-orange-50/20 dark:from-gray-900 dark:via-green-900/20 dark:to-amber-900/10">
      {/* Sticky Header */}
      <header
        className={`sticky top-0 z-50 py-4 px-6 md:px-12 backdrop-blur-md dark:border-green-800/30 shadow-sm transition-all duration-300 ${isScrolled
          ? "bg-gradient-to-r from-green-100/60 via-amber-100/40 to-orange-100/30 dark:bg-gradient-to-r dark:from-green-900/40 dark:via-amber-900/20 dark:to-orange-900/20"
          : "bg-gradient-to-r from-green-100/60 via-amber-100/40 to-orange-100/30 dark:bg-gradient-to-r dark:from-green-900/40 dark:via-amber-900/20 dark:to-orange-900/20"
          }`}
      >
        <div className="flex items-center justify-between">
          <Link href="#home" onClick={(e) => handleNavClick(e, "#home")} className="flex items-center space-x-3 cursor-pointer group">
            <Image src="/logo.png" alt="Yamato Seika Logo" width={56} height={56} className="rounded-full group-hover:scale-105 transition-transform duration-200" />
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-green-500 via-yellow-300 to-red-500 bg-clip-text text-transparent drop-shadow-lg flex items-center gap-1 transition-transform duration-300 group-hover:scale-105">
                🥕 大和青果
              </span>
              <span className="text-xs text-gray-600 dark:text-gray-400 tracking-wide">YAMATO SEIKA</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="text-sm font-bold text-gray-700 dark:text-gray-300 transition-colors tracking-wide relative group drop-shadow hover:scale-105"
            >
              <span className="block flex items-center gap-1">🏠 ホーム</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">Home</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-green-400 via-amber-400 to-orange-400 transition-all duration-300 group-hover:w-full rounded"></span>
            </Link>
            <Link
              href="#products"
              onClick={(e) => handleNavClick(e, "#products")}
              className="text-sm font-bold text-gray-700 dark:text-gray-300 transition-colors tracking-wide relative group drop-shadow hover:scale-105"
            >
              <span className="block flex items-center gap-1">🍎 商品</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">Products</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 transition-all duration-300 group-hover:w-full rounded"></span>
            </Link>
            <Link
              href="#about"
              onClick={(e) => handleNavClick(e, "#about")}
              className="text-sm font-bold text-gray-700 dark:text-gray-300 transition-colors tracking-wide relative group drop-shadow hover:scale-105"
            >
              <span className="block flex items-center gap-1">🥦 私たちについて</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">About</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-green-400 via-emerald-400 to-lime-400 transition-all duration-300 group-hover:w-full rounded"></span>
            </Link>
            <Link
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="text-sm font-bold text-gray-700 dark:text-gray-300 transition-colors tracking-wide relative group drop-shadow hover:scale-105"
            >
              <span className="block flex items-center gap-1">✉️ お問い合わせ</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">Contact</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-400 via-amber-400 to-green-400 transition-all duration-300 group-hover:w-full rounded"></span>
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden p-2 text-gray-700 dark:text-gray-300 relative z-50"
            aria-label="Toggle mobile menu"
          >
            <svg
              className={`h-6 w-6 transition-transform duration-300 ${showMobileMenu ? "rotate-90" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {showMobileMenu ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <ThemeToggle />
        </div>
      </header>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowMobileMenu(false)} />

          {/* Menu Content */}
          <div className="fixed top-0 right-0 h-full w-64 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-l border-green-100 dark:border-green-800/30 shadow-xl">
            <div className="px-6 py-20 space-y-6">
              <Link
                href="#home"
                onClick={(e) => handleNavClick(e, "#home")}
                className="block text-lg font-medium text-gray-700 dark:text-gray-300 hover:text-orange-600 transition-colors tracking-wide py-2"
              >
                <span className="block">ホーム</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">Home</span>
              </Link>
              <Link
                href="#products"
                onClick={(e) => handleNavClick(e, "#products")}
                className="block text-lg font-medium text-gray-700 dark:text-gray-300 hover:text-amber-600 transition-colors tracking-wide py-2"
              >
                <span className="block">商品</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">Products</span>
              </Link>
              <Link
                href="#about"
                onClick={(e) => handleNavClick(e, "#about")}
                className="block text-lg font-medium text-gray-700 dark:text-gray-300 hover:text-red-600 transition-colors tracking-wide py-2"
              >
                <span className="block">私たちについて</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">About</span>
              </Link>
              <Link
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="block text-lg font-medium text-gray-700 dark:text-gray-300 hover:text-green-600 transition-colors tracking-wide py-2"
              >
                <span className="block">お問い合わせ</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">Contact</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section
        id="home"
        className="py-20 md:py-32 px-6 md:px-12 bg-gradient-to-r from-green-100/60 via-amber-100/40 to-orange-100/30 dark:from-green-900/40 dark:via-amber-900/20 dark:to-orange-900/20 relative overflow-hidden"
      >
        {/* Animated Fruits and Vegetables */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Apple */}
          <div className="absolute top-20 left-10 animate-float" style={{ animationDelay: '0s' }}>
            <div className="w-8 h-8 bg-red-500 rounded-full shadow-lg relative hover:shadow-xl transition-shadow duration-300">
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-green-600 rounded-full"></div>
            </div>
          </div>

          {/* Orange */}
          <div className="absolute top-32 right-20 animate-bounce-slow" style={{ animationDelay: '1s' }}>
            <div className="w-6 h-6 bg-orange-500 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300"></div>
          </div>

          {/* Banana */}
          <div className="absolute top-40 left-1/4 animate-float" style={{ animationDelay: '2s' }}>
            <div className="w-10 h-6 bg-yellow-400 rounded-full shadow-lg transform rotate-12 hover:shadow-xl transition-shadow duration-300 relative">
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-600 rounded-full"></div>
            </div>
          </div>

          {/* Strawberry */}
          <div className="absolute top-12 right-1/3 animate-wiggle" style={{ animationDelay: '0.5s' }}>
            <div className="w-5 h-6 bg-red-600 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 relative">
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-600 rounded-full"></div>
            </div>
          </div>

          {/* Carrot */}
          <div className="absolute bottom-20 left-1/3 animate-bounce-slow" style={{ animationDelay: '1.5s' }}>
            <div className="w-4 h-8 bg-orange-600 rounded-full shadow-lg transform rotate-45 hover:shadow-xl transition-shadow duration-300 relative">
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-600 rounded-full"></div>
            </div>
          </div>

          {/* Broccoli */}
          <div className="absolute bottom-32 right-10 animate-float" style={{ animationDelay: '2.5s' }}>
            <div className="w-6 h-8 bg-green-600 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 relative">
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-800 rounded-full"></div>
            </div>
          </div>

          {/* Tomato */}
          <div className="absolute top-1/2 left-16 animate-wiggle" style={{ animationDelay: '0.8s' }}>
            <div className="w-7 h-7 bg-red-500 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 relative">
              <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-green-600 rounded-full"></div>
            </div>
          </div>

          {/* Lemon */}
          <div className="absolute top-1/3 right-8 animate-bounce-slow" style={{ animationDelay: '1.8s' }}>
            <div className="w-5 h-5 bg-yellow-300 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300"></div>
          </div>



          {/* Bell Pepper */}
          <div className="absolute bottom-40 left-20 animate-wiggle" style={{ animationDelay: '0.3s' }}>
            <div className="w-6 h-8 bg-green-500 rounded-full shadow-lg transform rotate-12 hover:shadow-xl transition-shadow duration-300"></div>
          </div>

          {/* Fruit & Vegetable Emojis */}
          <div className="absolute top-10 right-10 text-3xl animate-float" style={{ animationDelay: '0.2s' }}>🍎</div>
          <div className="absolute top-16 left-20 text-2xl animate-bounce-slow" style={{ animationDelay: '0.7s' }}>🍊</div>
          <div className="absolute top-28 right-1/4 text-3xl animate-wiggle" style={{ animationDelay: '1.1s' }}>🍌</div>
          <div className="absolute top-12 left-1/3 text-2xl animate-float" style={{ animationDelay: '1.6s' }}>🍓</div>
          <div className="absolute bottom-16 right-1/4 text-3xl animate-bounce-slow" style={{ animationDelay: '0.4s' }}>🥕</div>
          <div className="absolute bottom-24 left-16 text-2xl animate-wiggle" style={{ animationDelay: '1.3s' }}>🥦</div>
          <div className="absolute top-1/2 right-12 text-3xl animate-float" style={{ animationDelay: '0.9s' }}>🍅</div>
          <div className="absolute bottom-32 right-1/3 text-2xl animate-bounce-slow" style={{ animationDelay: '1.8s' }}>🍋</div>
          <div className="absolute top-36 left-12 text-3xl animate-wiggle" style={{ animationDelay: '0.6s' }}>🍇</div>
          <div className="absolute bottom-12 left-1/4 text-2xl animate-float" style={{ animationDelay: '1.4s' }}>🫑</div>
          <div className="absolute top-20 right-16 text-3xl animate-bounce-slow" style={{ animationDelay: '0.8s' }}>🥒</div>
          <div className="absolute bottom-28 right-8 text-2xl animate-wiggle" style={{ animationDelay: '1.7s' }}>🍑</div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8">
            <h1 className="text-2xl md:text-5xl lg:text-8xl font-bold text-gray-900 dark:text-white leading-tight tracking-tight mb-4">
              新鮮な野菜と果物
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-6">
              大地の恵みをそのままに。こだわりの有機野菜と果物を毎日お届けします。
            </p>
            <div className="text-lg md:text-xl text-orange-600 dark:text-orange-400 font-medium mb-8">
              Nature's finest — delivered fresh every day with <span className="font-bold text-red-600 dark:text-red-400">care and dedication</span>
            </div>

            {/* Recommendation Section */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-green-100 dark:border-green-800/30 max-w-3xl mx-auto transition-all duration-300 hover:brightness-100 hover:shadow-none hover:bg-white/80 dark:hover:brightness-100 dark:hover:shadow-none dark:hover:bg-gray-800/80">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">推薦コメント</h3>
              <div className="text-left space-y-4">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  野菜の目利きは安心してお任せ下さい.市場に精通するベテラン社員が目利きし、野菜を選びます。市場とのつながりで常に厳選した野菜を仕入れることが可能です。
                  さらに各産地の生産者様にも精通し,一般的な野菜 だけでなく、伝統野菜や促成栽培の野菜、輸入野菜など、あらゆる野菜の仕入れに精通しています。
                </p>
                <div className="text-right">
                  <span className="text-green-600 dark:text-green-400 font-semibold">— YAMATO SEIKA 中野本店</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fresh Fruits & Vegetables Emoji Section */}
      <section className="py-16 px-6 md:px-12 bg-gradient-to-r from-green-50/80 via-yellow-50/60 to-orange-50/80 dark:from-green-900/20 dark:via-yellow-900/10 dark:to-orange-900/10 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Fresh Fruits & Vegetables
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Discover our colorful selection of fresh produce
          </p>

          {/* Animated Fruit & Vegetable Emojis */}
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6 md:gap-8 max-w-5xl mx-auto">
            {/* Fruits */}
            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-float" style={{ animationDelay: '0s' }}>🍎</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Apple</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-bounce-slow" style={{ animationDelay: '0.5s' }}>🍊</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Orange</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-float" style={{ animationDelay: '1s' }}>🍌</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Banana</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-wiggle" style={{ animationDelay: '1.5s' }}>🍓</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Strawberry</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-bounce-slow" style={{ animationDelay: '2s' }}>🍇</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Grapes</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-float" style={{ animationDelay: '2.5s' }}>🍋</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Lemon</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-wiggle" style={{ animationDelay: '3s' }}>🍑</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Peach</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-bounce-slow" style={{ animationDelay: '3.5s' }}>🥝</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Kiwi</p>
            </div>

            {/* Vegetables */}
            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-float" style={{ animationDelay: '0.2s' }}>🥕</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Carrot</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-bounce-slow" style={{ animationDelay: '0.7s' }}>🥦</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Broccoli</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-wiggle" style={{ animationDelay: '1.2s' }}>🍅</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Tomato</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-float" style={{ animationDelay: '1.7s' }}>🥬</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Lettuce</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-bounce-slow" style={{ animationDelay: '2.2s' }}>🫑</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Bell Pepper</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-wiggle" style={{ animationDelay: '2.7s' }}>🥒</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Cucumber</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-float" style={{ animationDelay: '3.2s' }}>🧅</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Onion</p>
            </div>

            <div className="group cursor-pointer transform hover:scale-110 transition-all duration-300">
              <div className="text-4xl md:text-5xl animate-bounce-slow" style={{ animationDelay: '3.7s' }}>🥔</div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Potato</p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-12">
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
              Fresh from the farm to your table! 🌱
            </p>
            <div className="flex justify-center space-x-4 text-2xl">
              <span className="animate-bounce" style={{ animationDelay: '0s' }}>🌱</span>
              <span className="animate-bounce" style={{ animationDelay: '0.3s' }}>🌿</span>
              <span className="animate-bounce" style={{ animationDelay: '0.6s' }}>🍃</span>
              <span className="animate-bounce" style={{ animationDelay: '0.9s' }}>🌱</span>
            </div>
          </div>
        </div>
      </section>

      {/* Image Grid Section */}
      <section
        id="products"
        className="px-6 md:px-12 pb-20 bg-gradient-to-b from-transparent to-green-50/50 dark:to-green-900/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">店舗紹介</h2>
            <p className="text-gray-600 dark:text-gray-400">Store Gallery</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Row 1 */}
            <div className="aspect-square overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-all duration-300 group border-2 border-amber-200 hover:border-orange-300">
              <Image
                src="/store-exterior.jpg"
                alt="大和青果の店舗外観"
                width={400}
                height={400}
                className="w-full h-full object-cover hover:scale-105 hover:brightness-110 transition-all duration-500 hover:grayscale-0"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group relative border-2 border-orange-200 hover:border-red-300">
              <Image
                src="/store-interior.jpg"
                alt="店内の様子"
                width={400}
                height={400}
                className="w-full h-full object-cover hover:scale-105 hover:brightness-110 transition-all duration-500 hover:grayscale-0"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border-2 border-green-200 hover:border-amber-300">
              <Image
                src="/fresh-produce.jpg"
                alt="新鮮な果物"
                width={400}
                height={400}
                className="w-full h-full object-cover hover:scale-105 hover:brightness-110 transition-all duration-500 hover:grayscale-0"
              />
            </div>

            {/* Row 2 */}
            <div className="aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group relative border-2 border-lime-200 hover:border-green-300">
              <Image
                src="/vegetables-display.jpg"
                alt="野菜コーナー"
                width={400}
                height={400}
                className="w-full h-full object-cover hover:scale-105 hover:brightness-110 transition-all duration-500 hover:grayscale-0"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group relative border-2 border-amber-200 hover:border-orange-300">
              <Image
                src="/staff-member.jpg"
                alt="スタッフ"
                width={400}
                height={400}
                className="w-full h-full object-cover hover:scale-105 hover:brightness-110 transition-all duration-500 hover:grayscale-0"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group relative border-2 border-orange-200 hover:border-red-300">
              <Image
                src="/checkout-counter.jpg"
                alt="レジカウンター"
                width={400}
                height={400}
                className="w-full h-full object-cover hover:scale-105 hover:brightness-110 transition-all duration-500 hover:grayscale-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 px-6 md:px-12 bg-gradient-to-r from-green-50/80 via-emerald-50/60 to-teal-50/80 dark:from-gray-900/80 dark:via-green-900/30 dark:to-emerald-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">店舗紹介動画</h2>
            <p className="text-gray-600 dark:text-gray-400">Store Introduction Video</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Video Container */}
            <div className="relative group cursor-pointer" onClick={playVideo}>
              <div className="relative overflow-hidden rounded-lg shadow-xl">
                <Image
                  src="/store-exterior.jpg"
                  alt="店舗紹介動画のサムネイル"
                  width={600}
                  height={400}
                  className="w-full h-64 md:h-80 object-cover transition-all duration-300 group-hover:scale-105"
                />

                {/* Animated Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Pulsing Ring Animation */}
                    <div className="absolute inset-0 w-20 h-20 bg-red-500 rounded-full animate-ping opacity-75"></div>
                    <div className="absolute inset-0 w-20 h-20 bg-red-500 rounded-full animate-pulse"></div>

                    {/* Main Play Button */}
                    <div className="relative w-20 h-20 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors duration-300 group-hover:scale-110">
                      {/* Play Triangle */}
                      <div className="ml-1">
                        <Play className="w-8 h-8 text-white fill-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Video Duration Badge */}
                <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">2:30</div>
              </div>
            </div>

            {/* Video Description */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">大和青果の日常をご覧ください</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">Experience Our Daily Operations</p>
              </div>

              <div className="space-y-4">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  毎朝早くから始まる新鮮な野菜と果物の仕入れから、お客様への丁寧な接客まで、
                  大和青果の一日の流れをご紹介します。
                </p>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  品質へのこだわりと、地域の皆様への想いが込められた私たちの日常をぜひご覧ください。
                </p>
              </div>

              {/* Video Features */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">新鮮な仕入れ</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">丁寧な接客</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">品質管理</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">地域密着</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl mx-4">
            {/* Close Button */}
            <button
              onClick={closeVideo}
              className="absolute -top-12 right-0 z-10 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
              aria-label="Close video"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Video Player */}
            <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
              <video
                src="/video.MP4"
                controls
                autoPlay
                className="w-full h-full object-contain"
                onEnded={closeVideo}
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}

      {/* About Section */}
      <section
        id="about"
        className="py-20 px-6 md:px-12 bg-gradient-to-r from-green-100/80 via-emerald-100/60 to-teal-100/80 dark:from-gray-900/90 dark:via-green-900/40 dark:to-emerald-900/40"
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">
              私たちの物語
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">Our Story</p>
          </div>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
            私たちは、ただの青果店ではありません。お客様が気軽に立ち寄れる、地域の「食」と「人」をつなぐ場所でありたいと願っています。初めての方も、いつも来てくださる方も、笑顔と新鮮さでお迎えいたします。
          </p>
          <p className="text-base md:text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto">
            すべての野菜と果物は慎重に選別され、最も新鮮で栄養価の高い商品のみがお客様の食卓に届くよう心がけています。
          </p>
          <div className="mt-12">
            <div className="flex flex-col md:flex-row items-center gap-8 max-w-4xl mx-auto">
              <div className="flex-1 text-left">
                <h4 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">店主からのメッセージ</h4>
                <p className="text-gray-600 dark:text-gray-400 mb-2">Message from the Owner</p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  お客様一人ひとりとの出会いを大切にし、新鮮で安全な野菜と果物をお届けすることが私たちの使命です。
                  地域の皆様に愛される店舗を目指して、日々努力しております。
                </p>
              </div>
              <div className="flex-shrink-0 w-full md:w-auto">
                <div className="w-full h-80 md:w-80 md:h-80 rounded-lg md:rounded-full transition-all duration-300 overflow-hidden shadow-2xl border-4 border-white dark:border-gray-700 hover:brightness-105 hover:scale-105 hover:border-green-500">
                  <img src="/owner.png" alt="店主の写真 - Owner Photo" className="w-full h-full object-cover object-center" />
                </div>
                <div className="text-center mt-6">
                  <h5 className="text-xl font-semibold text-gray-900 dark:text-white">店主</h5>
                  <p className="text-base text-gray-600 dark:text-gray-400">Owner</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">POUDEL SUVASH</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">ポウデル　スバシュ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-6 md:px-12 bg-gradient-to-bl from-green-50/70 via-emerald-50/50 to-teal-50/70 dark:from-green-900/20 dark:via-emerald-900/15 dark:to-teal-900/20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-2">
              お問い合わせ
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">Contact Us</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="grid md:grid-cols-1 gap-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-800 dark:to-green-700 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                    <MapPin className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">店舗所在地</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Visit Our Store</p>
                    <p className="text-gray-600 dark:text-gray-300">〒165-0026</p>
                    <p className="text-gray-600 dark:text-gray-300">東京都中野区新井５−１６−1</p>
                    <p className="text-gray-600 dark:text-gray-300">5 Chome-16-1 Arai, Nakano City, Tokyo</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-800 dark:to-green-700 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                    <svg
                      className="h-5 w-5 text-green-600 dark:text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">電話番号</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Phone Number</p>
                    <p className="text-gray-600 dark:text-gray-300">080-9876-7277</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-800 dark:to-green-700 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                    <svg
                      className="h-5 w-5 text-green-600 dark:text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">メールアドレス</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Email Address</p>
                    <p className="text-gray-600 dark:text-gray-300">yamatoseika780@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-green-200 dark:border-green-700/50">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">SNSフォロー</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Follow Us on Social Media</p>
                <div className="flex space-x-4">
                  {/* Facebook */}
                  <Link
                    href="https://www.facebook.com/share/19kH5kXW2i/?mibextid=wwXIfr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#1877F2] hover:bg-[#166FE5] rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl"
                  >
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </Link>

                  {/* Instagram */}
                  <Link
                    href="https://www.instagram.com/yamato_seikha?igsh=MWJuOThwc2tvbTFzNw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] hover:from-[#7B2CBF] hover:via-[#E91E63] hover:to-[#FF6B35] rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      className="h-6 w-6 text-white"
                    >
                      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5zm4.25 3.25a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm5.25.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
                    </svg>
                  </Link>

                  {/* YouTube */}
                  <Link
                    href="https://youtube.com/@yamatoseika"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-[#FF0000] hover:bg-[#E60000] rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl"
                  >
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </Link>

                  {/* TikTok */}
                  <Link
                    href="https://tiktok.com/@yamatoseika"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-black hover:bg-gray-800 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl"
                  >
                    <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5.76 20.5a6.34 6.34 0 0 0 10.86-4.43V7.83a8.2 8.2 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.8-.26z" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="w-full">
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg overflow-hidden shadow-xl border border-green-100 dark:border-green-800/30">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3239.4528386071133!2d139.66497238869246!3d35.715080101866654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6018f3003af9a1f7%3A0xc075c165d6b54f1e!2z5aSn5ZKM6Z2S5p6c!5e0!3m2!1sen!2sjp!4v1751588804559!5m2!1sen!2sjp"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="大和青果の場所"
                  className="w-full h-96 md:h-[400px]"
                />
              </div>
              <div className="mt-4 text-center">
                <Link
                  href="https://maps.google.com/?q=大和青果"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-medium transition-colors"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Googleマップで開く</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 border-t border-green-200 dark:border-green-800/30 bg-gradient-to-r from-green-100/60 via-emerald-100/40 to-teal-100/60 dark:from-gray-900/80 dark:via-green-900/30 dark:to-emerald-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-3">
              <Image src="/logo.png" alt="大和青果ロゴ" width={24} height={24} className="rounded-full" />
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400 tracking-wider">大和青果</span>
                <span className="text-xs text-gray-500 dark:text-gray-500">YAMATO SEIKA</span>
              </div>
            </div>

            <nav className="flex items-center space-x-6">
              <Link
                href="#home"
                onClick={(e) => handleNavClick(e, "#home")}
                className="text-sm text-gray-500 dark:text-gray-400 hover:text-orange-600 transition-colors"
              >
                ホーム
              </Link>
              <Link
                href="#products"
                onClick={(e) => handleNavClick(e, "#products")}
                className="text-sm text-gray-500 dark:text-gray-400 hover:text-amber-600 transition-colors"
              >
                商品
              </Link>
              <Link
                href="#about"
                onClick={(e) => handleNavClick(e, "#about")}
                className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-600 transition-colors"
              >
                私たちについて
              </Link>
              <Link
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="text-sm text-gray-500 dark:text-gray-400 hover:text-green-600 transition-colors"
              >
                お問い合わせ
              </Link>
            </nav>

            <div className="flex items-center space-x-3">
              {/* Facebook */}
              <Link
                href="https://www.facebook.com/share/19kH5kXW2i/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-[#1877F2] hover:bg-[#166FE5] rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </Link>

              {/* Instagram */}
              <Link
                href="https://www.instagram.com/yamato_seikha?igsh=MWJuOThwc2tvbTFzNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737] hover:from-[#7B2CBF] hover:via-[#E91E63] hover:to-[#FF6B35] rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  className="h-6 w-6 text-white"
                >
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5zm4.25 3.25a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm5.25.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
                </svg>
              </Link>

              {/* YouTube */}
              <Link
                href="https://youtube.com/@yamatoseika"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-[#FF0000] hover:bg-[#E60000] rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </Link>

              {/* TikTok */}
              <Link
                href="https://tiktok.com/@yamatoseika"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-black hover:bg-gray-800 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
              >
                <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5.76 20.5a6.34 6.34 0 0 0 10.86-4.43V7.83a8.2 8.2 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.8-.26z" />
                </svg>
              </Link>
            </div>

            <div className="flex flex-col items-center text-sm text-gray-400 dark:text-gray-500 mt-4 space-y-1 text-center">
              <span>© {new Date().getFullYear()} 大和青果. All rights reserved.</span>
              <span className="flex items-center gap-2">
                Created by
                <a
                  href="https://www.tiktok.com/@noob_programmer4u"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 underline hover:text-pink-500 transition-colors"
                >
                  <img
                    src="/noob.jpg" // ← Paste your actual copied image URL here
                    alt="Noob Programmer"
                    className="w-5 h-5 rounded-full"
                  />
                  Noob Programmer Team
                </a>
              </span>
            </div>



          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={backToTop}
          className="fixed bottom-6 left-6 z-40 w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
          aria-label="Back to top"
        >
          <ChevronUp className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
        </button>
      )}

      {/* ChatBot */}
      <ChatBot />
    </div>
  )
}
