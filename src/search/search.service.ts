import { Injectable, Logger } from '@nestjs/common';
import { ElasticsearchService } from '@nestjs/elasticsearch';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Movie } from '../movies/movie.entity';
import { Actor } from '../actors/actor.entity';
import { Genre } from '../genres/genre.entity';

export interface SearchSuggestion {
  text: string;
  type: 'movie' | 'actor' | 'genre';
  id: number;
}

export interface SearchResult {
  movies: any[];
  actors: any[];
  total: number;
  suggestions: SearchSuggestion[];
}

@Injectable()
export class SearchService {
  private readonly logger = new Logger(SearchService.name);
  private elasticsearchAvailable = false;

  constructor(
    private readonly elasticsearchService: ElasticsearchService,
    @InjectRepository(Movie)
    private readonly movieRepository: Repository<Movie>,
    @InjectRepository(Actor)
    private readonly actorRepository: Repository<Actor>,
    @InjectRepository(Genre)
    private readonly genreRepository: Repository<Genre>,
  ) {
    this.checkElasticsearchConnection();
  }

  async checkElasticsearchConnection() {
    try {
      await this.elasticsearchService.ping();
      this.elasticsearchAvailable = true;
      this.logger.log('✅ Elasticsearch connection established');
    } catch (error) {
      this.logger.warn('❌ Elasticsearch not available, falling back to database search');
      this.elasticsearchAvailable = false;
    }
  }

  async search(query: string, limit: number = 20): Promise<SearchResult> {
    // Use database search for now to avoid ES8 compatibility issues
    return await this.searchWithDatabase(query, limit);
  }

  private async searchWithDatabase(query: string, limit: number): Promise<SearchResult> {
    try {
      const searchTerm = `%${query.toLowerCase()}%`;
      
      // Search movies using QueryBuilder for better control
      const movies = await this.movieRepository
        .createQueryBuilder('movie')
        .leftJoinAndSelect('movie.genres', 'genres')
        .leftJoinAndSelect('movie.actors', 'actors')
        .where('LOWER(movie.title) LIKE :searchTerm', { searchTerm })
        .orWhere('LOWER(movie.description) LIKE :searchTerm', { searchTerm })
        .orWhere('LOWER(movie.overview) LIKE :searchTerm', { searchTerm })
        .take(limit)
        .getMany();

      // Search actors using QueryBuilder for better control
      const actors = await this.actorRepository
        .createQueryBuilder('actor')
        .leftJoinAndSelect('actor.movies', 'movies')
        .where('LOWER(actor.name) LIKE :searchTerm', { searchTerm })
        .orWhere('LOWER(actor.biography) LIKE :searchTerm', { searchTerm })
        .take(limit)
        .getMany();

      return {
        movies: movies.map(movie => ({
          id: movie.id,
          title: movie.title,
          description: movie.description,
          overview: movie.overview,
          release_date: movie.release_date,
          rating: movie.rating,
          poster_url: movie.poster_url,
          genres: movie.genres,
          actors: movie.actors
        })),
        actors: actors.map(actor => ({
          id: actor.id,
          name: actor.name,
          biography: actor.biography,
          birth_date: actor.birth_date,
          profile_path: actor.profile_path,
          movies: actor.movies
        })),
        total: movies.length + actors.length,
        suggestions: []
      };
    } catch (error) {
      this.logger.error('Database search failed:', error);
      return {
        movies: [],
        actors: [],
        total: 0,
        suggestions: []
      };
    }
  }

  async getSuggestions(query: string): Promise<SearchSuggestion[]> {
    return await this.getDatabaseSuggestions(query);
  }

  private async getDatabaseSuggestions(query: string): Promise<SearchSuggestion[]> {
    const suggestions: SearchSuggestion[] = [];

    try {
      // Get movie suggestions
      const movies = await this.movieRepository.find({
        where: { title: Like(`%${query}%`) },
        take: 5
      });

      movies.forEach(movie => {
        suggestions.push({
          text: movie.title,
          type: 'movie',
          id: movie.id
        });
      });

      // Get actor suggestions
      const actors = await this.actorRepository.find({
        where: { name: Like(`%${query}%`) },
        take: 5
      });

      actors.forEach(actor => {
        suggestions.push({
          text: actor.name,
          type: 'actor',
          id: actor.id
        });
      });

    } catch (error) {
      this.logger.error('Failed to get suggestions:', error);
    }

    return suggestions.slice(0, 10);
  }
}
