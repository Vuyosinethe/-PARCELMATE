import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import {
  Package,
  Clock,
  Shield,
  ShoppingCart,
  BookOpen,
  Heart,
  MessageCircle,
  ArrowRight,
  CheckCircle,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="relative overflow-hidden bg-gradient-to-br from-background via-primary/5 to-primary/10">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container-enhanced section-padding relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10 fade-in">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary border border-primary/20">
                  <CheckCircle className="h-4 w-4" />
                  Trusted by 500+ students
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold text-balance leading-tight">
                  Never miss a{" "}
                  <span className="text-gradient bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                    delivery
                  </span>{" "}
                  again.
                </h1>
                <p className="text-xl lg:text-2xl text-muted-foreground text-pretty leading-relaxed max-w-xl">
                  Convenient parcel & grocery delivery for students in Braamfontein & Parktown.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                <Button
                  size="lg"
                  asChild
                  className="text-lg px-10 py-7 hover-lift shadow-lg bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
                >
                  <a href="https://wa.me/27123456789" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-3 h-6 w-6" />
                    Order Now via WhatsApp
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="text-lg px-10 py-7 hover-lift bg-background/80 backdrop-blur-sm border-2"
                >
                  <a href="#how-it-works">Learn How It Works</a>
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Happy Students</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">R35</div>
                  <div className="text-sm text-muted-foreground">Flat Fee</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">5pm+</div>
                  <div className="text-sm text-muted-foreground">Evening Delivery</div>
                </div>
              </div>
            </div>

            <div className="relative slide-up">
              <div className="aspect-square bg-gradient-to-br from-primary/20 via-primary/10 to-primary/5 rounded-3xl flex items-center justify-center shadow-2xl border border-primary/10">
                <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8 p-6 sm:p-8 lg:p-12 w-full max-w-lg">
                  <div className="group card-enhanced p-6 sm:p-8 lg:p-10 hover-lift bg-gradient-to-br from-background to-background/80 shadow-lg flex flex-col items-center text-center">
                    <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-4 sm:mb-5 lg:mb-6 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <Package className="h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 text-primary" />
                    </div>
                    <h3 className="font-semibold text-base sm:text-lg leading-tight">Parcels</h3>
                  </div>
                  <div className="group card-enhanced p-6 sm:p-8 lg:p-10 hover-lift bg-gradient-to-br from-background to-background/80 shadow-lg flex flex-col items-center text-center">
                    <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-4 sm:mb-5 lg:mb-6 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <ShoppingCart className="h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 text-primary" />
                    </div>
                    <h3 className="font-semibold text-base sm:text-lg leading-tight">Groceries</h3>
                  </div>
                  <div className="group card-enhanced p-6 sm:p-8 lg:p-10 hover-lift bg-gradient-to-br from-background to-background/80 shadow-lg flex flex-col items-center text-center">
                    <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-4 sm:mb-5 lg:mb-6 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <BookOpen className="h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 text-primary" />
                    </div>
                    <h3 className="font-semibold text-base sm:text-lg leading-tight">Study Items</h3>
                  </div>
                  <div className="group card-enhanced p-6 sm:p-8 lg:p-10 hover-lift bg-gradient-to-br from-background to-background/80 shadow-lg flex flex-col items-center text-center">
                    <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center mb-4 sm:mb-5 lg:mb-6 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                      <Heart className="h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 text-primary" />
                    </div>
                    <h3 className="font-semibold text-sm sm:text-base lg:text-lg leading-tight">
                      Lifestyle
                      <br className="sm:hidden" /> Essentials
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-muted/30 to-background">
        <div className="container-enhanced">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-destructive/10 rounded-full text-sm font-medium text-destructive border border-destructive/20">
                  Common Student Problems
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-balance">
                  We understand <span className="text-primary">student life</span>
                </h2>
                <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                  As students ourselves, we know the daily challenges you face with deliveries:
                </p>
              </div>

              <div className="text-center py-6">
                <p className="text-2xl font-bold text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Sound familiar?
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-destructive/5 border border-destructive/10">
                  <div className="w-3 h-3 bg-destructive rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-muted-foreground font-medium">Missed deliveries while in class</p>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-destructive/5 border border-destructive/10">
                  <div className="w-3 h-3 bg-destructive rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-muted-foreground font-medium">Groceries arriving when you're not around</p>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-destructive/5 border border-destructive/10">
                  <div className="w-3 h-3 bg-destructive rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-muted-foreground font-medium">Time wasted waiting for couriers</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary border border-primary/20 mb-4">
                  Our Solution
                </div>
                <h3 className="text-2xl font-bold">How ParcelMate Solves This</h3>
              </div>

              <Card className="hover-lift group bg-gradient-to-br from-background to-primary/5 border-primary/20 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Shield className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold">Secure Storage</h3>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Your packages are safely stored until you're ready to receive them.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift group bg-gradient-to-br from-background to-primary/5 border-primary/20 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Clock className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold">Evening Doorstep Delivery</h3>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    We deliver to your door after 5pm when you're available.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift group bg-gradient-to-br from-background to-primary/5 border-primary/20 shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Package className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold">Flat R35 Fee</h3>
                  </div>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Simple, transparent pricing with no hidden costs.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section-padding bg-gradient-to-b from-background to-muted/20">
        <div className="container-enhanced">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary border border-primary/20 mb-6">
              Simple Process
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-balance">How It Works</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Four simple steps to never miss a delivery again
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="text-center space-y-6 fade-in group">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-3xl flex items-center justify-center mx-auto hover-lift shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <span className="text-3xl font-bold text-primary-foreground">1</span>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary/20 rounded-full animate-pulse"></div>
              </div>
              <h3 className="text-xl font-semibold">Order Online</h3>
              <p className="text-muted-foreground text-pretty leading-relaxed">
                Order from your favourite store or website as usual
              </p>
            </div>

            <div className="text-center space-y-6 fade-in group">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-3xl flex items-center justify-center mx-auto hover-lift shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <span className="text-3xl font-bold text-primary-foreground">2</span>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary/20 rounded-full animate-pulse"></div>
              </div>
              <h3 className="text-xl font-semibold">Use Our Address</h3>
              <p className="text-muted-foreground text-pretty leading-relaxed">
                Ship to: StoreSmart, Empire & Hillside, Parktown, JHB
              </p>
            </div>

            <div className="text-center space-y-6 fade-in group">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-3xl flex items-center justify-center mx-auto hover-lift shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <span className="text-3xl font-bold text-primary-foreground">3</span>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary/20 rounded-full animate-pulse"></div>
              </div>
              <h3 className="text-xl font-semibold">Share Tracking</h3>
              <p className="text-muted-foreground text-pretty leading-relaxed">
                Forward your tracking info to us via WhatsApp
              </p>
            </div>

            <div className="text-center space-y-6 fade-in group">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-3xl flex items-center justify-center mx-auto hover-lift shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <span className="text-3xl font-bold text-primary-foreground">4</span>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary/20 rounded-full animate-pulse"></div>
              </div>
              <h3 className="text-xl font-semibold">Evening Delivery</h3>
              <p className="text-muted-foreground text-pretty leading-relaxed">We deliver to your door after 5pm</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container-enhanced text-center relative">
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-full text-sm font-medium border border-primary-foreground/20">
                <CheckCircle className="h-4 w-4" />
                Join Our Community
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-balance">Ready to never miss a delivery again?</h2>
              <p className="text-xl text-primary-foreground/90 text-pretty max-w-2xl mx-auto">
                Join hundreds of students who trust ParcelMate with their deliveries
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="text-lg px-10 py-7 hover-lift shadow-lg bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                <a href="https://wa.me/27123456789" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-3 h-6 w-6" />
                  Contact us on WhatsApp
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
