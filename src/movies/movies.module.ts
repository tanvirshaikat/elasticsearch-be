import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MoviesService } from './movies.service';
import { MoviesController } from './movies.controller';
import { Movie } from './movie.entity';
import { Actor } from '../actors/actor.entity';
import { Genre } from '../genres/genre.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Movie, Actor, Genre])],
  controllers: [MoviesController],
  providers: [MoviesService],
  exports: [MoviesService],
})
export class MoviesModule {}
