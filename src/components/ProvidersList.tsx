import type { ProviderId } from '../types/provider'
import { PROVIDER_CONFIGS } from '../data/providers.config'

interface ProvidersListProps {
  onSelect: (providerId: ProviderId) => void
}

export function ProvidersList({ onSelect }: ProvidersListProps) {
  return (
    <>
      {
        Object.values(PROVIDER_CONFIGS).map((provider) => (
          <button
            key={ provider.id }
            className="flex flex-1 items-center gap-x-2 p-3 rounded-md border-none bg-[var(--color-light-gray-50)] cursor-pointer transition-colors duration-250 ease-in-out hover:bg-[var(--color-light-gray-200)]"
            type="button"
            onClick={ () => onSelect( provider.id ) }
          >
            <picture className="w-5 h-5 inline-flex items-center justify-center">
              <img className="max-w-4.5" src={ provider.image } alt={ provider.title } />
            </picture>
            <span>{ provider.title }</span>
          </button>
        ))
      }
    </>
  )
}