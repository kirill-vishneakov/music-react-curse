import { changeTitle } from "../../../utils/changeTitle"
import type { TrackDetails } from "../../../api/interfaces"

type Props = {
  trackId: string | null
  selectedTrack: TrackDetails | null
}

export function TrackDetail({ trackId, selectedTrack }: Props) {
  return (
    <div>
      <h2>Данные трека</h2>
      {!trackId ? (
        <p>Выберите трек</p>
      ) : selectedTrack?.id === trackId ? (
        <div>
          <p>{changeTitle(selectedTrack.attributes.title)}</p>
          {selectedTrack.attributes.lyrics && (
            <div>
              <h3>Текст песни </h3>
              <p>{selectedTrack.attributes.lyrics}</p>
            </div>
          )}
        </div>
      ) : (
        <p>Загрузка...</p>
      )}
    </div>
  )
}
