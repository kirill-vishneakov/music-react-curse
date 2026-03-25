import { useEffect, useState } from "react"
import { getDetailTrack } from "../api/api"
import type { TrackDetails } from "../api/interfaces"

export function useSelectedTrack() {
  const [trackId, setTrackId] = useState<null | string>(null)
  const [selectedTrack, setSelectTrack] = useState<null | TrackDetails>(null)

  useEffect(() => {
    if (!trackId) return undefined
    getDetailTrack(trackId).then(json => setSelectTrack(json.data))
  }, [trackId])

  function updateId(id: null | string) {
    setTrackId(id)
  }

  return { trackId, updateId, selectedTrack }
}
