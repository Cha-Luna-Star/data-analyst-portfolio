export type PersonalProject = {
  slug: string
  title: string
  kind?: 'Academic project' | 'Personal project'
  overview?: string
  tools?: string[]
  repository?: string
  repositoryLabel?: string
  dataLabel?: string
  downloads?: {label: string; href: string}[]
  metrics?: {label: string; value: string}[]
  sections?: {title: string; description: string}[]
}

export const personalProjects: PersonalProject[] = [
  {
    slug: 'csv-data-cleaning-studio',
    title: 'CSV Data Cleaning Studio',
    kind: 'Personal project',
    overview: 'A browser-based tool that profiles CSV data, applies configurable cleaning rules, and exports a transformed copy with an audit trail.',
    tools: ['React', 'TypeScript', 'Vite'],
    repository: 'https://github.com/Cha-Luna-Star/csv-data-cleaning-studio',
    repositoryLabel: 'View source on GitHub',
    downloads: [
      {label: 'Original demo (CSV)', href: '/projects/csv-data-cleaning-studio/cafe-sales-demo.csv'},
      {label: 'Cleaned demo (CSV)', href: '/projects/csv-data-cleaning-studio/cafe-sales-cleaned.csv'},
      {label: 'Analysis report (TXT)', href: '/projects/csv-data-cleaning-studio/cafe-sales-analysis.txt'},
    ],
    dataLabel: 'Synthetic café sales demonstration',
    metrics: [
      {label: 'Input rows', value: '12'},
      {label: 'Rows after cleaning', value: '10'},
      {label: 'Rows with calculated revenue', value: '9'},
    ],
    sections: [
      {title: 'Business question', description: 'Can a café prepare a sales export for revenue reporting while keeping a record of what was changed?'},
      {title: 'Data quality review', description: 'The demo export contains a blank row, an exact duplicate, extra whitespace, inconsistent headers, and a missing quantity. The tool profiles these issues before any changes are applied.'},
      {title: 'Cleaning and transformation', description: 'Trim cell whitespace, standardize six headers, remove the blank row and the exact duplicate, then multiply units sold by unit price. Compare the working copy with the original and review the audit log before exporting.'},
      {title: 'Findings and next step', description: 'Nine usable rows sum to ₱2,515 in calculated revenue. One row has no quantity and its revenue stays blank. Confirm that quantity against the source before treating the sum as complete.'},
    ],
  },
  {slug: 'cafe-marahuyo', title: 'Cafe Marahuyo POS and Inventory Management System'},
  {slug: 'project-management-web-application', title: 'Project Management Web Application'},
  {slug: 'cafepos-coffee-up', title: 'CafePos/Coffee-Up'},
]
