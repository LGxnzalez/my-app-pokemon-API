'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Pokemon {
  id: number;
  name: string;
  sprites: {
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
}

export default function PokemonList() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        // Obtener los primeros 12 pokémon
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=12');
        const data = await response.json();

        // Obtener detalles de cada pokémon
        const pokemonDetails = await Promise.all(
          data.results.map((p: { name: string }) =>
            fetch(`https://pokeapi.co/api/v2/pokemon/${p.name}`).then((res) =>
              res.json()
            )
          )
        );

        setPokemon(pokemonDetails);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching pokemon:', error);
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-600 to-red-700">
        <p className="text-2xl font-bold text-white">Cargando Pokémon...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 to-red-700 py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-white text-5xl sm:text-6xl font-black mb-2" style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.3)' }}>
            POKÉDEX
          </h1>
        </div>

        {/* Grid con responsividad */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pokemon.map((p) => (
            <Link key={p.id} href={`/pokemon/${p.id}`}>
              <div className="bg-gradient-to-b from-red-600 to-red-700 rounded-2xl shadow-2xl hover:shadow-3xl transition-transform hover:scale-105 overflow-hidden cursor-pointer transform border-4 border-red-800">
                {/* Header rojo */}
                <div className="bg-red-700 p-4 flex justify-between items-center border-b-4 border-red-800">
                  <h2 className="text-white font-bold text-xl capitalize">
                    {p.name}
                  </h2>
                  <span className="bg-yellow-300 text-red-700 px-3 py-1 rounded-full font-bold text-sm">
                    #{String(p.id).padStart(3, '0')}
                  </span>
                </div>

                {/* Imagen del pokémon en fondo blanco */}
                <div className="bg-white p-6 sm:p-8 flex items-center justify-center min-h-[220px] sm:min-h-[240px]">
                  {p.sprites?.other?.['official-artwork']?.front_default ? (
                    <img
                      src={p.sprites.other['official-artwork'].front_default}
                      alt={p.name}
                      className="w-40 h-40 sm:w-48 sm:h-48 object-contain"
                    />
                  ) : (
                    <div className="text-gray-400">No image</div>
                  )}
                </div>

                {/* Información del pokémon */}
                <div className="bg-gradient-to-b from-red-600 to-red-700 p-4 sm:p-5 border-t-4 border-red-800">
                  {/* Tipos */}
                  <div className="flex gap-2 flex-wrap justify-center">
                    {p.types?.map((t) => (
                      <span
                        key={t.type.name}
                        className="inline-block px-3 py-1 bg-yellow-300 text-red-700 font-bold text-xs sm:text-sm rounded-lg border-2 border-yellow-400 capitalize"
                      >
                        {t.type.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
