export interface TracksResponse {
  data: Track[]
  included: Artist[]
  meta: Meta
}

export interface TrackDetails {
  id: string
  type: "tracks"
  attributes: TrackDetailsAttributes
}

export interface Track {
  id: string
  type: "tracks"
  attributes: BaseTrackAttributes
  relationships: {
    artists: {
      data: ArtistRef[]
    }
  }
}

export interface ResponseData<T> {
  data: T
}

interface BaseTrackAttributes {
  title: string
  user: User
  addedAt: string
  attachments: Attachment[]
  images: {
    main: MainImage[]
  }
  currentUserReaction: number
  publishedAt: string
  likesCount: number
  isPublished: boolean
  duration: number
}

interface TrackDetailsAttributes extends BaseTrackAttributes {
  lyrics: string | null
  releaseDate: string
  updatedAt: string
  artists: ArtistInline[]
  tags: Tags[]
}

interface User {
  id: string
  name: string
}

interface Attachment {
  id: string
  addedAt: string
  updatedAt: string
  version: number
  url: string
  contentType: string
  originalName: string
  fileSize: number
}

type ImageType = "thumbnail" | "medium" | "original"

interface MainImage {
  type: ImageType
  width: number
  height: number
  fileSize: number
  url: string
}

interface ArtistRef {
  id: string
  type: "artists"
}

interface Artist {
  id: string
  type: "artists"
  attributes: {
    name: string
  }
}

interface Meta {
  page: number
  pageSize: number
  totalCount: number
  pagesCount: number
  nextCursor: string | null
}

interface Tags {
  id: string
  name: string
}

interface ArtistInline {
  id: string
  name: string
}
