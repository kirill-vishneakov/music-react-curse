import { TrackItem } from "../Item/TrackItem"
import { useTracks } from "../../../state/useTracks"

type Props = {
  trackId: string | null
  updateId: null | ((id: string | null) => void)
}

export function TracksList({ trackId, updateId }: Props) {
  const { tracks, refresh } = useTracks()

  if (!tracks) return <span>Загрузка...</span>
  if (tracks.length === 0) return <span>Треков нет</span>

  return (
    <div>
      <button onClick={() => refresh()}>Refresh</button>
      {tracks && tracks.length > 0 && (
        <ul>
          {tracks.map(track => (
            <TrackItem key={track.id} track={track} updateId={updateId} trackId={trackId} />
          ))}
        </ul>
      )}
    </div>
  )
}
