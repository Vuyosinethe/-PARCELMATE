import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package, MapPin, MessageCircle, Clock, ShoppingCart, Smartphone, BookOpen, Heart } from "lucide-react"

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-primary/5 via-background to-primary/10">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <Package className="h-4 w-4" />
              Simple Process
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance">
              How to Use Our{" "}
              <span className="text-primary bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                Service
              </span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-2xl mx-auto">
              Simple, reliable delivery service designed around your student schedule. Get your packages delivered when
              you're actually home.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto space-y-20">
            {/* Step 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-lg">
                    <ShoppingCart className="h-8 w-8 text-white" />
                  </div>
                  <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">Step 1</div>
                </div>
                <h3 className="text-3xl font-bold text-balance">Order from Your Favourite Store</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Shop online as you normally would from any website or store. Whether it's clothing, electronics,
                  books, or groceries - we handle it all with care.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 bg-muted/50 px-3 py-2 rounded-lg text-sm">
                    <Package className="h-4 w-4 text-primary" />
                    <span>All package types</span>
                  </div>
                  <div className="flex items-center gap-2 bg-muted/50 px-3 py-2 rounded-lg text-sm">
                    <ShoppingCart className="h-4 w-4 text-primary" />
                    <span>Any online store</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl p-8 border border-primary/20">
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <ShoppingCart className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">Online Shopping</span>
                    </div>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Electronics</span>
                        <span>✓</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Clothing</span>
                        <span>✓</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Books & Study Materials</span>
                        <span>✓</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative lg:order-1">
                <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl p-8 border border-primary/20">
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <MapPin className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">Secure Collection Point</span>
                    </div>
                    <div className="text-sm space-y-1">
                      <p className="font-medium text-primary">Delivery Address:</p>
                      <p className="text-muted-foreground">
                        StoreSmart, Cnr Empire & Hillside Road
                        <br />
                        Parktown, Johannesburg 2193
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6 lg:order-2">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-lg">
                    <MapPin className="h-8 w-8 text-white" />
                  </div>
                  <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">Step 2</div>
                </div>
                <h3 className="text-3xl font-bold text-balance">Use Our Secure Address</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Instead of your home address, use our secure collection point for delivery. Your packages are safe
                  with us until we deliver them to you.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 bg-muted/50 px-3 py-2 rounded-lg text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>Secure location</span>
                  </div>
                  <div className="flex items-center gap-2 bg-muted/50 px-3 py-2 rounded-lg text-sm">
                    <Package className="h-4 w-4 text-primary" />
                    <span>Safe storage</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-lg">
                    <Smartphone className="h-8 w-8 text-white" />
                  </div>
                  <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">Step 3</div>
                </div>
                <h3 className="text-3xl font-bold text-balance">Forward Your Tracking Info</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Once you receive your tracking number, simply forward it to us via WhatsApp. We'll monitor your
                  package and notify you when it arrives.
                </p>
                <Button size="lg" asChild className="w-fit">
                  <a href="https://wa.me/27123456789" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Send via WhatsApp
                  </a>
                </Button>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-8 border border-green-200">
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <MessageCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <span className="font-medium">WhatsApp Integration</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <p>📱 078 219 6789</p>
                      <p className="mt-2">Just forward your tracking number and we'll handle the rest!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative lg:order-1">
                <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl p-8 border border-primary/20">
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Clock className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">Evening Delivery</span>
                    </div>
                    <div className="text-sm space-y-2">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-primary" />
                        <span>After 5pm daily</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Package className="h-3 w-3 text-primary" />
                        <span>Direct to your door</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6 lg:order-2">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-lg">
                    <Clock className="h-8 w-8 text-white" />
                  </div>
                  <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">Step 4</div>
                </div>
                <h3 className="text-3xl font-bold text-balance">Evening Doorstep Delivery</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We deliver your package directly to your door after 5pm when you're available. No more missed
                  deliveries or waiting around all day.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center gap-2 bg-muted/50 px-3 py-2 rounded-lg text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>After 5pm delivery</span>
                  </div>
                  <div className="flex items-center gap-2 bg-muted/50 px-3 py-2 rounded-lg text-sm">
                    <Package className="h-4 w-4 text-primary" />
                    <span>Direct to door</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-muted/30 to-muted/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Package className="h-4 w-4" />
                What We Handle
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Everything You Need Delivered</h2>
              <p className="text-xl text-muted-foreground text-pretty">
                From parcels to groceries, study materials to lifestyle essentials
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-0 shadow-sm hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Package className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Parcels</h3>
                  <p className="text-sm text-muted-foreground">Online shopping, electronics, clothing, and more</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <ShoppingCart className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Groceries</h3>
                  <p className="text-sm text-muted-foreground">Fresh and non-perishable items handled with care</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <BookOpen className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Study Items</h3>
                  <p className="text-sm text-muted-foreground">Books, stationery, and academic materials</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Lifestyle Essentials</h3>
                  <p className="text-sm text-muted-foreground">Personal care, health, and daily essentials</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">Ready to get started?</h2>
            <p className="text-xl text-primary-foreground/90 text-pretty">
              Contact us on WhatsApp to set up your first delivery for just R35
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6 shadow-lg">
                <a href="https://wa.me/27123456789" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Get Started on WhatsApp
                </a>
              </Button>
              <div className="text-primary-foreground/80 text-sm">📱 078 219 6789</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
