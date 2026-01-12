import { useState } from 'react'
import { ProviderSelect } from './ProviderSelect'
import { ProvidersList } from './ProvidersList'
import type { ProviderId } from '../types/provider'

export function Storage() {
  const [ providerId, setProviderId ] = useState<ProviderId | null>(null);

  console.log(providerId)

  return (
    <div className="grid grid-rows-[auto_minmax(100px,1fr)_auto] gap-y-5 w-full max-w-[550px] min-h-[325px] mx-auto p-5 rounded-lg border border-[var(--color-light-gray-200)]">
      <h2 className="m-0 text-[16px] leading-[22px] font-medium">Third-Party Storage</h2>
      <div className="flex flex-col gap-y-2">
        <h3 className="m-0 font-medium">Choose Provider</h3>
        {
          providerId ? (
            <ProviderSelect
              value={ providerId }
              onChange={ setProviderId }
              />
            ) : (
              <div className="grid grid-cols-2 gap-2.5 max-h-[200px] overflow-y-auto">
                <ProvidersList onSelect={ setProviderId }/>
              </div>
            )
        }
      </div>
      <div className="flex justify-end gap-x-2.5">
        <button className="font-medium px-4 py-2 rounded-md border border-[var(--color-light-gray-200)] bg-white cursor-pointer transition-colors duration-250 ease-in-out hover:bg-[var(--color-light-gray-200)]"
          type="button"
          onClick={ () => setProviderId(null) }
        >
          Cancel
        </button>
        <button className="font-medium px-4 py-2 rounded-md border border-[var(--color-light-gray-200)] bg-white cursor-pointer transition-colors duration-250 ease-in-out hover:bg-[var(--color-light-gray-200)] disabled:bg-[var(--color-light-gray-50)] disabled:text-[var(--color-light-gray-200)] disabled:cursor-not-allowed"
          type="button"
          disabled={ !providerId }
        >
          Save
        </button>
      </div>
    </div>
  )
}