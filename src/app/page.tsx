"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroLogoBillboardSplit from "@/components/sections/hero/HeroLogoBillboardSplit";
import MediaAbout from "@/components/sections/about/MediaAbout";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import FeatureCardTwentyOne from "@/components/sections/feature/FeatureCardTwentyOne";
import TestimonialCardTen from "@/components/sections/testimonial/TestimonialCardTen";
import MetricCardFourteen from "@/components/sections/metrics/MetricCardFourteen";
import FaqSplitMedia from "@/components/sections/faq/FaqSplitMedia";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Clock, Flame, Star, HelpCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="compact"
      sizing="largeSmallSizeLargeTitles"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="flat"
      secondaryButtonStyle="layered"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="Bros እርጥብ"
          navItems={[
            { name: "Menu", id: "products" },
            { name: "About", id: "about" },
            { name: "Why Us", id: "features" },
            { name: "Contact", id: "faq" }
          ]}
          button={{
            text: "Order Now",            href: "#products"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogoBillboardSplit
          logoText="Legendary Burgers, Open Always"
          description="Bros እርጥብ delivers flavor that hits different. Built for late-night cravings, students, and real burger lovers in Arba Minch."
          background={{ variant: "plain" }}
          buttons={[
            { text: "Order Now", href: "#products" },
            { text: "Explore Menu", href: "#products" }
          ]}
          buttonAnimation="slide-up"
          layoutOrder="default"
          imageSrc="http://img.b2bpic.net/free-photo/delicious-looking-hamburger-assortment_23-2148614067.jpg"
          imageAlt="Legendary gourmet burger showcasing Bros እርጥብ quality"
          mediaAnimation="blur-reveal"
          frameStyle="card"
        />
      </div>

      <div id="about" data-section="about">
        <MediaAbout
          title="Authentic Burgers, Anytime You Crave Them"
          description="At Bros እርጥብ, we're not just flipping burgers—we're crafting moments. Every patty is premium quality, every topping is fresh, and every order is made with precision. Open 24 hours because great food shouldn't follow a clock. We're your go-to spot for students studying late, travelers passing through, and locals seeking genuine quality that won't disappoint."
          tag="24-Hour Excellence"
          tagIcon={Clock}
          tagAnimation="slide-up"
          buttons={[
            { text: "View Full Menu", href: "#products" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/abstract-blur-restaurant_1203-8539.jpg"
          imageAlt="Modern Bros እርጥብ restaurant interior showcasing welcoming atmosphere"
          useInvertedBackground={false}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Our Signature Burgers"
          description="Handcrafted burgers that redefine what fast food can be. Every burger is made fresh to order with premium ingredients and attention to detail."
          tag="House Specialties"
          tagIcon={Flame}
          tagAnimation="slide-up"
          buttons={[
            { text: "Order Online", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          products={[
            {
              id: "classic-burger",              brand: "Bros እርጥብ",              name: "The Classic",              price: "150 Birr",              rating: 5,
              reviewCount: "324",              imageSrc: "http://img.b2bpic.net/free-photo/burger_1339-1570.jpg",              imageAlt: "The Classic burger with fresh toppings"
            },
            {
              id: "spicy-burger",              brand: "Bros እርጥብ",              name: "Fire Edition",              price: "180 Birr",              rating: 5,
              reviewCount: "287",              imageSrc: "http://img.b2bpic.net/free-photo/fish-hamburger-with-french-fries_74190-735.jpg",              imageAlt: "Fire Edition spicy burger with special sauce"
            },
            {
              id: "double-burger",              brand: "Bros እርጥብ",              name: "Double Impact",              price: "220 Birr",              rating: 5,
              reviewCount: "156",              imageSrc: "http://img.b2bpic.net/free-photo/young-man-having-fast-food-home-bedroom-bed_343596-1298.jpg",              imageAlt: "Double Impact double patty burger"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentyOne
          title="Why Choose Bros እርጥብ"
          description="We're more than a burger joint—we're a lifestyle choice. Here's what sets us apart in Arba Minch."
          tag="Always Open"
          tagIcon={Star}
          tagAnimation="slide-up"
          buttons={[
            { text: "Learn More", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          accordionItems={[
            {
              id: "premium-quality",              title: "Premium Quality, Every Single Burger",              content: "We source the finest beef locally and import select ingredients to ensure every burger meets our exacting standards. No shortcuts, no compromises—just pure, delicious flavor."
            },
            {
              id: "24-7-availability",              title: "Always Open for Your Cravings",              content: "While competitors close at night, we're here 24/7. Study group at 2 AM? Late-night traveler arrival? We've got you covered with fresh, hot burgers whenever hunger strikes."
            },
            {
              id: "student-friendly",              title: "Built for Students & Budget-Conscious Foodies",              content: "Affordable pricing without sacrificing quality. We understand student life and offer value bundles that hit different. Premium taste shouldn't require a premium price."
            },
            {
              id: "authentic-experience",              title: "Authentic Craftsmanship & Innovation",              content: "Our team brings burger passion to every order. From classic perfection to creative specials, we blend tradition with fresh ideas that keep customers coming back."
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/piece-steak-with-grilled-vegetables-wooden-board_114579-4274.jpg?_wi=1"
          imageAlt="Premium burger ingredients showcasing Bros እርጥብ quality commitment"
          mediaAnimation="blur-reveal"
          useInvertedBackground={false}
          mediaPosition="right"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="Real Love from Real People"
          description="Hear what students, travelers, and locals are saying about Bros እርጥብ."
          testimonials={[
            {
              id: "1",              title: "Changed My Late-Night Study Routine",              quote: "Bros እርጥብ is a lifesaver. When I'm cramming for exams at 3 AM, I know I can grab a legit burger that actually tastes fresh. Better than any convenience store pizza. The Fire Edition is insane.",              name: "Abebe Tadesse",              role: "University Student",              imageSrc: "http://img.b2bpic.net/free-photo/middle-aged-hispanic-business-person_23-2151098593.jpg",              imageAlt: "Abebe Tadesse, university student"
            },
            {
              id: "2",              title: "Best Pit Stop in Arba Minch",              quote: "I travel through Arba Minch regularly, and Bros እርጥብ is my guaranteed stop. The burgers are genuinely high-quality—better than places I've eaten in bigger cities. Worth every birr and the friendly staff makes it even better.",              name: "Marta Hailu",              role: "Travel Blogger",              imageSrc: "http://img.b2bpic.net/free-photo/chicken-burger-with-red-onion-melted-cheese-pickled-cucumber-lettuce-tomato_140725-193.jpg",              imageAlt: "Marta Hailu, travel blogger"
            },
            {
              id: "3",              title: "Food Enthusiast's Hidden Gem",              quote: "Finally, a burger place in Arba Minch that takes ingredients seriously. The beef is premium, the sauces are crafted, not bottled. Bros እርጥብ proves that quality doesn't mean compromise on accessibility or speed.",              name: "Getnet Kebede",              role: "Food Critic",              imageSrc: "http://img.b2bpic.net/free-photo/smiley-friends-outdoors-enjoying-burgers_23-2148718880.jpg",              imageAlt: "Getnet Kebede, food critic"
            },
            {
              id: "4",              title: "Supporting Local Excellence",              quote: "As a local, I'm proud Bros እርጥብ exists here. It's not some soulless chain—it's genuine craftsmanship from people who care. The Double Impact is my go-to when I want to feel like I'm treating myself right.",              name: "Liya Tekle",              role: "Local Resident",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-male-friends-enjoying-restaurant_23-2147861914.jpg",              imageAlt: "Liya Tekle, local resident"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardFourteen
          title="Bros እርጥብ by the Numbers"
          tag="Growing Every Day"
          tagAnimation="slide-up"
          metrics={[
            {
              id: "customers",              value: "5,000+",              description: "Happy Customers Monthly"
            },
            {
              id: "hours",              value: "24/7",              description: "Always Open for You"
            },
            {
              id: "rating",              value: "4.9★",              description: "Average Rating"
            },
            {
              id: "daily-orders",              value: "150+",              description: "Fresh Orders Daily"
            }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Everything you need to know about Bros እርጥብ, our menu, delivery, and commitment to quality."
          tag="Get Answers"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "hours",              title: "Are you really open 24/7?",              content: "Yes! Every single day. We're here for your early morning breakfast runs, study-night cravings, post-party hunger, and everything in between. Bros እርጥብ never closes."
            },
            {
              id: "quality",              title: "How do you maintain quality at all hours?",              content: "We use a rotating team of skilled burger artists and maintain strict quality control protocols. Fresh ingredients are prepared throughout the day, and every burger is made to order—never sitting around losing its heat or freshness."
            },
            {
              id: "customization",              title: "Can I customize my burger?",              content: "Absolutely. We love it when customers make it their own. Add toppings, remove what you don't want, swap sauces—just let us know your vision and we'll create your perfect burger."
            },
            {
              id: "delivery",              title: "Do you deliver?",              content: "For now, we're focused on creating the best in-person experience at our restaurant. We recommend visiting us directly to enjoy burgers at peak deliciousness, but inquire in-store about delivery options."
            },
            {
              id: "student-deals",              title: "Any student discounts?",              content: "We value students and often run special promotions. Show your student ID for occasional deals. Follow us on social media for flash deals and special offers that come through regularly."
            },
            {
              id: "allergies",              title: "Do you accommodate allergies?",              content: "Yes, we take allergies seriously. We maintain ingredient lists and can prepare burgers with special care. Always inform our staff about any allergies so we can ensure safety and quality."
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/piece-steak-with-grilled-vegetables-wooden-board_114579-4274.jpg?_wi=2"
          imageAlt="Premium burger ingredients quality assurance"
          mediaAnimation="blur-reveal"
          mediaPosition="right"
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Bros እርጥብ",              items: [
                { label: "About Us", href: "#about" },
                { label: "Menu", href: "#products" },
                { label: "Why Us", href: "#features" },
                { label: "Careers", href: "#" }
              ]
            },
            {
              title: "Contact",              items: [
                { label: "Location", href: "#" },
                { label: "Phone", href: "tel:+251" },
                { label: "Email", href: "mailto:hello@brosburger.com" },
                { label: "Hours: 24/7", href: "#" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Twitter", href: "https://twitter.com" },
                { label: "TikTok", href: "https://tiktok.com" }
              ]
            }
          ]}
          bottomLeftText="© 2024 Bros እርጥብ. All rights reserved."
          bottomRightText="Legendary Burgers, Open Always."
        />
      </div>
    </ThemeProvider>
  );
}
