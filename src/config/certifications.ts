export type Certification = {
  name: string
  issuer?: string
  date: string
  credentialUrl?: string
  previewUrl?: string
}

export const certifications: Certification[] = [
  {name: 'Introduction to Power BI', issuer: 'DataCamp', date: '2026-11-02', credentialUrl: import.meta.env.VITE_CERT_POWER_BI_URL || 'https://drive.google.com/file/d/1BERZeV917ZUiW7tPUgRqDFwgDZBJgzpz/view'},
  {name: 'SQL for Data Analysis', date: '2026-10-26', credentialUrl: import.meta.env.VITE_CERT_SQL_URL || 'https://drive.google.com/file/d/1Y5EDhBwpy_vvg9IQFd4RUfmQYugVQxp1/view'},
  {name: 'Introduction to Data Analytics', date: '2026-10-19', credentialUrl: import.meta.env.VITE_CERT_ANALYTICS_URL || 'https://drive.google.com/file/d/1BzeNB2-mcst1F422NHd3bo8U8Tp9rtK8/view'},
  {name: 'Python Essentials 2', issuer: 'Cisco Networking Academy', date: '2026-10-07', credentialUrl: import.meta.env.VITE_CERT_PYTHON_2_URL?.trim()},
  {name: 'Python Essentials 1', issuer: 'Cisco Networking Academy', date: '2025-10-26', credentialUrl: import.meta.env.VITE_CERT_PYTHON_1_URL?.trim()},
]

const dateFormatter = new Intl.DateTimeFormat('en-US', {dateStyle: 'long', timeZone: 'UTC'})

export function formatCertificationDate(date: string) {
  return dateFormatter.format(new Date(date + 'T00:00:00Z'))
}
