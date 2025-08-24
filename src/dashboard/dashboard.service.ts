import { Injectable } from '@nestjs/common';
import { MoviesService } from '../movies/movies.service';
import { ActorsService } from '../actors/actors.service';
import { GenresService } from '../genres/genres.service';
import { Movie } from '../movies/movie.entity';

export interface DashboardStats {
  totalMovies: number;
  totalActors: number;
  totalGenres: number;
  recentMovies: Movie[];
  popularMovies: Movie[];
}

export interface GenreMovieStats {
  genre: string;
  count: number;
  movies: Movie[];
}

@Injectable()
export class DashboardService {
  constructor(
    private readonly moviesService: MoviesService,
    private readonly actorsService: ActorsService,
    private readonly genresService: GenresService,
  ) {}

  async getStats(): Promise<DashboardStats> {
    try {
      const [moviesResult, actorsResult, genres] = await Promise.all([
        this.moviesService.findAll(),
        this.actorsService.findAll(),
        this.genresService.findAll(),
      ]);

      const recentMovies = await this.moviesService.getRecentReleases(5);
      const popularMovies = await this.moviesService.getPopular(5);

      return {
        totalMovies: moviesResult.total,
        totalActors: actorsResult.total,
        totalGenres: genres.length,
        recentMovies,
        popularMovies,
      };
    } catch (error) {
      console.error('Dashboard stats error:', error);
      return {
        totalMovies: 0,
        totalActors: 0,
        totalGenres: 0,
        recentMovies: [],
        popularMovies: [],
      };
    }
  }

  async getMoviesByGenre(): Promise<GenreMovieStats[]> {
    const genres = await this.genresService.findAll();
    const result: GenreMovieStats[] = [];

    for (const genre of genres) {
      try {
        const movies = await this.moviesService.getByGenre(genre.name, 5);
        result.push({
          genre: genre.name,
          count: movies.length,
          movies: movies.slice(0, 3),
        });
      } catch (error) {
        result.push({
          genre: genre.name,
          count: 0,
          movies: [],
        });
      }
    }

    return result;
  }
}
