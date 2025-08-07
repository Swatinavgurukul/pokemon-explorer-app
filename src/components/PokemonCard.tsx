import React from 'react';
import { Pokemon } from '../types/pokemon';
import './PokemonCard.css';
import { useDispatch } from 'react-redux';
import { setSelected } from '../redux/pokemonSlice';

const fallback = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/480px-No_image_available.svg.png';

const PokemonCard = ({ pokemon }: { pokemon: Pokemon }) => {
  const dispatch = useDispatch();

  return (
    <div className="pokemon-card" onClick={() => dispatch(setSelected(pokemon))}>
      <img
        src={pokemon.sprite || fallback}
        alt={pokemon.key}
        onError={(e) => ((e.target as HTMLImageElement).src = fallback)}
      />
      <h4>{pokemon.species}</h4>
      <p>#{pokemon.num}</p>
    </div>
  );
};

export default PokemonCard;
