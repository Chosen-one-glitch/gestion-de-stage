"use client"

import Layout from "./layout"

/**
 * Fallback page for the Layout folder.
 * You can replace the <Placeholder /> with whatever
 * content you’d like to render when this route is hit.
 */
function Placeholder() {
  return (
    <div className="flex h-[60vh] flex-col items-center justify-center gap-4">
      <h2 className="text-2xl font-semibold">Stage Management Starter</h2>
      <p className="text-muted-foreground">You successfully deployed the template! 🎉</p>
    </div>
  )
}

export default function Page() {
  return (
    <Layout>
      <Placeholder />
    </Layout>
  )
}
