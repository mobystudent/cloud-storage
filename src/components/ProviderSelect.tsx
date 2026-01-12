import Select, { components } from 'react-select';
import type { SingleValue, OptionProps, SingleValueProps, ClassNamesConfig } from 'react-select';
import type { Provider, ProviderId } from '../types/provider'
import aws from '../assets/images/providers/aws@2x.png'
import googleCloud from '../assets/images/providers/google-cloud@2x.png'

type ProviderOption = {
  value: ProviderId
  label: string
  image: string
}

const selectClassNames: ClassNamesConfig<ProviderOption, false> = {
  control: ({ isFocused }) => `flex min-h-[36px] rounded-md border p-1.5 bg-white cursor-pointer
    ${ isFocused ? 'border-[var(--color-light-primary-200)] ring-1 ring-[var(--color-light-primary-200-op-20)]' : 'border-[var(--color-light-gray-200)]' }`,
  menu: () => 'mt-1 rounded-[10px] p-2 bg-white max-h-[360px] shadow-[0_14px_34px_-6px_rgba(6,14,30,0.25),0_-2px_14px_-4px_rgba(6,14,30,0.08)]',
  menuList: () => 'flex flex-col gap-[1px]',
  option: ({ isFocused, isSelected }) => `flex gap-x-2 cursor-pointer items-center p-1.5 rounded-md
    ${ isFocused ? 'bg-[var(--color-light-gray-50)]' : '' }
    ${ isSelected ? 'bg-[var(--color-light-gray-100)]' : '' }`,
  dropdownIndicator: () => 'text-[var(--color-light-gray-500)] hover:text-[var(--color-light-gray-200)] cursor-pointer'
}

const providersData: Provider[] = [
  {
    id: 'aws',
    title: 'AWS',
    image: aws
  },
  {
    id: 'gcp',
    title: 'Google Cloud',
    image: googleCloud
  }
];

const options: ProviderOption[] = providersData.map((provider) => ({
  value: provider.id,
  label: provider.title,
  image: provider.image
}));

const customSingleValue = (props: SingleValueProps<ProviderOption>) => {
  const { data } = props

  return (
      <components.SingleValue {...props}>
        <div className="flex items-center gap-x-2 cursor-pointer">
          <picture className="w-6 h-6 inline-flex items-center justify-center rounded-[5px]">
            <img className="max-w-4" src={ data.image } alt={ data.label } />
          </picture>
          <span>{ data.label }</span>
        </div>
      </components.SingleValue>
  )
}

const customOption = (props: OptionProps<ProviderOption>) => {
  const { isSelected, data } = props;

  return (
      <components.Option {...props}>
        <picture
          className={`w-6 h-6 inline-flex items-center justify-center rounded-[5px]
            ${ isSelected ? 'bg-white' : 'bg-[var(--color-light-gray-100)]' }
          `}
        >
          <img className="max-w-4" src={ data.image } alt={ data.label } />
        </picture>
        <span className="ml-2">{ data.label }</span>
      </components.Option>
  );
};

export function ProviderSelect({ value, onChange }: {
  value: ProviderId
  onChange: (v: ProviderId) => void
}) {
  const selectedOption = options.find((option) => option.value === value) ?? null
  const handleChange = (option: SingleValue<ProviderOption>) => {
    if (option) {
      onChange(option.value)
    }
  }

  return (
    <Select<ProviderOption, false>
      unstyled
      value={ selectedOption }
      onChange={ handleChange }
      options={ options }
      classNames={ selectClassNames }
      components={{
        Option: customOption,
        SingleValue: customSingleValue
      }}
      isSearchable={ false }
    />
  )
}