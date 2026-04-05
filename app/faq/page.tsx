import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const faqs = [
  { q: 'What is SignBridge?', a: 'SignBridge is an accessible learning platform designed for deaf and hard-of-hearing students, featuring synchronized subtitles, BISINDO sign language support, and AI-powered lesson summaries.' },
  { q: 'Who can use SignBridge?', a: 'SignBridge is designed for students (particularly deaf and hard-of-hearing), teachers who want to create accessible content, and educational institutions.' },
  { q: 'Is SignBridge free to use?', a: 'SignBridge offers a free tier for students. Teachers and institutions can access premium features with a subscription.' },
  { q: 'What sign language does SignBridge support?', a: 'We currently support BISINDO (Bahasa Isyarat Indonesia), the natural sign language of the Indonesian Deaf community, with plans to add more sign languages.' },
  { q: 'Can teachers upload their own lessons?', a: 'Yes! Teachers can upload video lessons, add subtitles, create vocabulary lists, and build quizzes through the Teacher Portal.' },
  { q: 'How does the AI summary feature work?', a: 'Our AI analyzes the lesson content and automatically generates concise summaries and vocabulary lists to help students review key concepts.' },
  { q: 'Is my data secure?', a: 'Yes. We use industry-standard encryption and follow strict data protection policies. Your personal information is never sold to third parties.' },
  { q: 'How do I get started?', a: 'Simply click "Sign Up" and create a free account. Choose your role (student or teacher), complete your profile, and start learning or teaching right away.' },
]

export default function FaqPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="pt-24 pb-10 bg-gradient-to-br from-blue-50 to-purple-50 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h1>
          <p className="text-gray-500">Find answers to the most common questions about SignBridge.</p>
        </div>
      </section>
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="bg-white rounded-xl border shadow-sm">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="px-6 text-left">{faq.q}</AccordionTrigger>
                <AccordionContent className="px-6 text-gray-600">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="text-center mt-12 p-8 bg-blue-50 rounded-xl">
            <h3 className="font-semibold text-gray-900 mb-2">Still have questions?</h3>
            <p className="text-gray-500 mb-4">Contact our support team and we&apos;ll get back to you within 24 hours.</p>
            <Button asChild><Link href="/contact">Contact Us</Link></Button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
