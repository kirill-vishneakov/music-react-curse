import { useEffect, useState } from "react"
import { getTracks } from "../api/api"
import type { Track } from "../api/interfaces"

interface Output {
  tracks: Track[] | null
  refresh: () => void
}

export function useTracks(): Output {
  const [tracks, setTracks] = useState<null | Track[]>(null)

  function refresh() {
    setTracks(null)
    load()
  }

  function load() {
    getTracks().then(json => setTracks(json.data))
  }

  useEffect(load, [])

  return { tracks, refresh }
}
