// @ts-check

import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'
import globals from 'globals'

export default defineConfig({
    files: ['**/*.{js,mjs,ts}'],
    extends: [js.configs.recommended, tseslint.configs.recommended],

    languageOptions: {
        globals: {
            ...globals.node,
            ...globals.jest,
        },
    },

    ignores: ['dist', 'node_modules'],
})
