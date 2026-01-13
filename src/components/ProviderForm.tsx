import { forwardRef, useImperativeHandle } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod'
import { providerSchema } from "../schemas/providerSchema";
import type { ProviderFormType } from "../schemas/providerSchema";
import { Field } from './Field';
import type { ProviderConfig, FieldName, SelectOption, DestinationConfig } from '../types/provider';

export type FormValues = Partial<Record<FieldName, string>>
export interface ProviderFormHandle {
  submit: () => Promise<void>
}

interface ProviderFormProps {
  provider: ProviderConfig
  onSubmitFormData?: (values: FormValues) => Promise<DestinationConfig>
}

export const ProviderForm = forwardRef<ProviderFormHandle, ProviderFormProps>(
  ({ provider, onSubmitFormData }, ref) => {
    const {
      handleSubmit,
      setError,
      clearErrors,
      control,
      formState: { errors }
    } = useForm<ProviderFormType>({
      resolver: zodResolver(providerSchema),
      mode: 'onTouched',
      shouldUnregister: false,
      defaultValues: {
        bucketName: '',
        regionName: provider.fields.find((field) => field.name === 'regionName' )?.options?.[0]?.value ?? '',
        path: '',
        accessKeyId: '',
        secretAccessKey: '',
      },
    })

    async function submit(validValues: FormValues) {
      if (!onSubmitFormData) return;

      const backendErrors = await provider.backendValidate?.(validValues);

      if (backendErrors) {
        Object.entries(backendErrors).forEach(([field, message]) => {
          setError(field as FieldName, { message })
        })
        return
      }

      await onSubmitFormData(validValues);
    }

    useImperativeHandle(ref, () => ({
      submit: handleSubmit(submit)
    }));

    return (
        <>
          <form
              className="grid grid-cols-2 gap-x-2.5 gap-y-5 @max-[500px]:grid-cols-1 @max-[500px]:gap-1"
              onSubmit={ handleSubmit(submit) }
          >
            {
              provider.fields.map((field) => {
                return (
                  <Controller
                      name={ field.name }
                      key={ field.name }
                      control={ control }
                      render={ ({ field: renderField }) => (
                        <Field
                            { ...renderField }
                            name={ field.name }
                            label={ field.label }
                            type={ field.type }
                            error={
                              field.name !== 'path' && field.name !== 'regionName'
                                  ? errors[field.name]?.message
                                  : undefined
                            }
                            onChange={
                              (value) => {
                                clearErrors(renderField.name)
                                renderField.onChange(value)
                              }
                            }
                            onBlur={
                              () => { renderField.onBlur() }
                            }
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
                      )}
                  />
                )
              })
            }
          </form>
        </>
    )
  }
)
