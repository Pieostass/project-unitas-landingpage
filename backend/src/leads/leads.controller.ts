import { Controller, Post, Get, Body, UsePipes, ValidationPipe, Headers, HttpException, HttpStatus } from '@nestjs/common';
import { LeadsService } from './leads.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { Lead } from './lead.entity';

@Controller('api/leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post('capture')
  @UsePipes(new ValidationPipe({ transform: true }))
  async captureLead(@Body() createLeadDto: CreateLeadDto): Promise<{ success: boolean; data: Lead }> {
    const lead = await this.leadsService.create(createLeadDto);
    return {
      success: true,
      data: lead,
    };
  }

  // Admin login credentials check
  @Post('login')
  async login(@Body() body: any): Promise<{ success: boolean; token?: string }> {
    if (body.username === 'admin' && body.password === 'unitas2026') {
      return {
        success: true,
        token: 'unitas-secret-admin-token',
      };
    }
    throw new HttpException('Tên đăng nhập hoặc mật khẩu không chính xác.', HttpStatus.UNAUTHORIZED);
  }

  // Secure leads list route with Bearer token authentication
  @Get()
  async getLeads(@Headers('authorization') authHeader?: string): Promise<Lead[]> {
    if (!authHeader || authHeader !== 'Bearer unitas-secret-admin-token') {
      throw new HttpException('Truy cập bị từ chối. Token xác thực không hợp lệ.', HttpStatus.UNAUTHORIZED);
    }
    return this.leadsService.findAll();
  }
}
