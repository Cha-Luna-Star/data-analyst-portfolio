export type PersonalProject = {
  slug: string
  title: string
  kind?: 'Academic project' | 'Personal project'
  overview?: string
  tools?: string[]
  repository?: string
}

export const personalProjects: PersonalProject[] = [
  {slug: 'cafe-marahuyo', title: 'Cafe Marahuyo POS and Inventory Management System'},
  {slug: 'project-management-web-application', title: 'Project Management Web Application'},
  {slug: 'cafepos-coffee-up', title: 'CafePos/Coffee-Up'},
]
