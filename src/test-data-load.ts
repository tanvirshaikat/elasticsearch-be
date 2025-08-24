import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MoviesService } from './movies/movies.service';
import { GenresService } from './genres/genres.service';
import { ActorsService } from './actors/actors.service';

async function testDataLoad() {
  const app = await NestFactory.createApplicationContext(AppModule);
  
  const moviesService = app.get(MoviesService);
  const genresService = app.get(GenresService);
  const actorsService = app.get(ActorsService);

  console.log('📊 Database Load Test Results:');
  console.log('=' .repeat(50));

  try {
    // Count total records
    const [genres, actorsResult] = await Promise.all([
      genresService.findAll(),
      actorsService.findAll(1, 1) // Just get count from pagination
    ]);

    // Get popular movies 
    const popularMovies = await moviesService.getPopular(10);
    
    console.log(`🎭 Total Actors: ${actorsResult.total || 'Many'}`);
    console.log(`🎬 Popular Movies: ${popularMovies.length}`);
    console.log(`📚 Total Genres: ${genres.length}`);
    
    console.log('\n🔍 Sample Data:');
    console.log('- Recent Actors:');
    const sampleActors = await actorsService.findAll(1, 5);
    sampleActors.actors.forEach((actor, index) => {
      console.log(`  ${index + 1}. ${actor.name} (${actor.place_of_birth})`);
    });

    console.log('\n- Popular Movies:');
    popularMovies.slice(0, 5).forEach((movie, index) => {
      console.log(`  ${index + 1}. ${movie.title} (${movie.rating}⭐)`);
    });

    console.log('\n- Available Genres:');
    genres.slice(0, 10).forEach((genre, index) => {
      console.log(`  ${index + 1}. ${genre.name}`);
    });

    console.log('\n🎯 Search Test Recommendations:');
    console.log('Try searching for:');
    console.log('  - "Leonardo" (actor name)');
    console.log('  - "Matrix" (movie title)');
    console.log('  - "Action" (genre)');
    console.log('  - "Tom" (partial actor name)');
    console.log('  - "Dark Knight" (movie title)');
    
    console.log('\n✅ Database is loaded and ready for testing!');
    console.log('🚀 Use your Postman collection to test the search APIs');
    
  } catch (error) {
    console.error('❌ Error testing data load:', error);
  } finally {
    await app.close();
  }
}

testDataLoad();
