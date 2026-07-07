import { Injectable, Optional } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lead } from './lead.entity';
import { CreateLeadDto } from './dto/create-lead.dto';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class LeadsService {
  private inMemoryLeads: Lead[] = [];

  constructor(
    @Optional()
    @InjectRepository(Lead)
    private readonly leadRepository?: Repository<Lead>,
  ) {}

  async create(createLeadDto: CreateLeadDto): Promise<Lead> {
    const lead = new Lead();
    lead.id = Math.random().toString(36).substring(2, 9);
    lead.email = createLeadDto.email;
    lead.name = createLeadDto.name;
    lead.company = createLeadDto.company;
    lead.phone = createLeadDto.phone || null;
    lead.source_channel = createLeadDto.source_channel || 'Web Portal';
    lead.lead_score = this.calculateInitialScore(lead);
    lead.crm_sync_status = 'Synced';
    lead.created_at = new Date();

    // Log the incoming lead to the terminal
    console.log(`\n========================================`);
    console.log(`[YÊU CẦU DEMO MỚI] Một đối tác vừa đăng ký tư vấn!`);
    console.log(`- Tên: ${lead.name}`);
    console.log(`- Công ty: ${lead.company}`);
    console.log(`- Email: ${lead.email}`);
    console.log(`- Số điện thoại: ${lead.phone || 'Không cung cấp'}`);
    console.log(`- Phân hệ quan tâm: ${lead.source_channel}`);
    console.log(`- Điểm ưu tiên: ${lead.lead_score} (Dựa trên tên miền & ngành)`);
    console.log(`========================================\n`);

    // Write to leads.json persistently
    try {
      const filePath = path.join(process.cwd(), 'leads.json');
      let currentLeads: any[] = [];
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        if (fileContent.trim()) {
          currentLeads = JSON.parse(fileContent);
        }
      }
      currentLeads.push({
        id: lead.id,
        name: lead.name,
        email: lead.email,
        company: lead.company,
        phone: lead.phone,
        source_channel: lead.source_channel,
        lead_score: lead.lead_score,
        created_at: lead.created_at.toISOString(),
      });
      fs.writeFileSync(filePath, JSON.stringify(currentLeads, null, 2), 'utf-8');
    } catch (err) {
      console.warn('TypeORM repository save failed, falling back to local file write:', err.message);
    }

    if (this.leadRepository) {
      try {
        const savedLead = await this.leadRepository.save({
          ...createLeadDto,
          lead_score: lead.lead_score,
          crm_sync_status: lead.crm_sync_status,
        });
        return savedLead as Lead;
      } catch (err) {
        console.warn('TypeORM repository save failed, falling back to in-memory store:', err.message);
      }
    }

    this.inMemoryLeads.push(lead);
    return lead;
  }

  async findAll(): Promise<Lead[]> {
    // Read from leads.json persistently
    try {
      const filePath = path.join(process.cwd(), 'leads.json');
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        if (fileContent.trim()) {
          return JSON.parse(fileContent);
        }
      }
    } catch (err) {
      console.warn('Failed to read from local leads.json file:', err.message);
    }

    if (this.leadRepository) {
      try {
        return await this.leadRepository.find();
      } catch (err) {
        console.warn('TypeORM repository find failed, falling back to in-memory store:', err.message);
      }
    }
    return this.inMemoryLeads;
  }

  private calculateInitialScore(lead: Lead): number {
    let score = 10; // Base score
    
    // Score based on email provider (corporate vs free webmails)
    const isFreeMail = /@(gmail|yahoo|outlook|hotmail|live|mail|icloud)\./i.test(lead.email);
    if (!isFreeMail) {
      score += 30; // Business corporate email domain bonus
    }
    
    // Job title/company keyword indicators (Bank/Government priority)
    const companyLower = lead.company.toLowerCase();
    if (companyLower.includes('bank') || companyLower.includes('financial') || companyLower.includes('gov') || companyLower.includes('health') || companyLower.includes('security')) {
      score += 40;
    }
    
    if (lead.phone) {
      score += 20; // Active contact phone provided
    }

    return score;
  }
}
