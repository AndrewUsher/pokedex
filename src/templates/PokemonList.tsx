import React from 'react'
import { Link, type PageProps } from 'gatsby'
import { Layout } from '../components/Layout'

const PokemonList = ({
  pageContext
}: PageProps<never, Queries.PokemonQuery>) => {
  console.log(pageContext)
  return (
    <Layout>
      <section className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5 px-4">
        {pageContext?.pokemon?.pokemons?.map((pokemon) => (
          <Link
            key={pokemon?.name ?? ''}
            to={`/${pokemon?.name?.toLowerCase()}`}
            className="rounded-sm bg-white pb-[30px] shadow-sm transition-shadow hover:shadow-xl"
          >
            <h2 className="mb-4 mt-0 text-center text-2xl font-bold">{pokemon?.name}</h2>
            <div className="text-center">
              <img className="mx-auto h-[200px] max-w-full" src={pokemon?.image ?? ''} alt={pokemon?.name ?? ''} />
            </div>
          </Link>
        ))}
      </section>
    </Layout>
  )
}

export default PokemonList
