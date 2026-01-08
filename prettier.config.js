// prettier.config.js, .prettierrc.js, prettier.config.mjs, or .prettierrc.mjs

/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
 */
const config = {
    trailingComma: 'es5',
    tabWidth: 4,
    semi: false,
    singleQuote: true,
    plugins: ['prettier-plugin-jinja-template'],
    overrides: [
        {
            files: ['*.njk'],
            options: {
                parser: 'jinja-template',
            },
        },
    ],
}

export default config
