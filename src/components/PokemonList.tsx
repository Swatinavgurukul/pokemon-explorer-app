import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_ALL_POKEMON } from '../graphql/queries';
import PokemonCard from './PokemonCard';
import './PokemonList.css';

const PokemonList = () => {
  const take = 20;
  const [offset, setOffset] = useState(92);
  const [pokemonList, setPokemonList] = useState<any[]>([]);
  const [hasMore, setHasMore] = useState(true);

  const { loading, error, data, fetchMore } = useQuery(GET_ALL_POKEMON, {
    variables: { offset, take },
    notifyOnNetworkStatusChange: true,
  });

  useEffect(() => {
    if (data?.getAllPokemon) {
        console.log('Fetched Pokémon:', data);
      // Append new data to existing list
      setPokemonList((prev) => [...prev, ...data.getAllPokemon]);

      // Stop fetching when no more data
      if (data.getAllPokemon.length < take) {
        setHasMore(false);
      }
    }
  }, [data]);

  const observer = useRef<IntersectionObserver | null>(null);
  const lastPokemonRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loading || !hasMore) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          fetchMore({
            variables: {
              offset: offset + take,
              take,
            },
          }).then(() => setOffset((prev) => prev + take));
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, hasMore, offset, fetchMore]
  );

  if (error) return <p>Error loading Pokémon.</p>;

  return (
    <div className="gallery">
      {pokemonList.map((pokemon: any, index: number) => {
        if (index === pokemonList.length - 1) {
          return (
            <div ref={lastPokemonRef} key={pokemon.key}>
              <PokemonCard pokemon={pokemon} />
            </div>
          );
        }
        return <PokemonCard key={pokemon.key} pokemon={pokemon} />;
      })}
      {loading && <p>Loading more Pokémon...</p>}
      {!hasMore && <p style={{ textAlign: 'center' }}>No more Pokémon to load.</p>}
    </div>
  );
};

export default PokemonList;
