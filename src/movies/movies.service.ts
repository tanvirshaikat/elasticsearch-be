import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Not, IsNull } from 'typeorm';
import { Movie } from './movie.entity';
import { CreateMovieDto, UpdateMovieDto } from './dto/movie.dto';
import { Actor } from '../actors/actor.entity';
import { Genre } from '../genres/genre.entity';

export interface MovieSearchOptions {
  page?: number;
  limit?: number;
  search?: string;
  genre?: string;
  year?: number;
  rating?: number;
}

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private movieRepository: Repository<Movie>,
    @InjectRepository(Actor)
    private actorRepository: Repository<Actor>,
    @InjectRepository(Genre)
    private genreRepository: Repository<Genre>,
  ) {}

  async create(createMovieDto: CreateMovieDto): Promise<Movie> {
    const movie = this.movieRepository.create(createMovieDto);

    if (createMovieDto.actorIds && createMovieDto.actorIds.length > 0) {
      movie.actors = await this.actorRepository.findByIds(createMovieDto.actorIds);
    }

    if (createMovieDto.genreIds && createMovieDto.genreIds.length > 0) {
      movie.genres = await this.genreRepository.findByIds(createMovieDto.genreIds);
    }

    return this.movieRepository.save(movie);
  }

  async findAll(options: MovieSearchOptions = {}): Promise<{ movies: Movie[]; total: number }> {
    const { page = 1, limit = 20, search, genre, year, rating } = options;
    const skip = (page - 1) * limit;

    const queryBuilder = this.movieRepository
      .createQueryBuilder('movie')
      .leftJoinAndSelect('movie.actors', 'actor')
      .leftJoinAndSelect('movie.genres', 'genre');

    if (search) {
      queryBuilder.where(
        '(movie.title ILIKE :search OR movie.description ILIKE :search OR movie.overview ILIKE :search)',
        { search: `%${search}%` }
      );
    }

    if (genre) {
      queryBuilder.andWhere('genre.name ILIKE :genre', { genre: `%${genre}%` });
    }

    if (year) {
      queryBuilder.andWhere('EXTRACT(YEAR FROM movie.release_date) = :year', { year });
    }

    if (rating) {
      queryBuilder.andWhere('movie.rating >= :rating', { rating });
    }

    const [movies, total] = await queryBuilder
      .orderBy('movie.created_at', 'DESC')
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { movies, total };
  }

  async findOne(id: number): Promise<Movie> {
    const movie = await this.movieRepository.findOne({
      where: { id },
      relations: ['actors', 'genres'],
    });

    if (!movie) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }

    return movie;
  }

  async update(id: number, updateMovieDto: UpdateMovieDto): Promise<Movie> {
    const movie = await this.findOne(id);

    if (updateMovieDto.actorIds) {
      movie.actors = await this.actorRepository.findByIds(updateMovieDto.actorIds);
    }

    if (updateMovieDto.genreIds) {
      movie.genres = await this.genreRepository.findByIds(updateMovieDto.genreIds);
    }

    Object.assign(movie, updateMovieDto);
    return this.movieRepository.save(movie);
  }

  async remove(id: number): Promise<void> {
    const movie = await this.findOne(id);
    await this.movieRepository.remove(movie);
  }

  async getPopular(limit: number = 10): Promise<Movie[]> {
    return this.movieRepository.find({
      relations: ['actors', 'genres'],
      order: { vote_count: 'DESC', rating: 'DESC' },
      take: limit,
    });
  }

  async getByGenre(genreName: string, limit: number = 20): Promise<Movie[]> {
    return this.movieRepository
      .createQueryBuilder('movie')
      .leftJoinAndSelect('movie.actors', 'actor')
      .leftJoinAndSelect('movie.genres', 'genre')
      .where('genre.name ILIKE :genreName', { genreName: `%${genreName}%` })
      .orderBy('movie.rating', 'DESC')
      .take(limit)
      .getMany();
  }

  async getRecentReleases(limit: number = 10): Promise<Movie[]> {
    return this.movieRepository.find({
      relations: ['actors', 'genres'],
      where: { release_date: Not(IsNull()) },
      order: { release_date: 'DESC' },
      take: limit,
    });
  }
}
