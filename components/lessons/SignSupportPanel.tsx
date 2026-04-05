import { Hand } from 'lucide-react'

export default function SignSupportPanel() {
  const categories = ['Greetings', 'Numbers', 'Subject Terms', 'Action Words']
  return (
    <div className="space-y-4">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Hand className="h-5 w-5 text-blue-600" />
          <h3 className="font-semibold text-blue-900">BISINDO Sign Language Support</h3>
        </div>
        <p className="text-sm text-blue-700">
          BISINDO (Bahasa Isyarat Indonesia) is the natural sign language used by the Indonesian Deaf community.
          Sign language overlays are synchronized with the lesson video to provide full accessibility.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {categories.map(cat => (
          <div key={cat} className="border rounded-lg p-3 text-center">
            <div className="h-10 w-10 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Hand className="h-5 w-5 text-gray-400" />
            </div>
            <p className="text-xs font-medium text-gray-700">{cat}</p>
            <p className="text-xs text-gray-400 mt-0.5">Signs Available</p>
          </div>
        ))}
      </div>
    </div>
  )
}
