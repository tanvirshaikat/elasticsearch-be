import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ValidationPipe,
  ParseIntPipe,
} from '@nestjs/common';
import { MoviesService, MovieSearchOptions } from './movies.service';
import { CreateMovieDto, UpdateMovieDto } from './dto/movie.dto';

@Controller('api/movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post()
  create(@Body(ValidationPipe) createMovieDto: CreateMovieDto) {
    return this.moviesService.create(createMovieDto);
  }

  @Get()
  findAll(@Query() query: any) {
    const options: MovieSearchOptions = {
      page: query.page ? parseInt(query.page) : 1,
      limit: query.limit ? parseInt(query.limit) : 20,
      search: query.search,
      genre: query.genre,
      year: query.year ? parseInt(query.year) : undefined,
      rating: query.rating ? parseFloat(query.rating) : undefined,
    };
    return this.moviesService.findAll(options);
  }

  @Get('popular')
  getPopular(@Query('limit') limit?: string) {
    const limitNum = limit ? parseInt(limit) : 10;
    return this.moviesService.getPopular(limitNum);
  }

  @Get('recent')
  getRecent(@Query('limit') limit?: string) {
    const limitNum = limit ? parseInt(limit) : 10;
    return this.moviesService.getRecentReleases(limitNum);
  }

  @Get('genre/:genreName')
  getByGenre(
    @Param('genreName') genreName: string,
    @Query('limit') limit?: string,
  ) {
    const limitNum = limit ? parseInt(limit) : 20;
    return this.moviesService.getByGenre(genreName, limitNum);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.moviesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateMovieDto: UpdateMovieDto,
  ) {
    return this.moviesService.update(id, updateMovieDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.moviesService.remove(id);
  }
}
