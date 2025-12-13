import { Inject, Injectable } from '@nestjs/common';
import { ObjectLiteral, Repository } from 'typeorm';
import { PaginationQueryDto } from '../dto/paginationQuery.dto';
import { REQUEST } from '@nestjs/core';
import { Request } from 'express';
import { URL } from 'url';
import { Paginated } from '../interface/paginated.interface';

@Injectable()
export class PaginationService {
  constructor(
    @Inject(REQUEST)
    private readonly request: Request,
  ) {}
  public async paginatedQuery<T extends ObjectLiteral>(
    paginatedQueryDto: PaginationQueryDto,
    repository: Repository<T>,
  ): Promise<Paginated<T>> {
    let result = await repository.find({
      skip: (paginatedQueryDto.page - 1) * paginatedQueryDto.limit,
      take: paginatedQueryDto.limit,
    });
    //links
    const baseUrl =
      this.request.protocol + '://' + this.request.headers.host + '/';
    const newUrl = new URL(this.request.url, baseUrl);
    console.log(newUrl, baseUrl);

    //meta-data
    const totalItems = await repository.count();
    const totalPages = Math.ceil(totalItems / paginatedQueryDto.limit);
    const itemsPerPage = paginatedQueryDto.limit;
    const nextPage =
      paginatedQueryDto.page === totalPages
        ? paginatedQueryDto.page
        : paginatedQueryDto.page + 1;
    const previousPage =
      paginatedQueryDto.page === 1
        ? paginatedQueryDto.page
        : paginatedQueryDto.page - 1;

    const response: Paginated<T> = {
      data: result,
      meta: {
        itemsPerPage,
        totalItems,
        totalPages,
        currentPage: paginatedQueryDto.page,
      },
      links: {
        first: `${newUrl.origin}${newUrl.pathname}?limit=${paginatedQueryDto.limit}&page=1`,
        last: `${newUrl.origin}${newUrl.pathname}?limit=${paginatedQueryDto.limit}&page=${totalPages}`,
        current: `${newUrl.origin}${newUrl.pathname}?limit=${paginatedQueryDto.limit}&page=${paginatedQueryDto.page}`,
        next: `${newUrl.origin}${newUrl.pathname}?limit=${paginatedQueryDto.limit}&page=${nextPage}`,
        previous: `${newUrl.origin}${newUrl.pathname}?limit=${paginatedQueryDto.limit}&page=${previousPage}`,
      },
    };
    return response;
  }
}
