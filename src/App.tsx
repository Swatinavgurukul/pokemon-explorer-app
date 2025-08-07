// src/App.tsx
import React from 'react';
import { ApolloProvider } from '@apollo/client';
import { Provider } from 'react-redux';
import { client } from './apollo/client';
import { store } from './redux/store';
import PokemonList from './components/PokemonList';

function App() {
  return (
    <ApolloProvider client={client}>
      <Provider store={store}>
        <div style={{ padding: 20 }}>
          <h2>Pokémon Gallery</h2>
          <PokemonList />
        </div>
      </Provider>
    </ApolloProvider>
  );
}

export default App;
