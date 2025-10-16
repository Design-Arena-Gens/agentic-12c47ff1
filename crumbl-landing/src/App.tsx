import { useState } from 'react'
import { Gift, CheckCircle, Users, Clock, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import './App.css'

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const faqs = [
    {
      question: "How do I receive my $100 Crumbl gift card?",
      answer: "After completing the survey and required offers, your gift card will be emailed to you within 24-48 hours. Make sure to use a valid email address!"
    },
    {
      question: "What offers do I need to complete?",
      answer: "You'll need to complete a short survey and sign up for a few partner offers. All requirements will be clearly listed during the process."
    },
    {
      question: "Is this really free?",
      answer: "Yes! The $100 Crumbl gift card is completely free. Our partners sponsor this promotion to introduce you to their services."
    },
    {
      question: "How long does it take?",
      answer: "The entire process takes about 15-20 minutes to complete. It's quick and easy!"
    },
    {
      question: "Can I do this on my phone?",
      answer: "Absolutely! Our survey and offer pages are fully mobile-friendly, so you can complete everything on your phone."
    }
  ]

  const steps = [
    {
      number: "1",
      title: "Click 'Get Started'",
      description: "Click the button below to begin your journey to free cookies"
    },
    {
      number: "2",
      title: "Complete Quick Survey",
      description: "Answer a few simple questions about your preferences"
    },
    {
      number: "3",
      title: "Complete Offers",
      description: "Sign up for partner offers to unlock your reward"
    },
    {
      number: "4",
      title: "Get Your Gift Card",
      description: "Receive your $100 Crumbl gift card via email"
    }
  ]

  const benefits = [
    {
      icon: Gift,
      title: "$100 Value",
      description: "That's enough for dozens of delicious Crumbl cookies"
    },
    {
      icon: Clock,
      title: "Quick Process",
      description: "Complete everything in just 15-20 minutes"
    },
    {
      icon: CheckCircle,
      title: "100% Legitimate",
      description: "Sponsored by our trusted partners"
    },
    {
      icon: Users,
      title: "Join Thousands",
      description: "Over 50,000 people have already claimed theirs"
    }
  ]

  const testimonials = [
    {
      name: "Sarah M.",
      rating: 5,
      text: "I was skeptical at first, but I actually got my gift card! Used it to buy cookies for my whole office.",
      avatar: "SM"
    },
    {
      name: "Mike T.",
      rating: 5,
      text: "Super easy process. Took me about 20 minutes and now I have unlimited cookies (well, $100 worth lol).",
      avatar: "MT"
    },
    {
      name: "Jessica L.",
      rating: 5,
      text: "Best thing I found on TikTok this month! Already spent half my gift card 🍪",
      avatar: "JL"
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-pink-500">Crumbl</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-pink-50 to-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <span className="inline-block bg-pink-100 text-pink-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              🎉 Limited Time Offer
            </span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Get a <span className="text-pink-500">$100 Crumbl</span><br />
            Gift Card FREE
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Complete a quick survey and a few offers to unlock your $100 gift card. 
            That's enough for weeks of delicious cookies!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button 
              size="lg" 
              className="bg-pink-500 hover:bg-pink-600 text-white text-xl px-12 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105"
            >
              Get Started Now
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>No Credit Card</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Takes 15-20 mins</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>50K+ Claimed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Why People Love This Offer
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Join thousands who have already claimed their free Crumbl cookies
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-2 hover:border-pink-300 transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4">
                    <benefit.icon className="w-8 h-8 text-pink-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-pink-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 text-center mb-16">
            Four simple steps to your free cookies
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-lg p-6 shadow-md h-full">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-pink-500 text-white rounded-full text-2xl font-bold mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-pink-300"></div>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="bg-pink-500 hover:bg-pink-600 text-white text-xl px-12 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105"
            >
              Start Now - Get Your $100 Gift Card
            </Button>
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Real People, Real Cookies
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            See what others are saying
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">★</span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">Verified User</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Got questions? We've got answers.
          </p>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="border-2">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 text-lg">{faq.question}</span>
                    {openFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-pink-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-4 text-gray-600">
                      {faq.answer}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-pink-500 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready for Your Free Cookies?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join 50,000+ people who have already claimed their $100 Crumbl gift card
          </p>
          
          <Button 
            size="lg" 
            className="bg-white text-pink-500 hover:bg-gray-100 text-xl px-12 py-6 rounded-full shadow-lg transition-all duration-300 hover:scale-105 font-bold"
          >
            Claim Your $100 Gift Card Now
          </Button>
          
          <p className="mt-6 text-sm opacity-75">
            No credit card required • Takes 15-20 minutes • 100% Free
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm mb-4">
            © 2025 Crumbl Gift Card Promotion. All rights reserved.
          </p>
          <p className="text-xs">
            This promotion is sponsored by our partners. Terms and conditions apply.
            Please allow 24-48 hours for gift card delivery.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
