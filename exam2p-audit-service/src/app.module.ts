/**
 * App Module - Configuración principal con BD SQLite
 * Microservicio: exam2p-audit-service
 */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Exam2PAuditLog } from './entities/Exam2PAuditLog';
import { Exam2pAuditController } from './controllers/exam2p-audit.controller';
import { AuditService } from './services/audit.service';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'sqlite',
            database: 'exam2p_audit.db',
            entities: [Exam2PAuditLog],
            synchronize: true,
        }),
        TypeOrmModule.forFeature([Exam2PAuditLog]),
    ],
    controllers: [Exam2pAuditController],
    providers: [AuditService],
})
export class AppModule {}
