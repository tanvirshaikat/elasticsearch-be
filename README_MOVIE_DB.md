# 🎬 MovieDB - Professional Movie Database with Elasticsearch

A comprehensive movie database application built with NestJS, PostgreSQL, Elasticsearch, and Bootstrap. Features real-time search suggestions, advanced filtering, and a beautiful responsive interface.

## ✨ Features

### 🔍 **Advanced Search & Discovery**
- **Real-time search suggestions** powered by Elasticsearch
- **Fuzzy search** for typo-tolerant queries
- **Multi-field search** across movies, actors, and genres
- **Advanced filtering** by genre, year, rating, and more
- **Faceted search** with aggregated results

### 🎭 **Rich Content Management**
- **Movie Database** with comprehensive details
- **Actor Profiles** with filmography
- **Genre Classification** and organization
- **High-quality poster and backdrop images**
- **TMDB API integration** ready

### 📊 **Professional Dashboard**
- **Real-time analytics** and statistics
- **Admin panel** for content management
- **Data visualization** with charts and metrics
- **Bulk import/export** capabilities

### 🎨 **Modern UI/UX**
- **Responsive Bootstrap 5** design
- **Progressive Web App** ready
- **Dark/Light theme** support
- **Mobile-first** approach
- **Accessible** design principles

## 🛠️ Tech Stack

### Backend
- **NestJS** - Scalable Node.js framework
- **TypeScript** - Type-safe development
- **PostgreSQL** - Robust relational database
- **TypeORM** - Database ORM with migrations
- **Elasticsearch** - Advanced search engine

### Frontend
- **Bootstrap 5** - Modern CSS framework
- **Handlebars** - Server-side templating
- **Vanilla JavaScript** - No framework bloat
- **Progressive Enhancement** - Works without JS

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 13+
- Elasticsearch 8+
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   # Edit .env with your database and Elasticsearch credentials
   ```

3. **Setup databases**
   ```bash
   # Start PostgreSQL and Elasticsearch services
   # Create database: movie_db
   ```

4. **Run the application**
   ```bash
   # Development mode
   npm run start:dev
   
   # Production mode
   npm run build
   npm run start:prod
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - API: http://localhost:3000/api
   - Admin Dashboard: http://localhost:3000/admin

## 📁 Project Structure

```
src/
├── config/           # Configuration files
├── common/           # Shared utilities and decorators
├── movies/           # Movie module (entity, service, controller)
├── actors/           # Actor module
├── genres/           # Genre module
├── search/           # Elasticsearch search module
├── dashboard/        # Admin dashboard module
└── main.ts          # Application entry point

public/              # Static assets (CSS, JS, images)
views/               # Handlebars templates
├── layouts/         # Layout templates
├── partials/        # Reusable components
└── pages/           # Page templates
```

## 📚 API Documentation

### Movies API
- `GET /api/movies` - List movies with pagination and filters
- `GET /api/movies/:id` - Get movie details
- `POST /api/movies` - Create new movie (admin)
- `PUT /api/movies/:id` - Update movie (admin)
- `DELETE /api/movies/:id` - Delete movie (admin)

### Search API
- `GET /api/search?q=query` - Search movies and actors
- `GET /api/search/suggestions?q=query` - Get search suggestions

### Actors API
- `GET /api/actors` - List actors
- `GET /api/actors/:id` - Get actor details

### Dashboard API
- `GET /api/dashboard/stats` - Get database statistics

## ⚙️ Configuration

### Environment Variables

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=movie_db

# Elasticsearch Configuration
ELASTICSEARCH_NODE=http://localhost:9200
ELASTICSEARCH_USERNAME=elastic
ELASTICSEARCH_PASSWORD=changeme

# Application Configuration
PORT=3000
NODE_ENV=development
```

---

**Built with ❤️ for the Elasticsearch learning challenge**
