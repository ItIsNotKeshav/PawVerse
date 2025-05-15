"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  MapPin,
  Stethoscope,
  Scale,
  BarChart3,
  Instagram,
  Twitter,
  Facebook,
  Mail,
  Phone,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import { AnimatedSection } from "@/components/animated-section";
import { FeatureCard } from "@/components/feature-card";
import { StepCard } from "@/components/step-card";
import { TestimonialCard } from "@/components/testimonial-card";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#F0FFFF] text-[#2B6670] overflow-hidden ">
      {/* Paw print background pattern */}
      <div className="absolute inset-0 z-0 paw-pattern opacity-[0.05]" />

      <Navbar />

      <div className="relative z-10 pt-24">
        {/* Hero Section */}
        <section className="container mx-auto py-24 md:py-32 px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-block px-4 py-1 rounded-full bg-[#A0DADC]/30 text-[#2B6670] text-sm font-medium"
              >
                Animal Welfare Ecosystem
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2B6670] leading-tight"
              >
                Empowering Communities to Care for Animals
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="text-xl text-[#7AD3D1] font-medium"
              >
                Adopt. Feed. Report. Learn. Heal.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <Button className="bg-[#2B6670] hover:bg-[#2B6670]/90 text-white rounded-full px-6 py-3 h-auto text-lg shadow-md hover:shadow-lg transition-all transition-all duration-300 ease-in-out">
                  Join the Movement
                </Button>
                <Button
                  variant="outline"
                  className="border-[#58B8B2] text-[#58B8B2] hover:bg-[#58B8B2]/10 hover:text-teal-600 rounded-full px-6 py-3 h-auto text-lg transition-all duration-300 ease-in-out "
                >
                  Explore Features
                </Button>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative h-[450px] rounded-3xl overflow-hidden shadow-xl"
            >
              <Image
                src="/petsImage.png"
                alt="Happy animals and caretakers"
                fill
                className="object-cover "
              />
            </motion.div>
          </div>
        </section>

        {/* About PawVerse */}
        <section id="features" className="py-28 relative ">
          <div className="absolute inset-0 bg-gradient-to-b from-[#F0FFFF] to-[#A0DADC]/20 -z-10" />
          <div className="container mx-auto px-6">
            <AnimatedSection className="text-center mb-20" triggerOnce={false}>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2B6670] mb-6">
                About PawVerse
              </h2>
              <p className="max-w-2xl mx-auto text-[#7AD3D1] text-lg">
                A comprehensive platform designed to connect animal lovers,
                veterinarians, shelters, and NGOs to create a better world for
                our furry friends.
              </p>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              <FeatureCard
                title="PawMatch"
                description="Connect with animals waiting for adoption or foster homes"
                icon={Heart}
                color="#F65075"
                delay={0.1}
                triggerOnce={false}
              />
              <FeatureCard
                title="FeedMap"
                description="Organize and track community feeding drives"
                icon={MapPin}
                color="#58B8B2"
                delay={0.2}
                triggerOnce={false}
              />
              <FeatureCard
                title="VetNet"
                description="Find veterinary support and emergency care"
                icon={Stethoscope}
                color="#A0DADC"
                delay={0.3}
                triggerOnce={false}
              />
              <FeatureCard
                title="LawPaw"
                description="Report animal abuse and access legal resources"
                icon={Scale}
                color="#2B6670"
                delay={0.4}
                triggerOnce={false}
              />
              <FeatureCard
                title="PawPortal"
                description="Dashboard for NGOs to manage resources and volunteers"
                icon={BarChart3}
                color="#FFC49B"
                delay={0.5}
                triggerOnce={false}
              />
              <FeatureCard
                title="AdoptionRaise"
                description="Dashboard owners to put up their pets for adoption"
                icon={Star}
                color="#FFC49B"
                delay={0.5}
                triggerOnce={false}
              />
            </div>
          </div>
        </section>

        {/* Interactive Map Preview */}
        <section className="py-28 relative bg-[#2B6670] section-wave-dark">
          <div className="container mx-auto px-6">
            <AnimatedSection className="text-center mb-20" triggerOnce={false}>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Interactive Map
              </h2>
              <p className="max-w-2xl mx-auto text-[#A0DADC] text-lg">
                Discover feeding zones, adoption centers, and vet clinics near
                you
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.4} triggerOnce={false}>
              <div className="relative h-[550px] rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-[#1D4D55]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-full bg-[#A0DADC]/10 relative">
                      {/* Map pins */}
                      <motion.div
                        className="absolute top-1/4 left-1/3"
                        animate={{ y: [0, -10, 0] }}
                        transition={{
                          repeat: Number.POSITIVE_INFINITY,
                          duration: 2,
                        }}
                      >
                        <MapPin className="h-8 w-8 text-[#F65075]" />
                      </motion.div>
                      <motion.div
                        className="absolute top-1/2 left-1/2"
                        animate={{ y: [0, -10, 0] }}
                        transition={{
                          repeat: Number.POSITIVE_INFINITY,
                          duration: 2,
                          delay: 0.5,
                        }}
                      >
                        <MapPin className="h-8 w-8 text-[#58B8B2]" />
                      </motion.div>
                      <motion.div
                        className="absolute bottom-1/3 right-1/4"
                        animate={{ y: [0, -10, 0] }}
                        transition={{
                          repeat: Number.POSITIVE_INFINITY,
                          duration: 2,
                          delay: 1,
                        }}
                      >
                        <MapPin className="h-8 w-8 text-[#FFC49B]" />
                      </motion.div>
                      <motion.div
                        className="absolute top-1/3 right-1/3"
                        animate={{ y: [0, -10, 0] }}
                        transition={{
                          repeat: Number.POSITIVE_INFINITY,
                          duration: 2,
                          delay: 1.5,
                        }}
                      >
                        <Stethoscope className="h-8 w-8 text-[#F65075]" />
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Map Cards */}
                <div className="absolute top-8 left-8 max-w-xs">
                  <Card className="bg-white/90 backdrop-blur-sm shadow-lg">
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Heart className="h-5 w-5 text-[#F65075]" />
                        <h3 className="font-bold">Adoption Center</h3>
                      </div>
                      <p className="text-sm text-[#2B6670]/80">
                        Happy Paws Shelter
                      </p>
                      <p className="text-xs text-[#7AD3D1]">2.3 miles away</p>
                    </div>
                  </Card>
                </div>

                <div className="absolute bottom-8 right-8">
                  <Button className="bg-white text-[#2B6670] hover:bg-white/90 rounded-full px-6 py-2 shadow-lg">
                    Open Full Map
                  </Button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-28 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-[#F0FFFF] to-[#A0DADC]/20 -z-10" />
          <div className="container mx-auto px-6">
            <AnimatedSection className="text-center mb-20" triggerOnce={false}>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2B6670] mb-6">
                How It Works
              </h2>
              <p className="max-w-2xl mx-auto text-[#7AD3D1] text-lg">
                Join our community and start making a difference in just three
                simple steps
              </p>
            </AnimatedSection>

            <div className="grid md:grid-cols-3 gap-10 relative">
              <motion.div
                className="absolute top-10 left-[calc(25%+1rem)] right-[calc(50%-1rem)] h-0.5 bg-[#A0DADC] hidden md:block"
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: false }}
              />
              <motion.div
                className="absolute top-10 left-[calc(50%+1rem)] right-[calc(25%-1rem)] h-0.5 bg-[#A0DADC] hidden md:block"
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.6 }}
                viewport={{ once: false }}
              />

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: false }}
              >
                <StepCard
                  step="1"
                  title="Sign Up"
                  description="Create your account and set up your profile"
                  color="#F65075"
                  delay={0}
                  triggerOnce={false}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.1 }}
                viewport={{ once: false }}
              >
                <StepCard
                  step="2"
                  title="Take Action"
                  description="Adopt, feed, report, or volunteer - choose your impact"
                  color="#58B8B2"
                  delay={0}
                  triggerOnce={false}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.9 }}
                viewport={{ once: false }}
              >
                <StepCard
                  step="3"
                  title="Track Impact"
                  description="See how your contributions are making a difference"
                  color="#2B6670"
                  delay={0}
                  triggerOnce={false}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials/Impact Section */}
        <section
          id="impact"
          className="py-28 relative bg-[#2B6670] section-wave-dark"
        >
          <div className="container mx-auto px-6">
            <AnimatedSection className="text-center mb-20" triggerOnce={false}>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Impact Stories
              </h2>
              <p className="max-w-2xl mx-auto text-[#A0DADC] text-lg">
                See how PawVerse is transforming animal welfare across
                communities
              </p>
            </AnimatedSection>

            <div className="grid md:grid-cols-3 gap-8">
              <TestimonialCard
                name="Sarah Johnson"
                role="Volunteer"
                quote="PawVerse helped me connect with local shelters and organize feeding drives that have helped over 200 strays in my neighborhood."
                delay={0.1}
                triggerOnce={false}
              />
              <TestimonialCard
                name="Dr. Michael Chen"
                role="Veterinarian"
                quote="As a vet, I've been able to provide emergency care to animals in need through the VetNet feature. It's revolutionized how we respond to cases."
                delay={0.3}
                triggerOnce={false}
              />
              <TestimonialCard
                name="Happy Paws NGO"
                role="Organization"
                quote="The PawPortal dashboard has streamlined our operations and helped us increase adoptions by 40% in just three months."
                delay={0.5}
                triggerOnce={false}
              />
              <TestimonialCard
                name="Sarah Johnson"
                role="Volunteer"
                quote="PawVerse helped me connect with local shelters and organize feeding drives that have helped over 200 strays in my neighborhood."
                delay={0.1}
                triggerOnce={false}
              />
              <TestimonialCard
                name="Dr. Michael Chen"
                role="Veterinarian"
                quote="As a vet, I've been able to provide emergency care to animals in need through the VetNet feature. It's revolutionized how we respond to cases."
                delay={0.3}
                triggerOnce={false}
              />
              <TestimonialCard
                name="Happy Paws NGO"
                role="Organization"
                quote="The PawPortal dashboard has streamlined our operations and helped us increase adoptions by 40% in just three months."
                delay={0.5}
                triggerOnce={false}
              />
            </div>
          </div>
        </section>

        {/* Call to Action - Improved */}
        <section className="py-28 relative">
          <div className="absolute inset-0 paw-pattern opacity-[0.05]" />
          <div className="container mx-auto px-6">
            <AnimatedSection triggerOnce={false}>
              <div className="rounded-3xl p-16 md:p-20 text-center relative overflow-hidden shadow-xl">
                <div className="absolute inset-0 bg-pink-100" />
                <div className="absolute inset-0 paw-pattern opacity-[0.05]" />

                {/* Decorative elements */}
                <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-[#A0DADC]/20"></div>
                <div className="absolute bottom-10 right-10 w-16 h-16 rounded-full bg-[#F65075]/20"></div>
                <div className="absolute top-1/4 right-1/4 w-12 h-12 rounded-full bg-[#2B6670]/10"></div>

                <div className="relative z-10">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: false }}
                    className="mb-8"
                  >
                    <Heart className="h-16 w-16 text-[#F65075] mx-auto" />
                  </motion.div>
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: false }}
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2B6670] mb-6"
                  >
                    Be the Voice They Don't Have
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: false }}
                    className="max-w-2xl mx-auto text-[#41838f] text-xl mb-10"
                  >
                    Join thousands of animal lovers making a difference every
                    day
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: false }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                  >
                    <Button
                      asChild
                      className="bg-[#F65075] hover:bg-[#F65075]/90 text-white text-lg px-6 py-3 h-auto rounded-full shadow-lg hover:shadow-xl transition-all"
                    >
                      <Link href="/auth">Join PawVerse Today</Link>
                    </Button>
                    <p className="text-[#2B6670] font-medium">
                      Already a member?{" "}
                      <Link
                        href="/auth"
                        className="text-[#F65075] hover:underline"
                      >
                        Log in
                      </Link>
                    </p>
                  </motion.div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Footer */}
        <footer id="contact" className="bg-[#2B6670] text-white py-20 relative">
          <div className="absolute inset-0 paw-pattern opacity-[0.03]" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid md:grid-cols-4 gap-10">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
                    <Heart className="h-5 w-5 text-[#2B6670]" />
                  </div>
                  <span className="text-2xl font-bold">PawVerse</span>
                </div>
                <p className="text-[#A0DADC]">
                  Empowering communities to care for animals through technology
                  and compassion.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-6">Quick Links</h3>
                <ul className="space-y-3">
                  <li>
                    <Link
                      href="#"
                      className="text-[#A0DADC] hover:text-white transition-colors"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#features"
                      className="text-[#A0DADC] hover:text-white transition-colors"
                    >
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#how-it-works"
                      className="text-[#A0DADC] hover:text-white transition-colors"
                    >
                      How It Works
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#impact"
                      className="text-[#A0DADC] hover:text-white transition-colors"
                    >
                      Impact
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-6">Contact</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#A0DADC]" />
                    <span>hello@pawverse.org</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#A0DADC]" />
                    <span>+91 98765 43210</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-6">Follow Us</h3>
                <div className="flex gap-4">
                  <Link
                    href="#"
                    className="h-10 w-10 rounded-full bg-[#A0DADC]/20 flex items-center justify-center hover:bg-[#A0DADC]/40 transition-colors"
                  >
                    <Instagram className="h-5 w-5" />
                  </Link>
                  <Link
                    href="#"
                    className="h-10 w-10 rounded-full bg-[#A0DADC]/20 flex items-center justify-center hover:bg-[#A0DADC]/40 transition-colors"
                  >
                    <Twitter className="h-5 w-5" />
                  </Link>
                  <Link
                    href="#"
                    className="h-10 w-10 rounded-full bg-[#A0DADC]/20 flex items-center justify-center hover:bg-[#A0DADC]/40 transition-colors"
                  >
                    <Facebook className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="border-t border-[#A0DADC]/20 mt-16 pt-8 text-center text-[#A0DADC]">
              <p>
                © {new Date().getFullYear()} PawVerse. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
