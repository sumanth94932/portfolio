'use client'

import { Separator } from '@/components/ui/separator'

export function Footer() {
  return (
    <footer className="px-6 py-10 max-w-5xl mx-auto">
      <Separator className="bg-border mb-8" />
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted-foreground">
          Designed &amp; built by{' '}
          <span className="text-primary">R Sumanth</span>
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          Next.js · Tailwind CSS · shadcn/ui
        </p>
      </div>
    </footer>
  )
}
