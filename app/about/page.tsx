import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, Shield, Lightbulb, Users } from 'lucide-react'

const team = [
  { name: 'Ahmad Rizal', role: 'Founder & CEO', bio: 'Deaf educator with 15 years of experience in accessible learning.' },
  { name: 'Maya Sari', role: 'Lead Developer', bio: 'Full-stack developer passionate about building inclusive technologies.' },
  { name: 'Rudi Hartono', role: 'Content Director', bio: 'Former teacher specializing in curriculum design for diverse learners.' },
  { name: 'Laila Dewi', role: 'Sign Language Expert', bio: 'BISINDO interpreter and advocate for Deaf community education.' },
]

const values = [
  { icon: <Heart className="h-6 w-6" />, title: 'Inclusivity', desc: 'Every student deserves equal access to quality education.' },
  { icon: <Shield className="h-6 w-6" />, title: 'Accessibility', desc: 'We design every feature with accessibility at the core.' },
  { icon: <Lightbulb className="h-6 w-6" />, title: 'Innovation', desc: 'Using AI and modern tech to transform accessible learning.' },
  { icon: <Users className="h-6 w-6" />, title: 'Community', desc: 'Building a supportive community of learners and educators.' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-purple-50 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Mission</h1>
          <p className="text-lg text-gray-600">
            SignBridge was founded to bridge the educational gap for deaf and hard-of-hearing students in Indonesia. We believe every child deserves the same quality of education, and we&apos;re building the tools to make it happen.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Meet the Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(member => (
              <Card key={member.name}>
                <CardContent className="p-5 text-center">
                  <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 text-xl font-bold mx-auto mb-3">
                    {member.name[0]}
                  </div>
                  <h3 className="font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-blue-600 mb-2">{member.role}</p>
                  <p className="text-xs text-gray-500">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(v => (
              <div key={v.title} className="text-center">
                <div className="h-12 w-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-3">{v.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
