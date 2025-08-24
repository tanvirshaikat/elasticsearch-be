import { IsString, IsOptional, IsNumber, IsDateString, IsBoolean, Min, Max } from 'class-validator';

export class CreateActorDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  biography?: string;

  @IsOptional()
  @IsDateString()
  birth_date?: string;

  @IsOptional()
  @IsDateString()
  death_date?: string;

  @IsOptional()
  @IsString()
  place_of_birth?: string;

  @IsOptional()
  @IsString()
  profile_path?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  popularity?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(3)
  gender?: number;

  @IsOptional()
  @IsString()
  tmdb_id?: string;

  @IsOptional()
  @IsString()
  imdb_id?: string;

  @IsOptional()
  @IsBoolean()
  adult?: boolean;
}

export class UpdateActorDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  biography?: string;

  @IsOptional()
  @IsDateString()
  birth_date?: string;

  @IsOptional()
  @IsDateString()
  death_date?: string;

  @IsOptional()
  @IsString()
  place_of_birth?: string;

  @IsOptional()
  @IsString()
  profile_path?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  popularity?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(3)
  gender?: number;

  @IsOptional()
  @IsString()
  tmdb_id?: string;

  @IsOptional()
  @IsString()
  imdb_id?: string;

  @IsOptional()
  @IsBoolean()
  adult?: boolean;
}
