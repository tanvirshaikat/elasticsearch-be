import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MoviesService } from './movies/movies.service';
import { GenresService } from './genres/genres.service';
import { ActorsService } from './actors/actors.service';
import { Genre } from './genres/genre.entity';
import { Actor } from './actors/actor.entity';
import { Movie } from './movies/movie.entity';

// Sample data arrays for generating bulk records
const sampleMovieTitles = [
  'The Matrix', 'Inception', 'Interstellar', 'The Dark Knight', 'Pulp Fiction',
  'Fight Club', 'Forrest Gump', 'The Shawshank Redemption', 'Goodfellas', 'The Godfather',
  'Casablanca', 'Citizen Kane', 'Vertigo', 'Psycho', 'Rear Window',
  'Lawrence of Arabia', '2001: A Space Odyssey', 'Apocalypse Now', 'Taxi Driver', 'Raging Bull',
  'The Avengers', 'Iron Man', 'Spider-Man', 'Batman Begins', 'Superman',
  'Wonder Woman', 'Black Panther', 'Captain America', 'Thor', 'Guardians of the Galaxy',
  'Star Wars', 'Empire Strikes Back', 'Return of the Jedi', 'A New Hope', 'The Force Awakens',
  'Blade Runner', 'Alien', 'Terminator', 'Predator', 'Robocop',
  'Die Hard', 'Lethal Weapon', 'Speed', 'Heat', 'The Rock',
  'Face/Off', 'Con Air', 'Gone in 60 Seconds', 'The Fast and the Furious', 'Mission Impossible'
];

const sampleActorNames = [
  'Leonardo DiCaprio', 'Tom Hanks', 'Meryl Streep', 'Robert De Niro', 'Al Pacino',
  'Jack Nicholson', 'Morgan Freeman', 'Samuel L. Jackson', 'Will Smith', 'Denzel Washington',
  'Brad Pitt', 'George Clooney', 'Matt Damon', 'Christian Bale', 'Russell Crowe',
  'Hugh Jackman', 'Ryan Reynolds', 'Scarlett Johansson', 'Jennifer Lawrence', 'Emma Stone',
  'Anne Hathaway', 'Natalie Portman', 'Charlize Theron', 'Nicole Kidman', 'Cate Blanchett',
  'Robert Downey Jr.', 'Chris Evans', 'Chris Hemsworth', 'Mark Ruffalo', 'Jeremy Renner',
  'Harrison Ford', 'Keanu Reeves', 'John Travolta', 'Nicolas Cage', 'Tom Cruise',
  'Sylvester Stallone', 'Arnold Schwarzenegger', 'Bruce Willis', 'Mel Gibson', 'Danny Glover',
  'Vin Diesel', 'Paul Walker', 'Dwayne Johnson', 'Jason Statham', 'Michelle Rodriguez',
  'Angelina Jolie', 'Julia Roberts', 'Sandra Bullock', 'Reese Witherspoon', 'Cameron Diaz'
];

const genreData = [
  { name: 'Action', description: 'High-energy movies with exciting sequences and stunts' },
  { name: 'Drama', description: 'Character-driven stories with emotional depth' },
  { name: 'Comedy', description: 'Funny and entertaining movies designed to make you laugh' },
  { name: 'Science Fiction', description: 'Futuristic stories with advanced technology and space themes' },
  { name: 'Thriller', description: 'Suspenseful movies that keep you on the edge of your seat' },
  { name: 'Horror', description: 'Scary movies designed to frighten and create suspense' },
  { name: 'Romance', description: 'Love stories and romantic relationships' },
  { name: 'Adventure', description: 'Exciting journeys and quests in exotic locations' },
  { name: 'Fantasy', description: 'Magical worlds with supernatural elements' },
  { name: 'Mystery', description: 'Puzzling stories with secrets to uncover' },
  { name: 'Crime', description: 'Stories involving criminal activities and law enforcement' },
  { name: 'Western', description: 'Stories set in the American Old West' },
  { name: 'Musical', description: 'Movies featuring songs and dance numbers' },
  { name: 'Animation', description: 'Animated movies for all ages' },
  { name: 'Documentary', description: 'Non-fiction films about real events and people' },
  { name: 'Biography', description: 'Life stories of real people' },
  { name: 'History', description: 'Movies set in historical periods' },
  { name: 'War', description: 'Movies about military conflicts and warfare' },
  { name: 'Family', description: 'Movies suitable for the whole family' },
  { name: 'Sport', description: 'Movies about sports and athletic competition' }
];

const movieDescriptions = [
  'An epic tale of courage, friendship, and destiny.',
  'A thrilling adventure that will keep you on the edge of your seat.',
  'A heartwarming story about love, loss, and redemption.',
  'An action-packed journey through time and space.',
  'A gripping drama that explores the depths of human nature.',
  'A hilarious comedy that will leave you in stitches.',
  'A mind-bending thriller with unexpected twists.',
  'An inspiring story of triumph against all odds.',
  'A romantic tale that will touch your heart.',
  'A dark and mysterious story full of secrets.',
  'A spectacular visual feast with stunning special effects.',
  'An emotional rollercoaster that explores family bonds.',
  'A high-octane action film with incredible stunts.',
  'A thought-provoking drama about social issues.',
  'A fantasy adventure in a magical world.'
];

// Helper function to get random element from array
function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

// Helper function to get random elements from array
function getRandomElements<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, array.length));
}

// Helper function to generate random date between two dates
function getRandomDate(start: Date, end: Date): string {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString().split('T')[0];
}

async function seedBulkDatabase() {
  const app = await NestFactory.createApplicationContext(AppModule);
  
  const moviesService = app.get(MoviesService);
  const genresService = app.get(GenresService);
  const actorsService = app.get(ActorsService);

  console.log('🌱 Seeding database with 10,000+ records...');
  console.log('⏰ This will take a few minutes, please wait...');

  try {
    // Step 1: Create genres (20 genres)
    console.log('📚 Creating genres...');
    const genres: Genre[] = [];
    for (const genreInfo of genreData) {
      try {
        const genre = await genresService.create({
          name: genreInfo.name,
          description: genreInfo.description,
          tmdb_id: Math.floor(Math.random() * 1000000).toString()
        });
        genres.push(genre);
      } catch (error) {
        console.log(`⚠️  Genre ${genreInfo.name} might already exist, skipping...`);
      }
    }
    console.log(`✅ Created ${genres.length} genres`);

    // Step 2: Create actors (5000 actors for variety)
    console.log('🎭 Creating actors...');
    const actors: Actor[] = [];
    const batchSize = 100;
    
    for (let i = 0; i < 50; i++) { // 50 batches of 100 = 5000 actors
      const batch: any[] = [];
      for (let j = 0; j < batchSize; j++) {
        const actorIndex = (i * batchSize + j) % sampleActorNames.length;
        const baseName = sampleActorNames[actorIndex];
        const uniqueName = i === 0 && j < sampleActorNames.length ? baseName : `${baseName} ${Math.floor((i * batchSize + j) / sampleActorNames.length) + 1}`;
        
        batch.push({
          name: uniqueName,
          biography: `${uniqueName} is a talented actor known for their versatile performances across multiple genres. Born and raised in various locations, they have become a household name in the entertainment industry.`,
          birth_date: getRandomDate(new Date('1940-01-01'), new Date('2000-12-31')),
          place_of_birth: getRandomElement([
            'Los Angeles, California, USA', 'New York City, New York, USA', 'London, England',
            'Toronto, Ontario, Canada', 'Sydney, Australia', 'Paris, France', 'Berlin, Germany',
            'Tokyo, Japan', 'Mumbai, India', 'São Paulo, Brazil'
          ]),
          popularity: Math.random() * 10,
          gender: Math.random() > 0.5 ? 1 : 2, // 1 = female, 2 = male
          profile_path: `/actor${i * batchSize + j + 1}.jpg`,
          tmdb_id: (1000000 + i * batchSize + j).toString(),
          imdb_id: `nm${String(1000000 + i * batchSize + j).padStart(7, '0')}`
        });
      }

      // Create batch of actors
      for (const actorData of batch) {
        try {
          const actor = await actorsService.create(actorData);
          actors.push(actor);
        } catch (error) {
          // Skip if actor already exists
        }
      }
      
      if ((i + 1) % 10 === 0) {
        console.log(`   📊 Progress: ${(i + 1) * batchSize} actors created...`);
      }
    }
    console.log(`✅ Created ${actors.length} actors`);

    // Step 3: Create movies (5000+ movies)
    console.log('🎬 Creating movies...');
    const movies: Movie[] = [];
    
    for (let i = 0; i < 50; i++) { // 50 batches of 100 = 5000 movies
      const batch: any[] = [];
      for (let j = 0; j < batchSize; j++) {
        const titleIndex = (i * batchSize + j) % sampleMovieTitles.length;
        const baseTitle = sampleMovieTitles[titleIndex];
        const uniqueTitle = i === 0 && j < sampleMovieTitles.length ? baseTitle : `${baseTitle}: ${getRandomElement(['Origins', 'Returns', 'Reborn', 'Legacy', 'Revolution', 'Awakening', 'Redemption', 'Vengeance', 'Rising', 'Forever'])}`;
        
        const releaseDate = getRandomDate(new Date('1970-01-01'), new Date('2024-12-31'));
        const budget = Math.floor(Math.random() * 200000000) + 1000000; // 1M to 200M
        const revenue = budget * (0.5 + Math.random() * 4); // 0.5x to 4.5x budget
        const runtime = Math.floor(Math.random() * 120) + 80; // 80-200 minutes
        const rating = Math.random() * 4 + 6; // 6.0 to 10.0
        const voteCount = Math.floor(Math.random() * 2000000) + 1000; // 1K to 2M votes
        
        const selectedGenres = getRandomElements(genres, Math.floor(Math.random() * 3) + 1); // 1-3 genres
        const selectedActors = getRandomElements(actors, Math.floor(Math.random() * 5) + 1); // 1-5 actors
        
        batch.push({
          title: uniqueTitle,
          description: getRandomElement(movieDescriptions),
          overview: `${uniqueTitle} is ${getRandomElement(movieDescriptions).toLowerCase()} Set against a backdrop of ${getRandomElement(['stunning visuals', 'incredible action', 'emotional depth', 'thought-provoking themes', 'unforgettable characters'])}, this film delivers ${getRandomElement(['an unforgettable experience', 'edge-of-your-seat excitement', 'heartfelt moments', 'spectacular entertainment', 'a powerful message'])}.`,
          release_date: releaseDate,
          rating: Math.round(rating * 10) / 10,
          vote_count: voteCount,
          poster_url: `https://image.tmdb.org/t/p/w500/movie${i * batchSize + j + 1}.jpg`,
          backdrop_url: `https://image.tmdb.org/t/p/w1280/backdrop${i * batchSize + j + 1}.jpg`,
          runtime: runtime,
          status: 'Released',
          budget: budget,
          revenue: Math.floor(revenue),
          original_language: getRandomElement(['en', 'fr', 'de', 'es', 'it', 'ja', 'ko', 'zh']),
          tagline: getRandomElement([
            'The adventure begins here.',
            'Nothing will ever be the same.',
            'Expect the unexpected.',
            'The ultimate battle awaits.',
            'A story that will change everything.',
            'Heroes rise. Legends are born.',
            'The future is in their hands.',
            'Some secrets are worth dying for.',
            'Love conquers all.',
            'The truth will set you free.'
          ]),
          adult: Math.random() > 0.9, // 10% chance of adult content
          tmdb_id: (2000000 + i * batchSize + j).toString(),
          imdb_id: `tt${String(2000000 + i * batchSize + j).padStart(7, '0')}`,
          poster_path: `/movie${i * batchSize + j + 1}.jpg`,
          backdrop_path: `/backdrop${i * batchSize + j + 1}.jpg`,
          vote_average: Math.round(rating * 10) / 10,
          actorIds: selectedActors.map(actor => actor.id),
          genreIds: selectedGenres.map(genre => genre.id)
        });
      }

      // Create batch of movies
      for (const movieData of batch) {
        try {
          const movie = await moviesService.create(movieData);
          movies.push(movie);
        } catch (error) {
          // Skip if movie already exists or has validation errors
        }
      }
      
      if ((i + 1) % 10 === 0) {
        console.log(`   📊 Progress: ${(i + 1) * batchSize} movies created...`);
      }
    }
    console.log(`✅ Created ${movies.length} movies`);

    // Summary
    console.log('\n🎉 Database seeding completed!');
    console.log(`📊 Final Statistics:`);
    console.log(`   🎭 Actors: ${actors.length}`);
    console.log(`   🎬 Movies: ${movies.length}`);
    console.log(`   📚 Genres: ${genres.length}`);
    console.log(`   🔢 Total Records: ${actors.length + movies.length + genres.length}`);
    console.log('\n🔍 Test your search functionality with queries like:');
    console.log('   - Movie titles: "Matrix", "Avengers", "Dark Knight"');
    console.log('   - Actor names: "Leonardo", "Tom Hanks", "Scarlett"');
    console.log('   - Genres: "Action", "Drama", "Comedy"');
    console.log('\n🚀 Your database is now ready for load testing!');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await app.close();
  }
}

seedBulkDatabase();
