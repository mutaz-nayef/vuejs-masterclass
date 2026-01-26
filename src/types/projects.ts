export interface Projects {
  id: number

  name: string
  slug: string

  status: 'in_progress' | 'completed'

  collaborators: number[] | null

  created_at: string
  updated_at: string
}
