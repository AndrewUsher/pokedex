import { GatsbyConfig } from 'gatsby'

export default {
  graphqlTypegen: true,
  polyfill: false,
  plugins: [
    {
      resolve: 'gatsby-source-graphql',
      options: {
        typeName: 'POKEMON',
        fieldName: 'pokemon',
        url: 'https://graphql-pokemon2.vercel.app/'
      }
    },
    'gatsby-plugin-postcss'
  ]
} satisfies GatsbyConfig
