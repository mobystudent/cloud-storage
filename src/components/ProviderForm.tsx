import { useState, forwardRef, useImperativeHandle } from 'react'
import { Field } from './Field'
import type { ProviderConfig, FieldName, SelectOption } from '../types/provider'

export type FormValues = Record<FieldName, string>
export type FormErrors = Partial<Record<FieldName, string>>

export interface ProviderFormHandle {
  submit: () => Promise<void>
}

interface ProviderFormProps {
  provider: ProviderConfig
  onSubmitFormData?: (values: FormValues) => Promise<any>
}

function getInitialValues(provider: ProviderConfig): FormValues {
  const values: FormValues = {
    bucketName: '',
    regionName: '',
    accessKeyId: '',
    secretAccessKey: '',
  }

  const regionField = provider.fields.find((field) => field.name === 'regionName' );

  if (regionField?.options?.length) {
    values.regionName = regionField.options[0].value;
  }

  return values;
}

export const ProviderForm = forwardRef<ProviderFormHandle, ProviderFormProps>(
  ({ provider, onSubmitFormData }, ref) => {
    const [values, setValues] = useState<FormValues>( () => getInitialValues(provider) );
    const [errors, setErrors] = useState<FormErrors>({});

    function handleChange(name: keyof FormValues, value: string) {
      setValues((restValues) => ({...restValues, [name]: value}));
      setErrors((restErrors) => ({...restErrors, [name]: ''}));
    }

    async function submit() {
      if (!onSubmitFormData) return;

      const newErrors: Record<string, string> = {}

      provider.fields.forEach((field) => {
        if (field.frontendValidate) {
          const err = field.frontendValidate(values[field.name] ?? '');

          if (err) newErrors[field.name] = err;
        }
      })

      if (Object.keys(newErrors).length) {
        setErrors(newErrors);

        return;
      }

      for (const field of provider.fields) {
        if (field.backendValidate) {
          const err = await field.backendValidate(values[field.name] ?? '')
          if (err) {
            setErrors({ [field.name]: err });

            return;
          }
        }
      }

      await onSubmitFormData(values);
    }

    useImperativeHandle(ref, () => ({ submit }));

    return (
      <>
        <div className="grid grid-cols-2 gap-x-2.5 gap-y-5 @max-[500px]:grid-cols-1 @max-[500px]:gap-1">
          {
            provider.fields.map((field) => (
              <Field
                key={ field.name }
                name={ field.name }
                label={ field.label }
                type={ field.type }
                value={ values[field.name] ?? '' }
                error={ errors[field.name] }
                onChange={ (value) => handleChange(field.name, value) }
                options={
                  field.type === 'select' && field.options
                    ? field.options.map((option: SelectOption) => ({
                      value: option.value ?? option,
                      label: option.label ?? option
                    }))
                    : undefined
                }
                provider={ provider.id }
              />
            ))
          }
        </div>
      </>
    )
  }
)
