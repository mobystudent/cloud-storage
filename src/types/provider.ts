export type ProviderId = 'aws' | 'gcp'

export interface Provider {
  id: ProviderId
  title: string
  image: string
}