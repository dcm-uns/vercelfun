// /api/search.js

// Este es el manejador de la función Serverless
// Vercel inyecta los objetos request (req) y response (res)
export default function handler(req, res) {
  // Obtener el parámetro 'query' de la URL (e.g., /api/search?query=batman)
  const { query } = req.query;

  // Datos simulados (nuestro "falso buscador")
  const allMovies = [
    { id: 1, title: "Batman Begins", year: 2005 },
    { id: 2, title: "The Dark Knight", year: 2008 },
    { id: 3, title: "The Dark Knight Rises", year: 2012 },
    { id: 4, title: "Spider-Man: Homecoming", year: 2017 },
    { id: 5, title: "Avengers: Endgame", year: 2019 },
    { id: 6, title: "Tenet", year: 2020 },
  ];

  if (!query) {
    // Si no hay query, devolvemos un error 400 o la lista completa (a tu gusto)
    res.status(400).json({ error: "Missing 'query' parameter." });
    return;
  }

  // Filtrar las películas basándose en el query
  const results = allMovies.filter(movie =>
    movie.title.toLowerCase().includes(query.toLowerCase())
  );

  // Configurar las cabeceras CORS para permitir peticiones desde localhost
  // Esto es crucial para que tu frontend local pueda acceder.
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Devolver los resultados en formato JSON con un código 200 OK
  res.status(200).json({ query, results, count: results.length });
}
