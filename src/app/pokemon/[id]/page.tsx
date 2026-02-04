'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

interface Stat {
  stat: {
    name: string;
  };
  base_stat: number;
}

interface Ability {
  ability: {
    name: string;
  };
  is_hidden: boolean;
}

interface Type {
  type: {
    name: string;
  };
}

interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites: {
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  stats: Stat[];
  abilities: Ability[];
  types: Type[];
}

export default function PokemonDetail() {
  const params = useParams();
  const id = params.id as string;
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await response.json();
        setPokemon(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching pokemon:', error);
        setLoading(false);
      }
    };

    fetchPokemon();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-600 to-red-700">
        <p className="text-2xl font-bold text-white">Cargando...</p>
      </div>
    );
  }

  if (!pokemon) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-600 to-red-700">
        <p className="text-2xl font-bold text-white">Pokémon no encontrado</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 to-red-700 py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Botón atrás */}
        <Link href="/pokemon">
          <button className="mb-8 px-6 py-3 bg-red-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors border-2 border-white-800">
             VOLVER AL POKEDEX
          </button>
        </Link>

        {/* Contenedor principal - Estilo Pokédex */}
        <div className="bg-gradient-to-b from-red-600 to-red-700 rounded-3xl shadow-2xl overflow-hidden border-4 border-red-800">
          {/* Header */}
          <div className="bg-gradient-to-r from-red-700 to-red-800 p-6 sm:p-8 border-b-4 border-red-800">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white capitalize mb-2" style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.5)' }}>
              {pokemon.name}
            </h1>
            <p className="text-yellow-300 text-xl sm:text-2xl font-bold">
              POKÉDEX #{String(pokemon.id).padStart(4, '0')}
            </p>
          </div>

          {/* Contenido */}
          <div className="bg-white p-6 sm:p-8">
            {/* Grid responsivo */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Imagen */}
              <div className="flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border-4 border-gray-200">
                {pokemon.sprites?.other?.['official-artwork']?.front_default ? (
                  <img
                    src={pokemon.sprites.other['official-artwork'].front_default}
                    alt={pokemon.name}
                    className="w-56 h-56 sm:w-72 sm:h-72 object-contain drop-shadow-lg"
                  />
                ) : (
                  <div className="text-gray-400 text-xl">Sin imagen</div>
                )}
              </div>

              {/* Información */}
              <div className="space-y-6">
                {/* Tipos */}
                <div className="bg-red-100 p-4 rounded-xl border-3 border-red-300">
                  <h2 className="text-lg sm:text-xl font-black text-red-700 mb-3 uppercase">
                    Tipo
                  </h2>
                  <div className="flex gap-3 flex-wrap">
                    {pokemon.types?.map((t) => (
                      <span
                        key={t.type.name}
                        className="inline-block px-4 py-2 bg-red-600 text-white font-white rounded-lg border-2 border-red-800 capitalize text-sm sm:text-base uppercase"
                      >
                        {t.type.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-4 rounded-xl border-3 border-blue-300">
                    <p className="text-blue-700 font-black text-xs uppercase">Altura</p>
                    <p className="text-2xl font-black text-blue-900 mt-2">
                      {(pokemon.height / 10).toFixed(1)}m
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-green-100 to-green-50 p-4 rounded-xl border-3 border-green-300">
                    <p className="text-green-700 font-black text-xs uppercase">Peso</p>
                    <p className="text-2xl font-black text-green-900 mt-2">
                      {(pokemon.weight / 10).toFixed(1)}kg
                    </p>
                  </div>
                </div>

                {/* Experiencia */}
                <div className="bg-gradient-to-br from-purple-100 to-purple-50 p-5 rounded-xl border-3 border-purple-300">
                  <p className="text-purple-700 font-black text-xs uppercase">Experiencia Base</p>
                  <p className="text-3xl font-black text-purple-900 mt-2">
                    {pokemon.base_experience}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
