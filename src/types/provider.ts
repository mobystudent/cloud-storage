export type ProviderId = 'aws' | 'gcp'
export type FieldType = 'text' | 'password' | 'select'

export interface Provider {
  id: ProviderId
  title: string
  image: string
}

export type FieldName =
    | 'bucketName'
    | 'regionName'
    | 'path'
    | 'accessKeyId'
    | 'secretAccessKey'

export interface SelectOption {
  value: string
  label: string
}

export interface ProviderField {
  name: FieldName
  label: string
  type: FieldType
  options?: SelectOption[]
  required?: boolean
}

export type BackendErrors = Partial<Record<FieldName, string>>

export interface DestinationConfig {
  destination: {
    url: string
    key: string
    secret: string
    permissions: string
    storage_class?: string
  }
}

export interface ProviderConfig extends Provider {
  fields: ProviderField[]
  backendValidate?: (values: Partial<Record<FieldName, string>>) => Promise<BackendErrors | null>
  buildDestination: (values: Partial<Record<FieldName, string>>) => DestinationConfig
}