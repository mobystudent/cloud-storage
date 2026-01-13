import { useState, useRef } from 'react'
import { ProviderSelect } from './ProviderSelect'
import { ProviderForm } from './ProviderForm'
import type { ProviderFormHandle } from './ProviderForm'
import { ProvidersList } from './ProvidersList'
import type { ProviderId, DestinationConfig } from '../types/provider'
import { PROVIDER_CONFIGS } from '../data/providers.config'

export function Storage() {
  const [ providerId, setProviderId ] = useState<ProviderId | null>(null);
  const [ result, setResult ] = useState<DestinationConfig | null>(null)
  const formRef = useRef<ProviderFormHandle>(null)

  async function handleSave() {
    if (!providerId || !formRef.current) return

    await formRef.current.submit()
  }

  return (
    <div className="grid grid-rows-[auto_minmax(100px,1fr)_auto] gap-y-5 w-full max-w-[550px] min-h-[325px] mx-auto p-5 rounded-lg border border-[var(--color-light-gray-200)] @max-[500px]:px-[15px]">
      <h2 className="text-[16px] leading-[22px] font-medium">Third-Party Storage</h2>
      <div className="flex flex-col gap-y-2">
        <h3 className="font-medium">Choose Provider</h3>
        {
          providerId ? (
              <>
                <ProviderSelect
                  value={ providerId }
                  onChange={
                    (id) => {
                      setProviderId(id);
                      setResult(null);
                    }
                  }
                />
                <ProviderForm
                  ref={ formRef }
                  key={ providerId }
                  provider={ PROVIDER_CONFIGS[providerId] }
                  onSubmitFormData={ async (values) => {
                    const dataFromFrom = PROVIDER_CONFIGS[providerId].buildDestination(values);

                    setResult(dataFromFrom);
                    return dataFromFrom;
                  }}
                />
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 max-h-[200px] overflow-y-auto @max-[500px]:grid-cols-1">
                <ProvidersList onSelect={ setProviderId }/>
              </div>
            )
        }
      </div>
      <div className="flex justify-end gap-x-2.5 @max-[500px]:justify-center">
        <button className="font-medium px-4 py-2 rounded-md border border-[var(--color-light-gray-200)] bg-white cursor-pointer transition-colors duration-250 ease-in-out hover:bg-[var(--color-light-gray-200)]"
          type="button"
          onClick={ () => {
            setProviderId(null);
            setResult(null);
          }}
        >
          Cancel
        </button>
        <button className="font-medium px-4 py-2 rounded-md border border-[var(--color-light-gray-200)] bg-white cursor-pointer transition-colors duration-250 ease-in-out hover:bg-[var(--color-light-gray-200)] disabled:bg-[var(--color-light-gray-50)] disabled:text-[var(--color-light-gray-200)] disabled:cursor-not-allowed"
          type="button"
          disabled={ !providerId }
          onClick={ handleSave }
        >
          Save
        </button>
      </div>
      { result && (
        <pre className="mt-4 bg-gray-100 p-3 rounded">
          { JSON.stringify(result, null, 2 )}
        </pre>
      ) }
    </div>
  )
}