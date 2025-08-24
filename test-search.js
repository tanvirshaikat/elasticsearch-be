const axios = require('axios');
const { Pool } = require('pg');

// Test the database directly
async function testDatabase() {
    console.log('🔍 Testing database directly...');
    
    const pool = new Pool({
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: 'secret123',
        database: 'elasticsearch_tmdb'
    });

    try {
        // Check if tables exist and have data
        const genresResult = await pool.query('SELECT COUNT(*) FROM genres');
        console.log(`📊 Genres count: ${genresResult.rows[0].count}`);
        
        const actorsResult = await pool.query('SELECT COUNT(*) FROM actors');
        console.log(`🎭 Actors count: ${actorsResult.rows[0].count}`);
        
        const moviesResult = await pool.query('SELECT COUNT(*) FROM movies');
        console.log(`🎬 Movies count: ${moviesResult.rows[0].count}`);
        
        // Check for Leonardo specifically
        const leonardoResult = await pool.query("SELECT * FROM actors WHERE name ILIKE '%leonardo%'");
        console.log(`🔍 Leonardo actors found: ${leonardoResult.rows.length}`);
        leonardoResult.rows.forEach(actor => {
            console.log(`   - ${actor.name} (ID: ${actor.id})`);
        });
        
        // Test the exact search query used by the API
        console.log('\n🔍 Testing API search queries:');
        const movieSearchResult = await pool.query("SELECT * FROM movies WHERE title ILIKE '%leonardo%' OR description ILIKE '%leonardo%' OR overview ILIKE '%leonardo%'");
        console.log(`Movies matching "leonardo": ${movieSearchResult.rows.length}`);
        
        const actorSearchResult = await pool.query("SELECT * FROM actors WHERE name ILIKE '%leonardo%' OR biography ILIKE '%leonardo%'");
        console.log(`Actors matching "leonardo": ${actorSearchResult.rows.length}`);
        actorSearchResult.rows.forEach(actor => {
            console.log(`   - Found: ${actor.name} (Biography: ${actor.biography?.substring(0, 50) || 'null'})`);
        });
        
        // Check all actors
        const allActorsResult = await pool.query('SELECT name FROM actors LIMIT 10');
        console.log('\n👥 Sample actors in database:');
        allActorsResult.rows.forEach(actor => {
            console.log(`   - ${actor.name}`);
        });
        
    } catch (error) {
        console.error('❌ Database error:', error.message);
    } finally {
        await pool.end();
    }
}

// Test the API endpoint
async function testAPI() {
    console.log('\n🌐 Testing API endpoint...');
    
    try {
        const response = await axios.get('http://localhost:3000/api/search?q=leonardo');
        console.log('✅ API Response:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        if (error.code === 'ECONNREFUSED') {
            console.log('❌ Server is not running on port 3000');
        } else {
            console.error('❌ API error:', error.message);
        }
    }
}

// Test different search terms
async function testSearchTerms() {
    console.log('\n🔍 Testing different search terms...');
    
    const searchTerms = ['leonardo', 'action', 'drama', 'di'];
    
    for (const term of searchTerms) {
        try {
            const response = await axios.get(`http://localhost:3000/api/search?q=${term}`);
            console.log(`Search for "${term}":`, {
                movies: response.data.movies?.length || 0,
                actors: response.data.actors?.length || 0,
                total: response.data.total || 0
            });
        } catch (error) {
            console.log(`Search for "${term}": API not available`);
        }
    }
}

// Main test function
async function runTests() {
    console.log('🧪 Starting comprehensive search tests...\n');
    
    await testDatabase();
    await testAPI();
    await testSearchTerms();
    
    console.log('\n✅ Tests completed!');
}

runTests().catch(console.error);
