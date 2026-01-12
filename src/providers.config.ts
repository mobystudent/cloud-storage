import type { Provider, ProviderId } from './types/provider'
import aws from '../assets/images/providers/aws.png'
import googleCloud from '../assets/images/providers/google-cloud.png'

export const PROVIDERS: Record<ProviderId, Provider> = {
  aws: {
    id: 'aws',
    title: 'AWS',
    image: aws,
  },
  gcp: {
    id: 'gcp',
    title: 'Google Cloud',
    image: googleCloud,
  },
}
