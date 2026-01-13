import type { ProviderConfig, ProviderId } from '../types/provider'
import aws from '../assets/images/providers/aws@2x.png'
import googleCloud from '../assets/images/providers/google-cloud@2x.png'

export const PROVIDER_CONFIGS: Record<ProviderId, ProviderConfig> = {
  aws: {
    id: 'aws',
    title: 'AWS',
    image: aws,
    fields: [
      {
        name: 'bucketName',
        label: 'Bucket Name',
        type: 'text',
        required: true,
        frontendValidate: (value) => (
          !value ? 'Bucket Name is required'
            : value.includes('a') ? 'Bucket name must not contain "a"' : null
        ),
        backendValidate: async (value) => (
          !value ? 'Bucket Name is required'
            : value.includes('b') ? 'Bucket name must not contain "b" (server)' : null
        )
      },
      {
        name: 'regionName',
        label: 'Region Name',
        type: 'select',
        options: [
          { value: 'us-west-oregon', label: 'US West (Oregon)' },
          { value: 'us-north-chicago', label: 'US North (Chicago)' },
          { value: 'us-east-richmond', label: 'US East (Richmond)' },
          { value: 'us-south-texas', label: 'US South (Texas)' }
        ],
        frontendValidate: (value) => !value ? 'Region Name is required' : null
      },
      {
        name: 'accessKeyId',
        label: 'Access Key ID',
        type: 'text',
        required: true,
        frontendValidate: (value) => !value ? 'Access Key ID is required' : null
      },
      {
        name: 'secretAccessKey',
        label: 'Secret Access Key',
        type: 'password',
        required: true,
        frontendValidate: (value) => !value ? 'Secret Access Key is required' : null
      },
    ],
    buildDestination: (values) => ({
      provider: 'aws',
      bucket: values.bucketName,
      region: values.regionName
    })
  },
  gcp: {
    id: 'gcp',
    title: 'Google Cloud',
    image: googleCloud,
    fields: [
      {
        name: 'bucketName',
        label: 'Bucket Name',
        type: 'text',
        required: true,
        frontendValidate: (value) => (
            !value ? 'Bucket Name is required'
                : value.includes('a') ? 'Bucket name must not contain "a"' : null
        ),
        backendValidate: async (value) => (
            !value ? 'Bucket Name is required'
                : value.includes('b') ? 'Bucket name must not contain "b" (server)' : null
        )
      },
      {
        name: 'accessKeyId',
        label: 'Access Key ID',
        type: 'text',
        required: true,
        frontendValidate: (value) => !value ? 'Access Key ID is required' : null
      },
      {
        name: 'secretAccessKey',
        label: 'Secret Access Key',
        type: 'password',
        required: true,
        frontendValidate: (value) => !value ? 'Secret Access Key is required' : null
      },
    ],
    buildDestination: values => ({
      provider: 'gcp',
      bucket: values.bucketName
    })
  },
}
