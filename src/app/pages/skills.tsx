

"use client"

import { useEffect, useState } from "react"

export default function GithubProfile() {

  const [githubData, setGithubData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    async function fetchGithubData() {

      try {

        const response = await fetch(
          "https://api.github.com/users/ainmalla01"
        )

        const data = await response.json()

        setGithubData(data)

      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchGithubData()

  }, [])

  if (loading) {
    return <h1 className="text-white">Loading...</h1>
  }
return (
  <section className="min-h-screen flex items-center justify-center bg-black text-white px-6">

  </section>
)
}
