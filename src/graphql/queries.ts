import { gql } from '@apollo/client';

export const GET_ALL_POKEMON = gql`
  query GetAllPokemon($offset: Int!, $take: Int!) {
    getAllPokemon(offset: $offset, take: $take) {
      num
      key
      species
      sprite
    }
  }
`;
