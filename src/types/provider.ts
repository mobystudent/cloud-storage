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
  frontendValidate?: (value: string) => string | null
  backendValidate?: (value: string) => Promise<string | null>
}

export interface ProviderConfig extends Provider {
  fields: ProviderField[]
  buildDestination: (values: Record<FieldName, string>) => unknown
}