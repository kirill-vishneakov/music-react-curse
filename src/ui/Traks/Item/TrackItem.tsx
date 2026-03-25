import type { Track } from "../../../api/interfaces"
import { changeTitle } from "../../../utils/changeTitle"
import ava from "../../../assets/ava.png"
import styles from "./TrackItem.module.css"
import clsx from "clsx"

type Props = {
  track: Track
  trackId: string | null
  updateId: null | ((id: string | null) => void)
}

export function TrackItem({ track, trackId, updateId }: Props) {
  function getImgSrc(track: Track) {
    const img = track.attributes.images.main.find(img => img.type === "thumbnail")
    if (img) return img.url
    return ava
  }

  function getAudioSrc(track: Track) {
    const audio = track.attributes.attachments.find(attachment => attachment.url)
    if (audio) return audio.url
    return ""
  }

  return (
    <li
      className={clsx({
        [styles.track]: true,
        [styles.select]: track.id === trackId,
      })}
      key={track.id}
      onClick={() => {
        updateId?.(track.id)
      }}>
      <div className={styles.header}>
        <img className={styles.img} src={getImgSrc(track)} alt={track.attributes.title} />
        <span className={styles.title}>{changeTitle(track.attributes.title)}</span>
      </div>
      <audio src={getAudioSrc(track)} controls></audio>
    </li>
  )
}
