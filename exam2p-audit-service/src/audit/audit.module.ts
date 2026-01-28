/**
 * Audit Module
 */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Exam2PAuditLog } from './Exam2PAuditLog.entity';
import { AuditService } from './audit.service';
import { AuditController } from './audit.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([Exam2PAuditLog]),
    ],
    controllers: [AuditController],
    providers: [AuditService],
    exports: [AuditService],
})
export class AuditModule {}
