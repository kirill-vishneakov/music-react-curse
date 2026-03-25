import { useSelectedTrack } from "../../../state/useSelectedTrack"
import { TrackDetail } from "../Detail/TrackDetail"
import { TracksList } from "../List/TracksList"
import styles from "./TracksWrapper.module.css"

export function TracksWrapper() {
  const { trackId, updateId, selectedTrack } = useSelectedTrack()

  return (
    <div className={styles.wrapper}>
      <TracksList trackId={trackId} updateId={updateId} />
      <TrackDetail trackId={trackId} selectedTrack={selectedTrack} />
    </div>
  )
}
