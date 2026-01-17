export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function timeAgo(date: string | Date): string {
  const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000)

  let interval = seconds / 31536000
  if (interval > 1) return Math.floor(interval) + " tahun lalu"

  interval = seconds / 2592000
  if (interval > 1) return Math.floor(interval) + " bulan lalu"

  interval = seconds / 86400
  if (interval > 1) return Math.floor(interval) + " hari lalu"

  interval = seconds / 3600
  if (interval > 1) return Math.floor(interval) + " jam lalu"

  interval = seconds / 60
  if (interval > 1) return Math.floor(interval) + " menit lalu"

  return "Baru saja"
}
