import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Actor } from '../actors/actor.entity';
import { Genre } from '../genres/genre.entity';

@Entity('movies')
export class Movie {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  title: string;

  @Column('text', { nullable: true })
  description: string;

  @Column('text', { nullable: true })
  overview: string;

  @Column({ type: 'date', nullable: true })
  release_date: Date;

  @Column({ type: 'decimal', precision: 3, scale: 1, default: 0 })
  rating: number;

  @Column({ type: 'int', default: 0 })
  vote_count: number;

  @Column({ nullable: true })
  poster_url: string;

  @Column({ nullable: true })
  backdrop_url: string;

  @Column({ type: 'int', default: 0 })
  runtime: number;

  @Column({ length: 100, nullable: true })
  status: string;

  @Column({ type: 'bigint', default: 0 })
  budget: number;

  @Column({ type: 'bigint', default: 0 })
  revenue: number;

  @Column({ length: 10, nullable: true })
  original_language: string;

  @Column({ nullable: true })
  tagline: string;

  @Column({ type: 'boolean', default: false })
  adult: boolean;

  @Column({ nullable: true })
  tmdb_id: string;

  @Column({ nullable: true })
  imdb_id: string;

  @ManyToMany(() => Actor, (actor) => actor.movies, { cascade: true })
  @JoinTable({
    name: 'movie_actors',
    joinColumn: { name: 'movie_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'actor_id', referencedColumnName: 'id' },
  })
  actors: Actor[];

  @ManyToMany(() => Genre, (genre) => genre.movies, { cascade: true })
  @JoinTable({
    name: 'movie_genres',
    joinColumn: { name: 'movie_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'genre_id', referencedColumnName: 'id' },
  })
  genres: Genre[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
