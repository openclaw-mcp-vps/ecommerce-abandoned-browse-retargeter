import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Browse Retargeter — Recover Lost Shoppers',
  description: 'Retarget users who browsed but never added to cart. Automated Facebook & Google Ads campaigns for browse abandoners.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="759edf86-1628-4802-a74d-bdcea2f16e5e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
