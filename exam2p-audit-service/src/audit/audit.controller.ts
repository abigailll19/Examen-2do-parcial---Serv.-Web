/**
 * Audit Controller - Endpoint REST: GET /exam2p-audit
 */
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { AuditService } from './audit.service';
import { Exam2PAuditLog } from './Exam2PAuditLog.entity';
import * as amqp from 'amqplib';

@Controller('exam2p-audit')
export class AuditController {
    private rabbitChannel: amqp.Channel = null;

    constructor(private readonly auditService: AuditService) {
        this.initRabbitMQ();
    }

    async initRabbitMQ() {
        try {
            const conn = await amqp.connect('amqp://localhost:5672');
            this.rabbitChannel = await conn.createChannel();
            await this.rabbitChannel.assertQueue('exam2p_audit_queue', { durable: false });
            
            // Escuchar eventos exam2p.record.deleted
            this.rabbitChannel.consume('exam2p_audit_queue', async (msg) => {
                if (msg) {
                    const data = JSON.parse(msg.content.toString());
                    console.log('📥 [RabbitMQ] Recibido: exam2p.record.deleted', data);
                    
                    // Guardar en BD
                    await this.auditService.create({
                        exam2p_entity: data.exam2p_entity || 'EventReceived',
                        exam2p_recordId: data.exam2p_recordId || 0,
                        exam2p_action: 'DELETE',
                        exam2p_user: data.exam2p_user || 'rabbitmq',
                        exam2p_detail: `Evento: ${JSON.stringify(data)}`,
                    });
                    console.log('✅ Guardado en BD');
                    this.rabbitChannel.ack(msg);
                }
            });
            console.log('🐰 RabbitMQ conectado y escuchando');
        } catch (e) {
            console.log('⚠️ RabbitMQ no disponible');
        }
    }

    // GET /exam2p-audit
    @Get()
    async findAll(): Promise<{ success: boolean; data: Exam2PAuditLog[] }> {
        const data = await this.auditService.findAll();
        return { success: true, data };
    }

    // GET /exam2p-audit/:id
    @Get(':id')
    async findOne(@Param('id') id: string) {
        const data = await this.auditService.findOne(+id);
        return { success: true, data };
    }

    // POST /exam2p-audit - Crea y emite evento RabbitMQ
    @Post()
    async create(@Body() body: Partial<Exam2PAuditLog>) {
        const log = await this.auditService.create(body);
        
        // Emitir evento exam2p.record.deleted si es DELETE
        if (log.exam2p_action === 'DELETE' && this.rabbitChannel) {
            try {
                this.rabbitChannel.sendToQueue(
                    'exam2p_audit_queue',
                    Buffer.from(JSON.stringify(log))
                );
                console.log('📤 [RabbitMQ] Emitido: exam2p.record.deleted');
            } catch (e) {
                console.log('⚠️ Error emitiendo a RabbitMQ');
            }
        }
        
        return { success: true, data: log };
    }
}
