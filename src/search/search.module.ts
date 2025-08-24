import { Module } from '@nestjs/common';
import { ElasticsearchModule } from '@nestjs/elasticsearch';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SearchService } from './search.service';
import { SearchController } from './search.controller';
import { Movie } from '../movies/movie.entity';
import { Actor } from '../actors/actor.entity';
import { Genre } from '../genres/genre.entity';
import { MoviesService } from '../movies/movies.service';
import { ActorsService } from '../actors/actors.service';

@Module({
  imports: [
    ElasticsearchModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        node: configService.get<string>('ELASTICSEARCH_NODE', 'http://localhost:9200'),
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([Movie, Actor, Genre]),
  ],
  controllers: [SearchController],
  providers: [SearchService, MoviesService, ActorsService],
  exports: [SearchService],
})
export class SearchModule {}
