import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Heart, Shield, Zap } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <Image
                  src="/logo.jpeg"
                  alt="ParcelMate Logo"
                  width={300}
                  height={200}
                  className="w-64 h-auto sm:w-80 lg:w-96 object-contain drop-shadow-lg"
                  priority
                />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance">
              About <span className="text-primary">ParcelMate</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              ParcelMate is a student-run service powered by DashBite, designed to make student life easier. We
              understand the frustration of missed deliveries and built a reliable solution around your schedule.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Our Values</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              What drives us to serve the student community better
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card>
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Reliability</h3>
                <p className="text-muted-foreground text-pretty">
                  You can count on us to handle your packages with care and deliver on time, every time.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Convenience</h3>
                <p className="text-muted-foreground text-pretty">
                  We work around your schedule, not the other way around. Evening deliveries when you're available.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Student-First</h3>
                <p className="text-muted-foreground text-pretty">
                  Built by students, for students. We understand your unique challenges and needs.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Community</h3>
                <p className="text-muted-foreground text-pretty">
                  We're part of the campus community, supporting fellow students in their academic journey.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl sm:text-4xl font-bold text-balance">Our Story</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    ParcelMate was born out of frustration. As students ourselves, we constantly dealt with missed
                    deliveries, packages left with neighbors we didn't know, and the endless cycle of rescheduling
                    delivery attempts.
                  </p>
                  <p>
                    We realized that the traditional delivery system wasn't built for student life. Classes, study
                    sessions, and unpredictable schedules meant we were rarely home during standard delivery hours.
                  </p>
                  <p>
                    That's when we decided to create a solution by students, for students. ParcelMate bridges the gap
                    between your busy academic life and the convenience of online shopping.
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <Users className="h-12 w-12 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold">Student-Run</h3>
                    <p className="text-muted-foreground px-8">By students, for students</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Powered by DashBite */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-balance">Powered by DashBite</h2>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              ParcelMate operates under the DashBite umbrella, ensuring professional service standards while maintaining
              our student-focused approach. This partnership allows us to provide reliable delivery services you can
              trust.
            </p>
            <div className="flex justify-center">
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold">Professional Standards</h3>
                      <p className="text-sm text-muted-foreground">Reliable service</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
