import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MoviesService } from './movies/movies.service';
import { GenresService } from './genres/genres.service';
import { ActorsService } from './actors/actors.service';

async function seedDatabase() {
  const app = await NestFactory.createApplicationContext(AppModule);
  
  const moviesService = app.get(MoviesService);
  const genresService = app.get(GenresService);
  const actorsService = app.get(ActorsService);

  console.log('🌱 Seeding database with sample data...');

  try {
    // Create genres
    const actionGenre = await genresService.create({
      name: 'Action',
      description: 'Action movies with thrilling sequences'
    });

    const dramaGenre = await genresService.create({
      name: 'Drama',
      description: 'Character-driven dramatic stories'
    });

    const sciFiGenre = await genresService.create({
      name: 'Science Fiction',
      description: 'Movies with futuristic and scientific themes'
    });

    const comedyGenre = await genresService.create({
      name: 'Comedy',
      description: 'Funny and entertaining movies'
    });

    console.log('✅ Created genres');

    // Create actors
    const actor1 = await actorsService.create({
      name: 'Leonardo DiCaprio',
      biography: 'Academy Award-winning American actor and film producer.',
      birth_date: '1974-11-11',
      place_of_birth: 'Los Angeles, California, USA',
      popularity: 9.5,
      gender: 2
    });

    const actor2 = await actorsService.create({
      name: 'Scarlett Johansson',
      biography: 'American actress and singer.',
      birth_date: '1984-11-22',
      place_of_birth: 'New York City, New York, USA',
      popularity: 9.2,
      gender: 1
    });

    const actor3 = await actorsService.create({
      name: 'Robert Downey Jr.',
      biography: 'American actor and producer.',
      birth_date: '1965-04-04',
      place_of_birth: 'New York City, New York, USA',
      popularity: 9.8,
      gender: 2
    });

    console.log('✅ Created actors');

    // Create movies
    const movie1 = await moviesService.create({
      title: 'Inception',
      description: 'A thief who steals corporate secrets through dream-sharing technology.',
      overview: 'Dom Cobb is a skilled thief, the absolute best in the dangerous art of extraction, stealing valuable secrets from deep within the subconscious during the dream state.',
      release_date: '2010-07-16',
      rating: 8.8,
      vote_count: 2100000,
      poster_url: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
      backdrop_url: 'https://image.tmdb.org/t/p/w1280/aej3LRUga5rhgkmRP6XMFw3ejbl.jpg',
      runtime: 148,
      status: 'Released',
      budget: 160000000,
      revenue: 836800000,
      original_language: 'en',
      tagline: 'Your mind is the scene of the crime',
      tmdb_id: '27205',
      imdb_id: 'tt1375666',
      actorIds: [actor1.id],
      genreIds: [actionGenre.id, sciFiGenre.id]
    });

    const movie2 = await moviesService.create({
      title: 'The Avengers',
      description: 'Earth\'s mightiest heroes must come together to stop an alien invasion.',
      overview: 'When an unexpected enemy emerges and threatens global safety and security, Nick Fury, director of the international peacekeeping agency known as S.H.I.E.L.D., finds himself in need of a team to pull the world back from the brink of disaster.',
      release_date: '2012-05-04',
      rating: 8.0,
      vote_count: 1800000,
      poster_url: 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg',
      backdrop_url: 'https://image.tmdb.org/t/p/w1280/9BBTo63ANSmhC4e6r62OJFuK2GL.jpg',
      runtime: 143,
      status: 'Released',
      budget: 220000000,
      revenue: 1518815515,
      original_language: 'en',
      tagline: 'Some assembly required.',
      tmdb_id: '24428',
      imdb_id: 'tt0848228',
      actorIds: [actor2.id, actor3.id],
      genreIds: [actionGenre.id, sciFiGenre.id]
    });

    const movie3 = await moviesService.create({
      title: 'The Wolf of Wall Street',
      description: 'The story of Jordan Belfort\'s rise and fall on Wall Street.',
      overview: 'A New York stockbroker refuses to cooperate in a large securities fraud case involving corruption on Wall Street, corporate banking world and mob infiltration.',
      release_date: '2013-12-25',
      rating: 8.2,
      vote_count: 1600000,
      poster_url: 'https://image.tmdb.org/t/p/w500/34m2tygAYBGqA9MXKhRDtzYd4MR.jpg',
      backdrop_url: 'https://image.tmdb.org/t/p/w1280/cWUOv3H7YFwvKeaQhoAQTLLpo9Z.jpg',
      runtime: 180,
      status: 'Released',
      budget: 100000000,
      revenue: 392000694,
      original_language: 'en',
      tagline: 'Earn. Spend. Party.',
      tmdb_id: '106646',
      imdb_id: 'tt0993846',
      actorIds: [actor1.id],
      genreIds: [dramaGenre.id, comedyGenre.id]
    });

    console.log('✅ Created movies');
    console.log(`🎬 Created ${3} movies with ${4} genres and ${3} actors`);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await app.close();
  }
}

seedDatabase();
