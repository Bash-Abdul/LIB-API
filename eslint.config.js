// import js from '@eslint/js'

// export default [
//     js.configs.recommended,
//     {
//         rules: {
//             'no-unused-vars': 'warn',
//             'no-console': 'warn',
//             'prefer-const': 'error'
//         }
//     }
// ]

export default [
    js.configs.recommended,
    {
        languageOptions: {
            globals: {
                console: 'readonly',
                process: 'readonly'
            }
        },
        rules: {
            'no-unused-vars': 'warn',
            'no-console': 'warn',
            'prefer-const': 'error'
        }
    }
]