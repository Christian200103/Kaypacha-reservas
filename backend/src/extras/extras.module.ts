import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Extra } from './extra.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Extra])],
  exports: [TypeOrmModule],
})
export class ExtrasModule {}
