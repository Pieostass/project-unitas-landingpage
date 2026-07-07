import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LeadsModule } from './leads/leads.module';
import { SurveysModule } from './surveys/surveys.module';
import { AiModule } from './ai/ai.module';

@Module({
  imports: [LeadsModule, SurveysModule, AiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
