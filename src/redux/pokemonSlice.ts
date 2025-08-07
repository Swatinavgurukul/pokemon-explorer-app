import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PokemonState {
  selected: any | null;
}

const initialState: PokemonState = {
  selected: null,
};

export const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {
    setSelected: (state, action: PayloadAction<any>) => {
      state.selected = action.payload;
    },
  },
});

export const { setSelected } = pokemonSlice.actions;
export default pokemonSlice.reducer;
