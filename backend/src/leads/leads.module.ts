import { Module } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { LeadsService } from './leads.service';
import { LeadsController } from './leads.controller';
import { Lead } from './lead.entity';

@Module({
  controllers: [LeadsController],
  providers: [
    LeadsService,
    {
      provide: getRepositoryToken(Lead),
      useFactory: (dataSource?: DataSource) => {
        return dataSource ? dataSource.getRepository(Lead) : null;
      },
      inject: [{ token: DataSource, optional: true }],
    },
  ],
  exports: [LeadsService],
})
export class LeadsModule {}
