# ChromaticsAI Movie Database API Documentation

## Overview
This is a comprehensive NestJS-based movie database API with Elasticsearch integration for powerful search capabilities. The API provides CRUD operations for movies, actors, and genres, along with advanced search and analytics features.

## Base URL
```
http://localhost:3000
```

## Authentication
Currently, the API does not require authentication. All endpoints are publicly accessible.

## API Endpoints

### Movies API (`/api/movies`)

#### Get All Movies
- **GET** `/api/movies`
- **Query Parameters:**
  - `page` (optional): Page number for pagination (default: 1)
  - `limit` (optional): Number of items per page (default: 10, max: 50)
- **Response:** Paginated list of movies with actors and genres

#### Get Popular Movies
- **GET** `/api/movies/popular`
- **Query Parameters:**
  - `limit` (optional): Number of movies to return (default: 10)
- **Response:** List of popular movies sorted by vote count and rating

#### Get Recent Movies
- **GET** `/api/movies/recent`
- **Query Parameters:**
  - `limit` (optional): Number of movies to return (default: 10)
- **Response:** List of recently added movies

#### Get Movies by Genre
- **GET** `/api/movies/genre/:genreName`
- **Path Parameters:**
  - `genreName`: Name of the genre (e.g., "action", "drama")
- **Query Parameters:**
  - `page` (optional): Page number for pagination
  - `limit` (optional): Number of items per page
- **Response:** Paginated list of movies in the specified genre

#### Get Movie by ID
- **GET** `/api/movies/:id`
- **Path Parameters:**
  - `id`: Movie ID
- **Response:** Single movie with full details including actors and genres

#### Create Movie
- **POST** `/api/movies`
- **Request Body:**
```json
{
  "title": "string (required)",
  "description": "string (optional)",
  "overview": "string (optional)",
  "release_date": "string (optional, ISO date)",
  "rating": "number (optional, 0-10)",
  "vote_count": "number (optional)",
  "poster_url": "string (optional)",
  "backdrop_url": "string (optional)",
  "runtime": "number (optional)",
  "status": "string (optional)",
  "budget": "number (optional)",
  "revenue": "number (optional)",
  "original_language": "string (optional)",
  "tagline": "string (optional)",
  "adult": "boolean (optional)",
  "tmdb_id": "string (optional)",
  "imdb_id": "string (optional)"
}
```

#### Update Movie
- **PATCH** `/api/movies/:id`
- **Path Parameters:**
  - `id`: Movie ID
- **Request Body:** Partial movie object (same fields as create, all optional)

#### Delete Movie
- **DELETE** `/api/movies/:id`
- **Path Parameters:**
  - `id`: Movie ID

### Actors API (`/api/actors`)

#### Get All Actors
- **GET** `/api/actors`
- **Query Parameters:**
  - `page` (optional): Page number for pagination
  - `limit` (optional): Number of items per page
- **Response:** Paginated list of actors with their movies

#### Search Actors
- **GET** `/api/actors/search`
- **Query Parameters:**
  - `q`: Search query for actor name or biography
  - `page` (optional): Page number for pagination
  - `limit` (optional): Number of items per page
- **Response:** Paginated search results

#### Get Actor by ID
- **GET** `/api/actors/:id`
- **Path Parameters:**
  - `id`: Actor ID
- **Response:** Single actor with full details and movies

#### Create Actor
- **POST** `/api/actors`
- **Request Body:**
```json
{
  "name": "string (required)",
  "biography": "string (optional)",
  "birth_date": "string (optional, ISO date)",
  "death_date": "string (optional, ISO date)",
  "place_of_birth": "string (optional)",
  "profile_path": "string (optional)",
  "popularity": "number (optional, min: 0)",
  "gender": "number (optional, 0-3)",
  "tmdb_id": "string (optional)",
  "imdb_id": "string (optional)",
  "adult": "boolean (optional)"
}
```

#### Update Actor
- **PATCH** `/api/actors/:id`
- **Path Parameters:**
  - `id`: Actor ID
- **Request Body:** Partial actor object

#### Delete Actor
- **DELETE** `/api/actors/:id`
- **Path Parameters:**
  - `id`: Actor ID

### Genres API (`/api/genres`)

#### Get All Genres
- **GET** `/api/genres`
- **Response:** List of all genres with their movies

#### Get Genre by ID
- **GET** `/api/genres/:id`
- **Path Parameters:**
  - `id`: Genre ID
- **Response:** Single genre with movies

#### Create Genre
- **POST** `/api/genres`
- **Request Body:**
```json
{
  "name": "string (required)",
  "description": "string (optional)",
  "tmdb_id": "string (optional)"
}
```

#### Update Genre
- **PATCH** `/api/genres/:id`
- **Path Parameters:**
  - `id`: Genre ID
- **Request Body:** Partial genre object

#### Delete Genre
- **DELETE** `/api/genres/:id`
- **Path Parameters:**
  - `id`: Genre ID

### Search API (`/api/search`)

#### Search Movies and Actors
- **GET** `/api/search`
- **Query Parameters:**
  - `q`: Search query
  - `page` (optional): Page number for pagination
  - `limit` (optional): Number of items per page
- **Response:** Combined search results from movies and actors using Elasticsearch

#### Get Search Suggestions
- **GET** `/api/search/suggestions`
- **Query Parameters:**
  - `q`: Partial search query
  - `limit` (optional): Number of suggestions (default: 5)
- **Response:** List of search suggestions for autocomplete

### Dashboard API (`/api/dashboard`)

#### Get Dashboard Stats
- **GET** `/api/dashboard/stats`
- **Response:** 
```json
{
  "totalMovies": "number",
  "totalActors": "number",
  "totalGenres": "number",
  "recentMovies": "Movie[]",
  "popularMovies": "Movie[]",
  "popularActors": "Actor[]"
}
```

#### Get Movies by Genre Distribution
- **GET** `/api/dashboard/movies-by-genre`
- **Response:** List of genres with movie counts for analytics

## Frontend Pages (HTML Templates)

### Homepage
- **GET** `/`
- **Response:** HTML homepage with featured content

### Search Page
- **GET** `/search?q={query}`
- **Query Parameters:**
  - `q`: Search query
- **Response:** HTML search results page

### Movies Listing
- **GET** `/movies`
- **Response:** HTML page with all movies

### Movie Detail
- **GET** `/movie/:id`
- **Path Parameters:**
  - `id`: Movie ID
- **Response:** HTML movie detail page

### Actors Listing
- **GET** `/actors`
- **Response:** HTML page with all actors

### Actor Detail
- **GET** `/actor/:id`
- **Path Parameters:**
  - `id`: Actor ID
- **Response:** HTML actor detail page

### Admin Dashboard
- **GET** `/admin`
- **Response:** HTML admin dashboard with analytics

## Data Models

### Movie Model
```typescript
{
  id: number;
  title: string;
  description?: string;
  overview?: string;
  release_date?: Date;
  rating?: number;
  vote_count?: number;
  poster_url?: string;
  backdrop_url?: string;
  runtime?: number;
  status?: string;
  budget?: number;
  revenue?: number;
  original_language?: string;
  tagline?: string;
  adult?: boolean;
  tmdb_id?: string;
  imdb_id?: string;
  poster_path?: string;
  backdrop_path?: string;
  vote_average?: number;
  created_at: Date;
  updated_at: Date;
  actors?: Actor[];
  genres?: Genre[];
}
```

### Actor Model
```typescript
{
  id: number;
  name: string;
  biography?: string;
  birth_date?: Date;
  death_date?: Date;
  place_of_birth?: string;
  profile_path?: string;
  popularity?: number;
  gender?: number;
  tmdb_id?: string;
  imdb_id?: string;
  adult?: boolean;
  created_at: Date;
  updated_at: Date;
  movies?: Movie[];
}
```

### Genre Model
```typescript
{
  id: number;
  name: string;
  description?: string;
  tmdb_id?: string;
  created_at: Date;
  updated_at: Date;
  movies?: Movie[];
}
```

## Error Responses

### 400 Bad Request
```json
{
  "statusCode": 400,
  "message": ["Validation error messages"],
  "error": "Bad Request"
}
```

### 404 Not Found
```json
{
  "statusCode": 404,
  "message": "Resource not found",
  "error": "Not Found"
}
```

### 500 Internal Server Error
```json
{
  "statusCode": 500,
  "message": "Internal server error",
  "error": "Internal Server Error"
}
```

## Pagination Response Format

```json
{
  "data": ["Array of items"],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10,
    "hasNext": true,
    "hasPrev": false
  }
}
```

## Sample Data

The database comes pre-populated with sample data including:
- **Movies:** Inception, The Wolf of Wall Street, The Revenant
- **Actors:** Leonardo DiCaprio, Marion Cotillard, Tom Hardy
- **Genres:** Action, Drama, Crime, Thriller, Biography

## Technology Stack

- **Backend:** NestJS with TypeScript
- **Database:** PostgreSQL with TypeORM
- **Search:** Elasticsearch 8.8.0
- **Frontend:** Handlebars templates with Bootstrap 5
- **Container:** Docker Compose for Elasticsearch and Kibana

## Getting Started

1. **Import Postman Collection:**
   - Import `ChromaticsAI-Movie-Database-API.postman_collection.json`
   - Import `ChromaticsAI-Movie-Database.postman_environment.json`

2. **Start the Application:**
   ```bash
   npm run start:dev
   ```

3. **Access Endpoints:**
   - API Base: `http://localhost:3000`
   - Elasticsearch: `http://localhost:9200`
   - Kibana: `http://localhost:5601`

4. **Test with Sample Data:**
   - Use the provided sample IDs in the environment file
   - Movie ID 1: Inception
   - Actor ID 3: Leonardo DiCaprio

## Rate Limiting

Currently, no rate limiting is implemented. Consider adding rate limiting for production use.

## CORS

CORS is enabled for all origins. Configure appropriately for production.
