import { Module } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { MoviesModule } from '../movies/movies.module';
import { ActorsModule } from '../actors/actors.module';
import { GenresModule } from '../genres/genres.module';
import { SearchModule } from '../search/search.module';

@Module({
  imports: [MoviesModule, ActorsModule, GenresModule, SearchModule],
  controllers: [DashboardController],
  providers: [DashboardService],
  exports: [DashboardService],
})
export class DashboardModule {}
