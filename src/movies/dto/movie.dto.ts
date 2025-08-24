import { IsString, IsOptional, IsNumber, IsDateString, IsBoolean, IsArray, Min, Max } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  overview?: string;

  @IsOptional()
  @IsDateString()
  release_date?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(10)
  rating?: number;

  @IsOptional()
  @IsNumber()
  vote_count?: number;

  @IsOptional()
  @IsString()
  poster_url?: string;

  @IsOptional()
  @IsString()
  backdrop_url?: string;

  @IsOptional()
  @IsNumber()
  runtime?: number;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsNumber()
  budget?: number;

  @IsOptional()
  @IsNumber()
  revenue?: number;

  @IsOptional()
  @IsString()
  original_language?: string;

  @IsOptional()
  @IsString()
  tagline?: string;

  @IsOptional()
  @IsBoolean()
  adult?: boolean;

  @IsOptional()
  @IsString()
  tmdb_id?: string;

  @IsOptional()
  @IsString()
  imdb_id?: string;

  @IsOptional()
  @IsArray()
  actorIds?: number[];

  @IsOptional()
  @IsArray()
  genreIds?: number[];
}

export class UpdateMovieDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  overview?: string;

  @IsOptional()
  @IsDateString()
  release_date?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(10)
  rating?: number;

  @IsOptional()
  @IsNumber()
  vote_count?: number;

  @IsOptional()
  @IsString()
  poster_url?: string;

  @IsOptional()
  @IsString()
  backdrop_url?: string;

  @IsOptional()
  @IsNumber()
  runtime?: number;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsNumber()
  budget?: number;

  @IsOptional()
  @IsNumber()
  revenue?: number;

  @IsOptional()
  @IsString()
  original_language?: string;

  @IsOptional()
  @IsString()
  tagline?: string;

  @IsOptional()
  @IsBoolean()
  adult?: boolean;

  @IsOptional()
  @IsString()
  tmdb_id?: string;

  @IsOptional()
  @IsString()
  imdb_id?: string;

  @IsOptional()
  @IsArray()
  actorIds?: number[];

  @IsOptional()
  @IsArray()
  genreIds?: number[];
}
