import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Actor } from './actor.entity';
import { CreateActorDto, UpdateActorDto } from './dto/actor.dto';

@Injectable()
export class ActorsService {
  constructor(
    @InjectRepository(Actor)
    private actorRepository: Repository<Actor>,
  ) {}

  async create(createActorDto: CreateActorDto): Promise<Actor> {
    const actor = this.actorRepository.create(createActorDto);
    return this.actorRepository.save(actor);
  }

  async findAll(page: number = 1, limit: number = 20): Promise<{ actors: Actor[]; total: number }> {
    const skip = (page - 1) * limit;
    const [actors, total] = await this.actorRepository.findAndCount({
      relations: ['movies'],
      order: { created_at: 'DESC' },
      skip,
      take: limit,
    });
    return { actors, total };
  }

  async findOne(id: number): Promise<Actor> {
    const actor = await this.actorRepository.findOne({
      where: { id },
      relations: ['movies'],
    });

    if (!actor) {
      throw new NotFoundException(`Actor with ID ${id} not found`);
    }

    return actor;
  }

  async update(id: number, updateActorDto: UpdateActorDto): Promise<Actor> {
    const actor = await this.findOne(id);
    Object.assign(actor, updateActorDto);
    return this.actorRepository.save(actor);
  }

  async remove(id: number): Promise<void> {
    const actor = await this.findOne(id);
    await this.actorRepository.remove(actor);
  }

  async search(query: string): Promise<Actor[]> {
    return this.actorRepository
      .createQueryBuilder('actor')
      .where('actor.name ILIKE :query', { query: `%${query}%` })
      .orderBy('actor.popularity', 'DESC')
      .limit(10)
      .getMany();
  }
}
