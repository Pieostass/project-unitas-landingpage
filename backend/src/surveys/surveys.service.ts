import { Injectable } from '@nestjs/common';
import { SubmitSurveyDto } from './dto/submit-survey.dto';

export interface Option {
  key: string;
  text: string;
  score: number;
}

export interface Question {
  id: string;
  text: string;
  options: Option[];
}

@Injectable()
export class SurveysService {
  // Mock questions database for local/offline execution
  private readonly backupMaturityQuestions: Question[] = [
    {
      id: 'rto_time',
      text: 'What is your current Recovery Time Objective (RTO) requirement for mission-critical systems?',
      options: [
        { key: 'a', text: 'Less than 1 hour (Requires continuous replication)', score: 10 },
        { key: 'b', text: '1 to 4 hours (Requires active tiered replication)', score: 7 },
        { key: 'c', text: '4 to 24 hours (Standard VM recovery)', score: 4 },
        { key: 'd', text: 'Over 24 hours / Currently Unsure', score: 1 },
      ],
    },
    {
      id: 'ransomware_defense',
      text: 'How are your backup copies isolated or protected against ransomware propagation?',
      options: [
        { key: 'a', text: 'Physical air-gapping or software-defined object immutability', score: 10 },
        { key: 'b', text: 'Cloud repository with independent admin accounts', score: 7 },
        { key: 'c', text: 'Replicated to secondary local storage/NAS arrays', score: 4 },
        { key: 'd', text: 'No active isolation or write-protection enabled', score: 1 },
      ],
    },
    {
      id: 'validation_freq',
      text: 'How frequently do you perform end-to-end recovery validation tests on your backups?',
      options: [
        { key: 'a', text: 'Automated daily test runs with integrity reporting', score: 10 },
        { key: 'b', text: 'Manual validation done weekly or bi-weekly', score: 7 },
        { key: 'c', text: 'Quarterly or semi-annual checks', score: 4 },
        { key: 'd', text: 'Ad-hoc, rarely, or only during system emergencies', score: 1 },
      ],
    },
    {
      id: 'saas_backup',
      text: 'What is your current strategy for backing up SaaS data (e.g., Microsoft 365, Salesforce)?',
      options: [
        { key: 'a', text: 'Dedicated third-party backup platform with daily snapshots', score: 10 },
        { key: 'b', text: 'Rely on standard built-in cloud retention rules only', score: 4 },
        { key: 'c', text: 'SaaS data is not backed up separately', score: 1 },
      ],
    },
    {
      id: 'dr_orchestration',
      text: 'In the event of a total site failure, how is your disaster recovery (DR) orchestrated?',
      options: [
        { key: 'a', text: 'Fully automated one-click failover to secondary DR site/cloud', score: 10 },
        { key: 'b', text: 'Documented manual execution playbook with team roles', score: 7 },
        { key: 'c', text: 'Basic recovery scripts exist but lack unified orchestration', score: 4 },
        { key: 'd', text: 'No formal disaster recovery plan or script catalog', score: 1 },
      ],
    },
  ];

  private readonly cyberSecurityQuestions: Question[] = [
    {
      id: 'endpoint_protection',
      text: 'What endpoint protection capabilities are active across your network workstations?',
      options: [
        { key: 'a', text: 'Fully managed EDR/XDR with continuous SOC coverage', score: 10 },
        { key: 'b', text: 'Standard antivirus/malware scanners on nodes', score: 4 },
        { key: 'c', text: 'Uncoordinated endpoint security layers', score: 1 },
      ],
    },
    {
      id: 'mfa_deployment',
      text: 'How widely is Multi-Factor Authentication (MFA) enforced in your enterprise?',
      options: [
        { key: 'a', text: 'Enforced for all logins, systems, VPNs, and email channels', score: 10 },
        { key: 'b', text: 'Enforced for email and cloud workspace entries only', score: 7 },
        { key: 'c', text: 'Enforced solely for external VPN connections', score: 4 },
        { key: 'd', text: 'MFA is optional or not deployed', score: 1 },
      ],
    },
    {
      id: 'network_segmentation',
      text: 'What is the level of network segmentation within your main local datacenters?',
      options: [
        { key: 'a', text: 'Zero-Trust model with micro-segmentation down to the VM level', score: 10 },
        { key: 'b', text: 'VLAN and subnet isolation rules in core routing layers', score: 7 },
        { key: 'c', text: 'Flat local network model where most nodes can ping each other', score: 1 },
      ],
    },
    {
      id: 'access_controls',
      text: 'How frequently are administrator and root system credentials audited?',
      options: [
        { key: 'a', text: 'Quarterly reviews aligned with least-privilege principles', score: 10 },
        { key: 'b', text: 'Annual access audits', score: 4 },
        { key: 'c', text: 'Ad-hoc reviews or when employees leave the company', score: 1 },
      ],
    },
    {
      id: 'patching_cycle',
      text: 'What is the standard cycle for patching high-severity server vulnerabilities?',
      options: [
        { key: 'a', text: 'Automated deployment within 48 hours of security patch release', score: 10 },
        { key: 'b', text: 'Monthly maintenance window installations', score: 7 },
        { key: 'c', text: 'Quarterly batch installation procedures', score: 4 },
        { key: 'd', text: 'Reactive installations when threat alerts are triggered', score: 1 },
      ],
    },
  ];

  getQuestions(surveyType: string): Question[] {
    if (surveyType.toLowerCase().includes('backup')) {
      return this.backupMaturityQuestions;
    }
    return this.cyberSecurityQuestions;
  }

  processSubmission(dto: SubmitSurveyDto) {
    const questions = this.getQuestions(dto.surveyType);
    let totalScore = 0;
    let maxPossibleScore = 0;

    const answersDetail = Object.entries(dto.answers).map(([qId, ansKey]) => {
      const q = questions.find((item) => item.id === qId);
      if (!q) return null;

      maxPossibleScore += Math.max(...q.options.map((opt) => opt.score));
      const opt = q.options.find((o) => o.key === ansKey);
      const score = opt ? opt.score : 0;
      totalScore += score;

      return {
        questionText: q.text,
        selectedAnswer: opt ? opt.text : 'No answer',
        scoreAwarded: score,
      };
    }).filter(Boolean);

    // Calculate rating percentage
    const percentage = maxPossibleScore > 0 ? (totalScore / maxPossibleScore) * 100 : 0;

    let maturityRating = 'Basic';
    let summaryRecommendation = '';

    if (percentage >= 80) {
      maturityRating = 'Optimized';
      summaryRecommendation = `Excellent resilience posture! Your enterprise is highly optimized for current security threat vectors. We recommend exploring multi-cloud cost reduction frameworks and hypervisor consolidation strategies using Verge.IO or automated recovery scripts to optimize operational costs.`;
    } else if (percentage >= 50) {
      maturityRating = 'Mature';
      summaryRecommendation = `Your systems have baseline protections, but significant recovery gaps exist. We recommend implementing automated daily recovery integrity checks and isolating critical storage tiers using ExaGrid Tiered Storage with Immutable Retention Time-Locks.`;
    } else {
      maturityRating = 'Basic';
      summaryRecommendation = `CRITICAL RISKS DETECTED. Your operations are highly vulnerable to ransomware shutdowns and critical data loss. We strongly suggest setting up a dedicated workshop with a Presales Engineer to architect a secure zero-trust backup solution with Commvault and immutable hardware repositories immediately.`;
    }

    return {
      surveyType: dto.surveyType,
      leadEmail: dto.leadEmail,
      leadName: dto.leadName,
      leadCompany: dto.leadCompany,
      totalScore,
      maxPossibleScore,
      percentage: Math.round(percentage),
      maturityRating,
      summaryRecommendation,
      answersDetail,
      submittedAt: new Date(),
    };
  }
}
