import { Field, InputType } from '@nestjs/graphql'
import { IsEnum, IsOptional, IsPositive } from 'class-validator'

export enum Order {
  ASC = 'ASC',
  DESC = 'DESC',
}

@InputType()
export class PaginationQueryDto {
  @Field(() => Number, {
    description: 'Number of items per page',
    nullable: true,
  })
  @IsOptional()
  @IsPositive()
  limit?: number

  @Field(() => Number, {
    description: 'Number of offset items',
    nullable: true,
  })
  @IsOptional()
  @IsPositive()
  offset?: number

  @Field(() => Order, {
    description: 'Items order',
    nullable: true,
  })
  @IsEnum(Order)
  @IsOptional()
  order?: Order
}
