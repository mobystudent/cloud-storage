export default {
    content: [
        './index.html',
        './src/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                'light-gray-50': 'rgb(var(--color-light-gray-50) / <alpha-value>)',
                'light-gray-100': 'rgb(var(--color-light-gray-100) / <alpha-value>)',
                'light-gray-200': 'rgb(var(--color-light-gray-200) / <alpha-value>)',
                'light-gray-500': 'rgb(var(--color-light-gray-500) / <alpha-value>)',
                'light-gray-600': 'rgb(var(--color-light-gray-600) / <alpha-value>)',
                'light-gray-900': 'rgb(var(--color-light-gray-900) / <alpha-value>)',
                'light-primary-200': 'rgb(var(--color-light-primary-200) / <alpha-value>)',
            },
        },
    },
}