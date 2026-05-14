import './globals.css'
import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'GoodYoga — Minimal Sporty Yoga Studio', description: 'Online yoga, sculpt, mobility and retreats for modern movement.' }
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html> }
