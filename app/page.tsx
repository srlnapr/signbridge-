'use client'

import Link from 'next/link'
import { Hand, Captions, Zap, TrendingUp, Star, ChevronRight } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

const features = [
  { icon: <Captions className="h-6 w-6" />, title: 'Synchronized Subtitles', desc: 'Auto-generated and manually reviewed subtitles that sync perfectly with lesson content.' },
  { icon: <Hand className="h-6 w-6" />, title: 'Sign Language Support', desc: 'BISINDO sign language overlays integrated directly into the learning experience.' },
  { icon: <Zap className="h-6 w-6" />, title: 'AI-Powered Summaries', desc: 'AI automatically generates lesson summaries and key vocabulary lists.' },
  { icon: <TrendingUp className="h-6 w-6" />, title: 'Progress Tracking', desc: 'Detailed analytics for students and teachers to monitor learning outcomes.' },
]

const testimonials = [
  { name: 'Andi Pratama', role: 'Student, Grade 5', quote: 'SignBridge changed how I learn. The sign language support makes every lesson accessible to me!' },
  { name: 'Budi Santoso', role: 'Teacher', quote: 'As a teacher, I can now create accessible lessons that reach every student, regardless of hearing ability.' },
  { name: 'Dewi Anggraini', role: 'Student, Grade 4', quote: 'The AI summaries help me review lessons quickly. I feel more confident in class now.' },
]

const faqs = [
  { q: 'What is SignBridge?', a: 'SignBridge is an accessible learning platform designed for deaf and hard-of-hearing students, featuring synchronized subtitles, BISINDO sign language support, and AI-powered lesson summaries.' },
  { q: 'Is SignBridge free to use?', a: 'SignBridge offers a free tier for students. Teachers and institutions can access premium features with a subscription.' },
  { q: 'What sign language does SignBridge support?', a: 'SignBridge currently supports BISINDO (Bahasa Isyarat Indonesia), the natural sign language of the Indonesian Deaf community.' },
  { q: 'Can teachers upload their own lessons?', a: 'Yes! Teachers can upload video lessons, add subtitles, create vocabulary lists, and build quizzes through the Teacher Portal.' },
  { q: 'How does the AI summary feature work?', a: 'Our AI analyzes the lesson content and automatically generates concise summaries and vocabulary lists to help students review key concepts.' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 pt-24 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <Zap className="h-4 w-4" />
            Now with AI-Powered Summaries
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Bridging Learning Accessibility<br />for Deaf Students
          </h1>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            A complete learning platform with synchronized subtitles, BISINDO sign language support, and AI-powered lesson summaries — designed for every student.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold" asChild>
              <Link href="/sign-up">Start Learning Free <ChevronRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
              <Link href="/student/lessons">Watch Demo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Why Choose SignBridge?</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Everything you need for accessible, inclusive education in one platform.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(f => (
              <Card key={f.title} className="text-center hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="h-12 w-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">{f.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-500">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Sign Up', desc: 'Create your free account as a student or teacher in seconds.' },
              { step: '2', title: 'Browse Lessons', desc: 'Explore curated lessons with subtitles and sign language support.' },
              { step: '3', title: 'Learn & Practice', desc: 'Watch, take quizzes, and track your progress across subjects.' },
            ].map(item => (
              <div key={item.step} className="text-center">
                <div className="h-14 w-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">{item.step}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-8 text-center text-white">
            {[['50+', 'Lessons'], ['1000+', 'Students'], ['95%', 'Satisfaction']].map(([val, label]) => (
              <div key={label}>
                <p className="text-4xl font-bold mb-1">{val}</p>
                <p className="text-blue-100">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">What Our Users Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <Card key={t.name}>
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-3">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}</div>
                  <p className="text-gray-600 mb-4 italic">&ldquo;{t.quote}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-gray-900">{t.name}</p>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h2>
          </div>
          <Accordion type="single" collapsible className="bg-white rounded-xl border">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="px-6">{faq.q}</AccordionTrigger>
                <AccordionContent className="px-6">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-purple-600 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-blue-100 mb-8">Join thousands of students who are already learning with SignBridge.</p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold" asChild>
            <Link href="/sign-up">Get Started for Free</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
