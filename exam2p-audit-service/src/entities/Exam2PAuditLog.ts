/**
 * ENTIDAD OBLIGATORIA - Nombre EXACTO: Exam2PAuditLog
 * Atributos EXACTOS según especificación
 */
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('exam2p_audit_log')
export class Exam2PAuditLog {
    @PrimaryGeneratedColumn()
    logId: number;  // PK, autoincrement

    @Column()
    exam2p_entity: string;  // Nombre de la entidad afectada

    @Column()
    exam2p_recordId: number;  // ID del registro modificado/eliminado

    @Column()
    exam2p_action: string;  // "CREATE" | "UPDATE" | "DELETE"

    @Column()
    exam2p_user: string;  // Usuario que realizó la acción

    @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
    exam2p_timestamp: Date;  // Fecha y hora de la acción

    @Column({ nullable: true })
    exam2p_detail: string;  // Descripción adicional
}
