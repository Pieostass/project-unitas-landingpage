import { IsEmail, IsNotEmpty, IsOptional, IsObject, IsString } from 'class-validator';

export class SubmitSurveyDto {
  @IsString()
  @IsOptional()
  leadId?: string;

  @IsEmail({}, { message: 'A valid business email is required for scoring report delivery' })
  @IsNotEmpty({ message: 'Email is required' })
  leadEmail: string;

  @IsString()
  @IsNotEmpty({ message: 'Full name is required' })
  leadName: string;

  @IsString()
  @IsNotEmpty({ message: 'Company name is required' })
  leadCompany: string;

  @IsString()
  @IsNotEmpty({ message: 'Survey assessment type is required' })
  surveyType: string; // 'Backup Maturity' or 'Cyber Security'

  @IsObject()
  @IsNotEmpty({ message: 'Answers record cannot be empty' })
  answers: Record<string, string>; // { [questionId]: optionKey }
}
