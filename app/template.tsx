'use client'

import { useState } from 'react'

// The first page of a visit renders without the cut (the hero has its own open, and a black
// overlay on first paint would hurt load-speed scores). Every later navigation gets one.
let firstPage = true

/** Re-mounts on every navigation, so each page after the first opens on a short beat of black, like a cut. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [cut] = useState(() => {
    if (typeof window === 'undefined') return false
    const show = !firstPage
    firstPage = false
    return show
  })
  return (
    <>
      {cut && <div className="rx-cut" aria-hidden="true" />}
      {children}
    </>
  )
}
