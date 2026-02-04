# Pokédex App

Una aplicación web para explorar Pokémon usando datos de la [PokeAPI](https://pokeapi.co/).

## QUE ES?

Esta es una Pokédex digital que te permite:
- Ver una lista de Pokémon con sus imágenes y tipos
- Hacer clic en cualquier Pokémon para ver más detalles
- Ver información como altura, peso y experiencia base

## Tecnologias

- **Next.js** - Framework React para la web
- **TypeScript** - JavaScript con tipos
- **Tailwind CSS** - Estilos y responsividad
- **PokeAPI** - Base de datos de Pokémon

```

### ¿Cómo funciona las rutas dinámicas?

- **`/pokemon`** - Muestra todos los Pokémon
- **`/pokemon/1`** - Muestra detalles del Pokémon #1 (Bulbasaur)
- **`/pokemon/25`** - Muestra detalles del Pokémon #25 (Pikachu)

La carpeta `[id]` en Next.js permite crear rutas dinámicas, así cada Pokémon tiene su propia página.

```bash
npm install
npm run dev
```

Luego abre [http://localhost:3000](http://localhost:3000)

## Desplegado en:

Disponible en Vercel: [my-app-pokemon-api.vercel.app](https://my-app-pokemon-api.vercel.app)

