import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Movie } from './entities/movie.entity';
import { CreateMovieDto } from './dto/create-movie.dto';
import { SearchMoviesDto } from './dto/search-movies.dto';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private readonly movieRepository: Repository<Movie>,
  ) {}

  async findAll(searchDto?: SearchMoviesDto): Promise<{ data: Movie[]; total: number; page: number; limit: number }> {
    const page = searchDto?.page || 1;
    const limit = searchDto?.limit || 10;
    const skip = (page - 1) * limit;

    const [data, total] = await this.movieRepository.findAndCount({
      skip,
      take: limit,
      order: { id: 'DESC' }
    });

    return { data, total, page, limit };
  }

  async search(searchDto: SearchMoviesDto): Promise<{ data: Movie[]; total: number; page: number; limit: number }> {
    const page = searchDto?.page || 1;
    const limit = searchDto?.limit || 10;
    const skip = (page - 1) * limit;

    const queryBuilder = this.movieRepository.createQueryBuilder('movie');

    if (searchDto.q) {
      queryBuilder.andWhere('movie.title LIKE :q OR movie.description LIKE :q', { q: `%${searchDto.q}%` });
    }

    if (searchDto.status) {
      const isShowing = searchDto.status === 'NOW_SHOWING';
      queryBuilder.andWhere('movie.isShowing = :isShowing', { isShowing });
    }

    if (searchDto.genre) {
      queryBuilder.andWhere('movie.genre LIKE :genre', { genre: `%${searchDto.genre}%` });
    }

    queryBuilder.orderBy('movie.id', 'DESC');
    queryBuilder.skip(skip).take(limit);

    const [data, total] = await queryBuilder.getManyAndCount();

    return { data, total, page, limit };
  }

  findByStatus(isShowing: boolean): Promise<Movie[]> {
    return this.movieRepository.find({ where: { isShowing } });
  }

  findByGenre(genre: string): Promise<Movie[]> {
    return this.movieRepository.find({ where: { genre: Like(`%${genre}%`) } });
  }

  async findOne(id: number): Promise<Movie> {
    const movie = await this.movieRepository.findOne({ 
      where: { id },
      relations: ['showtimes']
    });
    if (!movie) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }
    return movie;
  }

  create(createMovieDto: CreateMovieDto): Promise<Movie> {
    const movie = this.movieRepository.create(createMovieDto);
    return this.movieRepository.save(movie);
  }
}

