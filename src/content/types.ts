export interface Post {
  slug: string
  title: string
  author: string
  date: string
  tag: string
  image: string | null
  body: string
}

export interface PostTranslation {
  title: string
  body: string
}
