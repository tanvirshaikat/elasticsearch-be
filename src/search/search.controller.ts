import { Controller, Get, Query, Res } from '@nestjs/common';
import type { Response } from 'express';
import { SearchService } from './search.service';

@Controller('api/search')
export class SearchController {
  constructor(
    private readonly searchService: SearchService,
  ) {}

  // API Route - JSON response for API calls
  @Get()
  async searchApi(@Query('q') query: string, @Res() res: Response) {
    if (!query || query.trim() === '') {
      return res.json({
        movies: [],
        actors: [],
        total: 0,
        suggestions: [],
      });
    }

    const results = await this.searchService.search(query);
    return res.json(results);
  }

  // API Route - Search suggestions for autocomplete
  @Get('suggestions')
  async searchSuggestions(@Query('q') query: string, @Res() res: Response) {
    if (!query || query.trim() === '' || query.length < 2) {
      return res.json({
        suggestions: [],
      });
    }

    const suggestions = await this.searchService.getSuggestions(query);
    return res.json({ suggestions });
  }
}
