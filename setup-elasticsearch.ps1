# Elasticsearch Setup Script for Movie Database (PowerShell)
# This script creates indices and mappings for movies, actors, and genres

Write-Host "🔍 Setting up Elasticsearch indices for Movie Database..." -ForegroundColor Cyan

# Wait for Elasticsearch to be ready
Write-Host "⏳ Waiting for Elasticsearch to start..." -ForegroundColor Yellow
do {
    try {
        $response = Invoke-RestMethod -Uri "http://localhost:9200/_cluster/health" -Method GET -ErrorAction Stop
        break
    }
    catch {
        Write-Host "Waiting for Elasticsearch..."
        Start-Sleep -Seconds 5
    }
} while ($true)

Write-Host "✅ Elasticsearch is ready!" -ForegroundColor Green

# Create Movies Index
Write-Host "🎬 Creating movies index..." -ForegroundColor Blue
$moviesMapping = @{
    settings = @{
        number_of_shards = 1
        number_of_replicas = 0
        analysis = @{
            analyzer = @{
                movie_analyzer = @{
                    type = "custom"
                    tokenizer = "standard"
                    filter = @("lowercase", "asciifolding", "stop", "snowball")
                }
            }
        }
    }
    mappings = @{
        properties = @{
            id = @{ type = "integer" }
            title = @{
                type = "text"
                analyzer = "movie_analyzer"
                search_analyzer = "movie_analyzer"
                fields = @{
                    keyword = @{ type = "keyword" }
                    suggest = @{ type = "completion" }
                }
            }
            description = @{
                type = "text"
                analyzer = "movie_analyzer"
            }
            overview = @{
                type = "text"
                analyzer = "movie_analyzer"
            }
            release_date = @{
                type = "date"
                format = "yyyy-MM-dd"
            }
            rating = @{ type = "float" }
            vote_count = @{ type = "integer" }
            runtime = @{ type = "integer" }
            budget = @{ type = "long" }
            revenue = @{ type = "long" }
            poster_url = @{
                type = "keyword"
                index = $false
            }
            backdrop_url = @{
                type = "keyword"
                index = $false
            }
            tagline = @{
                type = "text"
                analyzer = "movie_analyzer"
            }
            status = @{ type = "keyword" }
            original_language = @{ type = "keyword" }
            adult = @{ type = "boolean" }
            tmdb_id = @{ type = "integer" }
            imdb_id = @{ type = "keyword" }
            genres = @{
                type = "nested"
                properties = @{
                    id = @{ type = "integer" }
                    name = @{ type = "keyword" }
                }
            }
            actors = @{
                type = "nested"
                properties = @{
                    id = @{ type = "integer" }
                    name = @{
                        type = "text"
                        analyzer = "movie_analyzer"
                        fields = @{
                            keyword = @{ type = "keyword" }
                        }
                    }
                }
            }
            created_at = @{ type = "date" }
            updated_at = @{ type = "date" }
        }
    }
} | ConvertTo-Json -Depth 10

try {
    Invoke-RestMethod -Uri "http://localhost:9200/movies" -Method PUT -Body $moviesMapping -ContentType "application/json" | Out-Null
    Write-Host "✅ Movies index created successfully!" -ForegroundColor Green
}
catch {
    Write-Host "❌ Failed to create movies index: $($_.Exception.Message)" -ForegroundColor Red
}

# Create Actors Index
Write-Host "🎭 Creating actors index..." -ForegroundColor Blue
$actorsMapping = @{
    settings = @{
        number_of_shards = 1
        number_of_replicas = 0
        analysis = @{
            analyzer = @{
                actor_analyzer = @{
                    type = "custom"
                    tokenizer = "standard"
                    filter = @("lowercase", "asciifolding", "stop")
                }
            }
        }
    }
    mappings = @{
        properties = @{
            id = @{ type = "integer" }
            name = @{
                type = "text"
                analyzer = "actor_analyzer"
                search_analyzer = "actor_analyzer"
                fields = @{
                    keyword = @{ type = "keyword" }
                    suggest = @{ type = "completion" }
                }
            }
            biography = @{
                type = "text"
                analyzer = "actor_analyzer"
            }
            birth_date = @{
                type = "date"
                format = "yyyy-MM-dd"
            }
            death_date = @{
                type = "date"
                format = "yyyy-MM-dd"
            }
            place_of_birth = @{
                type = "text"
                analyzer = "actor_analyzer"
            }
            profile_path = @{
                type = "keyword"
                index = $false
            }
            popularity = @{ type = "float" }
            gender = @{ type = "integer" }
            adult = @{ type = "boolean" }
            tmdb_id = @{ type = "integer" }
            imdb_id = @{ type = "keyword" }
            movies = @{
                type = "nested"
                properties = @{
                    id = @{ type = "integer" }
                    title = @{
                        type = "text"
                        analyzer = "actor_analyzer"
                        fields = @{
                            keyword = @{ type = "keyword" }
                        }
                    }
                }
            }
            created_at = @{ type = "date" }
            updated_at = @{ type = "date" }
        }
    }
} | ConvertTo-Json -Depth 10

try {
    Invoke-RestMethod -Uri "http://localhost:9200/actors" -Method PUT -Body $actorsMapping -ContentType "application/json" | Out-Null
    Write-Host "✅ Actors index created successfully!" -ForegroundColor Green
}
catch {
    Write-Host "❌ Failed to create actors index: $($_.Exception.Message)" -ForegroundColor Red
}

# Create Genres Index
Write-Host "🏷️ Creating genres index..." -ForegroundColor Blue
$genresMapping = @{
    settings = @{
        number_of_shards = 1
        number_of_replicas = 0
    }
    mappings = @{
        properties = @{
            id = @{ type = "integer" }
            name = @{
                type = "text"
                analyzer = "keyword"
                fields = @{
                    keyword = @{ type = "keyword" }
                    suggest = @{ type = "completion" }
                }
            }
            description = @{ type = "text" }
            tmdb_id = @{ type = "integer" }
            created_at = @{ type = "date" }
            updated_at = @{ type = "date" }
        }
    }
} | ConvertTo-Json -Depth 10

try {
    Invoke-RestMethod -Uri "http://localhost:9200/genres" -Method PUT -Body $genresMapping -ContentType "application/json" | Out-Null
    Write-Host "✅ Genres index created successfully!" -ForegroundColor Green
}
catch {
    Write-Host "❌ Failed to create genres index: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "📊 Index status:" -ForegroundColor Magenta
try {
    $indices = Invoke-RestMethod -Uri "http://localhost:9200/_cat/indices?v" -Method GET
    Write-Host $indices
}
catch {
    Write-Host "Failed to get index status" -ForegroundColor Red
}

Write-Host ""
Write-Host "🎉 Elasticsearch setup complete!" -ForegroundColor Green
Write-Host "💡 You can now access:" -ForegroundColor Yellow
Write-Host "   - Elasticsearch: http://localhost:9200" -ForegroundColor White
Write-Host "   - Kibana: http://localhost:5601" -ForegroundColor White
