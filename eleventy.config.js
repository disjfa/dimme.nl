import { HtmlBasePlugin } from '@11ty/eleventy'

export default async function (eleventyConfig) {
    // Configure Eleventy
    eleventyConfig.addPlugin(HtmlBasePlugin)

    eleventyConfig.setInputDirectory('_site')
    eleventyConfig.setOutputDirectory('_dist')
    eleventyConfig.addPassthroughCopy('assets')
    eleventyConfig.addPassthroughCopy('favicons')
    eleventyConfig.addLayoutAlias('base', 'layouts/base.njk')
}
export const config = {
    pathPrefix: '/',
    htmlTemplateEngine: 'njk',
}
