import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('leads')
export class Lead {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  email: string;

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 100 })
  company: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  phone: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  source_channel: string | null;

  @Column({ type: 'int', default: 0 })
  lead_score: number;

  @Column({ type: 'varchar', length: 50, default: 'Pending' })
  crm_sync_status: string;

  @CreateDateColumn({ type: 'timestamp with time zone' })
  created_at: Date;
}
