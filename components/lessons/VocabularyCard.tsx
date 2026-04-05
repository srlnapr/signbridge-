import { Hand } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Vocabulary } from '@/types'

interface VocabularyCardProps { vocabulary: Vocabulary }

export default function VocabularyCard({ vocabulary }: VocabularyCardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <h4 className="text-lg font-bold text-gray-900 mb-2">{vocabulary.word}</h4>
        <p className="text-sm text-gray-600 mb-3">{vocabulary.definition}</p>
        <div className="flex items-center justify-center h-20 bg-gray-100 rounded-lg">
          <div className="flex flex-col items-center text-gray-400">
            <Hand className="h-6 w-6 mb-1" />
            <span className="text-xs">Sign Available</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
