import React, { Fragment } from 'react'
import { Link } from 'gatsby'
import { Layout } from '../components/Layout'

const typeColors = {
  fire: 'bg-[#ed6d12]',
  grass: 'bg-[#216353]',
  ice: 'bg-[#7ecece]',
  poison: 'bg-[#923a92]',
  water: 'bg-[#3282b8]',
  electric: 'bg-[#f6c913]',
  fairy: 'bg-[#e87890]',
  fighting: 'bg-[#ae2a24]',
  flying: 'bg-[#8e6feb]',
  psychic: 'bg-[#f73670]',
  rock: 'bg-[#a48f32]',
  bug: 'bg-[#97a51d]',
  dark: 'bg-[#644e40]'
}

const renderType = (type) => (
  <Link to={`/${type.toLowerCase()}`} key={type}>
    <span className={`mr-4 inline-block bg-orange-500 px-3 py-2 font-sans text-xl text-white ${typeColors[type.toLowerCase()] ?? ''}`}>
      {type}
    </span>
  </Link>
)

const renderTypes = ({ heading, types }) => types && (
  <>
    {heading && <h2 className="mb-3 mt-5 text-2xl font-bold">{heading}</h2>}
    {types.map(renderType)}
  </>
)

const SinglePokemon = ({ pageContext: { data: pokemon } }) => {
  const { evolutions, image, maxCP, maxHP, name, resistant, types, weaknesses } = pokemon
  return (
    <Layout>
      <article className="mx-auto h-full max-w-[1200px] rounded-sm bg-white p-[30px] shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)]">
        <h1 className="mb-4 mt-0 text-3xl font-bold">{name}</h1>
        {renderTypes({ types })}
        <div className="text-center">
          <img className="mx-auto max-w-full" src={image} alt={name}/>
        </div>
        <h3 className="mb-2 mt-0 text-lg font-bold">Max CP: {maxCP}</h3>
        <h3 className="mb-2 mt-0 text-lg font-bold">Max HP: {maxHP}</h3>
        {renderTypes({ heading: 'Resistances', types: resistant })}
        {renderTypes({ heading: 'Weaknessess', types: weaknesses })}
        {evolutions && (
          <>
            <h2 className="mb-3 mt-5 text-2xl font-bold">Evolutions</h2>
            <div className="flex flex-wrap gap-[30px]">
              {evolutions.map(evolution => (
                <Fragment key={evolution.name}>
                  <div>
                    <Link to={`/${evolution.name.toLowerCase()}`} key={evolution.name}>
                      <h3 className="mb-2 mt-0 text-xl font-bold">{evolution.name}</h3>
                    </Link>
                    <div>
                      {evolution.types.map(renderType)}
                    </div>
                    <img className="mt-[30px] h-[200px] w-[200px]" src={evolution.image} alt={evolution.name} />
                  </div>
                </Fragment>
              ))}
            </div>
          </>
        )}
      </article>
    </Layout>
  )
}

export default SinglePokemon
