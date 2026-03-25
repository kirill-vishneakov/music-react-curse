import { tracks } from "./fake-tracks"
import type { ResponseData, Track, TracksResponse } from "./interfaces"

export function getFakeTracks(): Promise<TracksResponse> {
  return Promise.resolve(tracks)
}

export function getFakeDetailTrack(id: string): Promise<ResponseData<Track | undefined>> {
  return Promise.resolve({ data: tracks.data.find(track => track.id === id) })
}
