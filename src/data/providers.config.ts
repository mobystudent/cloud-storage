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
        required: true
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
        ]
      },
      {
        name: 'path',
        label: 'Path',
        type: 'text'
      },
      {
        name: 'accessKeyId',
        label: 'Access Key ID',
        type: 'text',
        required: true
      },
      {
        name: 'secretAccessKey',
        label: 'Secret Access Key',
        type: 'password',
        required: true
      },
    ],
    async backendValidate(values) {
      if (values.bucketName?.includes('b')) {
        return { bucketName: 'Bucket name must not contain "b" (server)' }
      }
      if (values.bucketName === 'error') {
        return { bucketName: 'Backend error simulation' }
      }
      return null
    },
    buildDestination: (values) => {
      console.log(values)
      const path = values.path?.replace(/^\/+/, '');

      return {
        url: `s3://s3.${ values.regionName }.amazonaws.com/${ values.bucketName }${path ? '/' + path : ''}`,
        key: values.accessKeyId,
        secret: values.secretAccessKey,
      }
    }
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
      },
      {
        name: 'accessKeyId',
        label: 'Access Key ID',
        type: 'text',
        required: true
      },
      {
        name: 'secretAccessKey',
        label: 'Secret Access Key',
        type: 'password',
        required: true
      },
    ],
    async backendValidate(values) {
      if (values.bucketName === 'error') {
        return { bucketName: 'Backend error simulation' }
      }
      return null;
    },
    buildDestination: (values) => ({
      provider: 'gcp',
      bucket: values.bucketName,
      key: values.accessKeyId,
      secret: values.secretAccessKey,
    }),
  },
}
