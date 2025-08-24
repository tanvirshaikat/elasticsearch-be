#!/bin/bash

# Elasticsearch Setup Script for Movie Database
# This script creates indices and mappings for movies, actors, and genres

echo "🔍 Setting up Elasticsearch indices for Movie Database..."

# Wait for Elasticsearch to be ready
echo "⏳ Waiting for Elasticsearch to start..."
until curl -s "http://localhost:9200/_cluster/health" > /dev/null; do
  echo "Waiting for Elasticsearch..."
  sleep 5
done

echo "✅ Elasticsearch is ready!"

# Create Movies Index
echo "🎬 Creating movies index..."
curl -X PUT "http://localhost:9200/movies" -H 'Content-Type: application/json' -d'
{
  "settings": {
    "number_of_shards": 1,
    "number_of_replicas": 0,
    "analysis": {
      "analyzer": {
        "movie_analyzer": {
          "type": "custom",
          "tokenizer": "standard",
          "filter": [
            "lowercase",
            "asciifolding",
            "stop",
            "snowball"
          ]
        }
      }
    }
  },
  "mappings": {
    "properties": {
      "id": {
        "type": "integer"
      },
      "title": {
        "type": "text",
        "analyzer": "movie_analyzer",
        "search_analyzer": "movie_analyzer",
        "fields": {
          "keyword": {
            "type": "keyword"
          },
          "suggest": {
            "type": "completion"
          }
        }
      },
      "description": {
        "type": "text",
        "analyzer": "movie_analyzer"
      },
      "overview": {
        "type": "text",
        "analyzer": "movie_analyzer"
      },
      "release_date": {
        "type": "date",
        "format": "yyyy-MM-dd||yyyy-MM-dd HH:mm:ss"
      },
      "rating": {
        "type": "float"
      },
      "vote_count": {
        "type": "integer"
      },
      "runtime": {
        "type": "integer"
      },
      "budget": {
        "type": "long"
      },
      "revenue": {
        "type": "long"
      },
      "poster_url": {
        "type": "keyword",
        "index": false
      },
      "backdrop_url": {
        "type": "keyword",
        "index": false
      },
      "tagline": {
        "type": "text",
        "analyzer": "movie_analyzer"
      },
      "status": {
        "type": "keyword"
      },
      "original_language": {
        "type": "keyword"
      },
      "adult": {
        "type": "boolean"
      },
      "tmdb_id": {
        "type": "integer"
      },
      "imdb_id": {
        "type": "keyword"
      },
      "genres": {
        "type": "nested",
        "properties": {
          "id": {
            "type": "integer"
          },
          "name": {
            "type": "keyword"
          }
        }
      },
      "actors": {
        "type": "nested",
        "properties": {
          "id": {
            "type": "integer"
          },
          "name": {
            "type": "text",
            "analyzer": "movie_analyzer",
            "fields": {
              "keyword": {
                "type": "keyword"
              }
            }
          }
        }
      },
      "created_at": {
        "type": "date"
      },
      "updated_at": {
        "type": "date"
      }
    }
  }
}'

echo ""
echo "🎭 Creating actors index..."
curl -X PUT "http://localhost:9200/actors" -H 'Content-Type: application/json' -d'
{
  "settings": {
    "number_of_shards": 1,
    "number_of_replicas": 0,
    "analysis": {
      "analyzer": {
        "actor_analyzer": {
          "type": "custom",
          "tokenizer": "standard",
          "filter": [
            "lowercase",
            "asciifolding",
            "stop"
          ]
        }
      }
    }
  },
  "mappings": {
    "properties": {
      "id": {
        "type": "integer"
      },
      "name": {
        "type": "text",
        "analyzer": "actor_analyzer",
        "search_analyzer": "actor_analyzer",
        "fields": {
          "keyword": {
            "type": "keyword"
          },
          "suggest": {
            "type": "completion"
          }
        }
      },
      "biography": {
        "type": "text",
        "analyzer": "actor_analyzer"
      },
      "birth_date": {
        "type": "date",
        "format": "yyyy-MM-dd"
      },
      "death_date": {
        "type": "date",
        "format": "yyyy-MM-dd"
      },
      "place_of_birth": {
        "type": "text",
        "analyzer": "actor_analyzer"
      },
      "profile_path": {
        "type": "keyword",
        "index": false
      },
      "popularity": {
        "type": "float"
      },
      "gender": {
        "type": "integer"
      },
      "adult": {
        "type": "boolean"
      },
      "tmdb_id": {
        "type": "integer"
      },
      "imdb_id": {
        "type": "keyword"
      },
      "movies": {
        "type": "nested",
        "properties": {
          "id": {
            "type": "integer"
          },
          "title": {
            "type": "text",
            "analyzer": "actor_analyzer",
            "fields": {
              "keyword": {
                "type": "keyword"
              }
            }
          }
        }
      },
      "created_at": {
        "type": "date"
      },
      "updated_at": {
        "type": "date"
      }
    }
  }
}'

echo ""
echo "🏷️ Creating genres index..."
curl -X PUT "http://localhost:9200/genres" -H 'Content-Type: application/json' -d'
{
  "settings": {
    "number_of_shards": 1,
    "number_of_replicas": 0
  },
  "mappings": {
    "properties": {
      "id": {
        "type": "integer"
      },
      "name": {
        "type": "text",
        "analyzer": "keyword",
        "fields": {
          "keyword": {
            "type": "keyword"
          },
          "suggest": {
            "type": "completion"
          }
        }
      },
      "description": {
        "type": "text"
      },
      "tmdb_id": {
        "type": "integer"
      },
      "created_at": {
        "type": "date"
      },
      "updated_at": {
        "type": "date"
      }
    }
  }
}'

echo ""
echo "✅ All indices created successfully!"
echo ""
echo "📊 Index status:"
curl -s "http://localhost:9200/_cat/indices?v"

echo ""
echo "🎉 Elasticsearch setup complete!"
echo "💡 You can now access:"
echo "   - Elasticsearch: http://localhost:9200"
echo "   - Kibana: http://localhost:5601"
