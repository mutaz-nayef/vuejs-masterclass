export interface Tasks {
  id: number

  project_id: number

  name: string
  slug: string

  status: 'in_progress' | 'completed'

  due_date: string | null

  collaborators: number[] | null

  created_at: string
  updated_at: string
}
