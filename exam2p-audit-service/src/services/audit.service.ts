/**
 * SERVICIO - Lógica de negocio para auditoría
 */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exam2PAuditLog } from '../entities/Exam2PAuditLog';

@Injectable()
export class AuditService {

    constructor(
        @InjectRepository(Exam2PAuditLog)
        private readonly auditRepo: Repository<Exam2PAuditLog>
    ) {}

    async findAll(): Promise<Exam2PAuditLog[]> {
        return this.auditRepo.find({ order: { logId: 'DESC' } });
    }

    async findById(id: number): Promise<Exam2PAuditLog> {
        return this.auditRepo.findOne({ where: { logId: id } });
    }

    async create(data: Partial<Exam2PAuditLog>): Promise<Exam2PAuditLog> {
        const log = this.auditRepo.create(data);
        return this.auditRepo.save(log);
    }

    async findByEntity(entity: string): Promise<Exam2PAuditLog[]> {
        return this.auditRepo.find({
            where: { exam2p_entity: entity },
            order: { logId: 'DESC' }
        });
    }

    async findByAction(action: string): Promise<Exam2PAuditLog[]> {
        return this.auditRepo.find({
            where: { exam2p_action: action },
            order: { logId: 'DESC' }
        });
    }
}
