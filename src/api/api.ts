import type { ResponseData, TrackDetails, TracksResponse } from "./interfaces"

const apiKey = "7c4af166-3d18-4f3d-a8dd-1292bedfe548"
const baseUrl = "https://musicfun.it-incubator.app/api/1.0/"

export function getTracks(): Promise<TracksResponse> {
  return fetch(`${baseUrl}playlists/tracks`, {
    headers: {
      "api-key": apiKey,
    },
  }).then(data => data.json())
}

export function getDetailTrack(id: string): Promise<ResponseData<TrackDetails>> {
  return fetch(`${baseUrl}playlists/tracks/` + id, {
    headers: {
      "api-key": apiKey,
    },
  }).then(data => data.json())
}
