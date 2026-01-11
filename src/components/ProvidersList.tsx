import type { Provider } from '../types/provider'
import aws from '../assets/images/providers/aws.png'
import googleCloud from '../assets/images/providers/google-cloud.png'

interface ProvidersListProps {
  onSelect: (provider: Provider) => void
}

export function ProvidersList({ onSelect }: ProvidersListProps) {
  const providersData: Provider[] = [
    {
      id: 'aws',
      title: 'AWS',
      image: aws
    },
    {
      id: 'googleCloud',
      title: 'Google Cloud',
      image: googleCloud
    }
  ];

  return (
    <>
      {
        providersData.map(provider => (
          <button
              key={ provider.id }
              className="flex flex-1 gap-x-2 p-3 rounded-md border-none bg-[var(--color-light-gray-50)] cursor-pointer transition-colors duration-250 ease-in-out hover:bg-[var(--color-light-gray-200)]"
              type="button"
              onClick={ () => onSelect(provider) }
          >
            <img className="w-5 h-5 inline-flex place-center" src={ provider.image } alt={ provider.title } />
            <span>{ provider.title }</span>
          </button>
        ))
      }
    </>
  )
}