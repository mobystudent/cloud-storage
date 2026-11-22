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
          { value: 'us-west', label: 'US West (Oregon)' },
          { value: 'us-north', label: 'US North (Chicago)' },
          { value: 'us-east', label: 'US East (Richmond)' },
          { value: 'us-south', label: 'US South (Texas)' }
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
      const {
        bucketName,
        regionName,
        path,
        accessKeyId,
        secretAccessKey,
      } = values
      const validPath = path?.replace(/^\/+/, '');
      const validBucketName = bucketName?.toLowerCase();

      return {
        destination: {
          url: `s3://s3.${ regionName }.amazonaws.com/${ validBucketName }${ validPath ? '/' + validPath : '' }`,
          // url: `https://${ validBucketName }.media-storage.${ regionName }.qencode.com/${ validPath ? validPath : '' }`,
          key: accessKeyId,
          secret: secretAccessKey,
          permissions: 'public-read',
          storage_class: 'REDUCED_REDUNDANCY',
        },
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
    buildDestination: (values) => {
      const {
        bucketName,
        path,
        accessKeyId,
        secretAccessKey,
      } = values
      const validPath = path?.replace(/^\/+/, '');
      const validBucketName = bucketName?.toLowerCase();

      return {
        destination: {
          url: `s3://storage.googleapis.com/${ validBucketName }${ validPath ? '/' + validPath : '' }`,
          key: accessKeyId,
          secret: secretAccessKey,
          permissions: 'permissions',
        },
      }
    }
  },
}
