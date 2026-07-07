import { Controller, Get, Post, Body, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { SurveysService } from './surveys.service';
import { SubmitSurveyDto } from './dto/submit-survey.dto';

@Controller('api/surveys')
export class SurveysController {
  constructor(private readonly surveysService: SurveysService) {}

  @Get('questions')
  getQuestions(@Query('type') type: string = 'backup') {
    const questions = this.surveysService.getQuestions(type);
    return {
      success: true,
      surveyType: type.toLowerCase().includes('backup') ? 'Backup Maturity' : 'Cyber Security',
      questions,
    };
  }

  @Post('submit')
  @UsePipes(new ValidationPipe({ transform: true }))
  submitSurvey(@Body() submitSurveyDto: SubmitSurveyDto) {
    const report = this.surveysService.processSubmission(submitSurveyDto);
    return {
      success: true,
      report,
    };
  }
}
