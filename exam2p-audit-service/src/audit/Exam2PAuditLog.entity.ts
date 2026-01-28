/**
 * ENTIDAD: Exam2PAuditLog
 * BD SQLite propia
 */
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('exam2p_audit_log')
export class Exam2PAuditLog {
    @PrimaryGeneratedColumn()
    logId: number;

    @Column()
    exam2p_entity: string;

    @Column()
    exam2p_recordId: number;

    @Column()
    exam2p_action: string;

    @Column()
    exam2p_user: string;

    @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
    exam2p_timestamp: Date;

    @Column({ nullable: true })
    exam2p_detail: string;
}
