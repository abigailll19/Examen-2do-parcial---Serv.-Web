/**
 * Audit Service - Lógica de negocio
 */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exam2PAuditLog } from './Exam2PAuditLog.entity';

@Injectable()
export class AuditService {
    constructor(
        @InjectRepository(Exam2PAuditLog)
        private auditRepo: Repository<Exam2PAuditLog>,
    ) {}

    async create(data: Partial<Exam2PAuditLog>): Promise<Exam2PAuditLog> {
        const log = this.auditRepo.create({
            exam2p_entity: data.exam2p_entity || '',
            exam2p_recordId: data.exam2p_recordId || 0,
            exam2p_action: data.exam2p_action || 'CREATE',
            exam2p_user: data.exam2p_user || 'system',
            exam2p_timestamp: new Date(),
            exam2p_detail: data.exam2p_detail || '',
        });
        return this.auditRepo.save(log);
    }

    async findAll(): Promise<Exam2PAuditLog[]> {
        return this.auditRepo.find({ order: { logId: 'DESC' } });
    }

    async findOne(id: number): Promise<Exam2PAuditLog> {
        return this.auditRepo.findOne({ where: { logId: id } });
    }
}
