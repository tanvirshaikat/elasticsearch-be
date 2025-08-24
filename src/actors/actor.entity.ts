import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
} from 'typeorm';
import { Movie } from '../movies/movie.entity';

@Entity('actors')
export class Actor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  name: string;

  @Column('text', { nullable: true })
  biography: string;

  @Column({ type: 'date', nullable: true })
  birth_date: Date;

  @Column({ type: 'date', nullable: true })
  death_date: Date;

  @Column({ nullable: true })
  place_of_birth: string;

  @Column({ nullable: true })
  profile_path: string;

  @Column({ type: 'decimal', precision: 3, scale: 1, default: 0 })
  popularity: number;

  @Column({ type: 'int', default: 0 })
  gender: number; // 0: Not specified, 1: Female, 2: Male, 3: Non-binary

  @Column({ nullable: true })
  tmdb_id: string;

  @Column({ nullable: true })
  imdb_id: string;

  @Column({ type: 'boolean', default: false })
  adult: boolean;

  @ManyToMany(() => Movie, (movie) => movie.actors)
  movies: Movie[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
