
import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { AuditService } from '../services/audit.service';
import { emitRecordDeleted } from '../rabbitmq/exam2p.record.deleted';
import { sendWebhookDeletion } from '../webhooks/exam2p.audit.deletion';
import { handleQueryAudit, executeQueryAudit } from '../mcp/exam2p_query_audit';

@Controller('exam2p-audit')
export class Exam2pAuditController {

    constructor(private readonly auditService: AuditService) {}

    // Endpoint REST: GET /exam2p-audit
    @Get()
    async getAuditLogs(@Query() query: any) {
        const logs = await this.auditService.findAll();
        
        // Si hay parámetros, usar MCP tool para filtrar
        if (Object.keys(query).length > 0) {
            return handleQueryAudit(query, logs);
        }
        return logs;
    }

    // POST /exam2p-audit - Crear registro
    @Post()
    async createAuditLog(@Body() data: any) {
        const log = await this.auditService.create(data);
        
        // Capa 1: Emitir evento RabbitMQ
        emitRecordDeleted(log);
        
        // Capa 2: Webhook SOLO cuando action === "DELETE"
        if (log.exam2p_action === 'DELETE') {
            console.log('🔔 Disparando webhook exam2p.audit.deletion (DELETE detectado)');
            await sendWebhookDeletion(log);
        }
        
        return log;
    }

    // POST /exam2p-audit/delete - Registrar eliminación
    @Post('delete')
    async recordDeletion(@Body() data: any) {
        const log = await this.auditService.create({
            ...data,
            exam2p_action: 'DELETE'
        });
        
        // Capa 1: Emitir evento RabbitMQ
        emitRecordDeleted(log);
        
        // Capa 2: Webhook hacia n8n (exam2p.audit.deletion)
        console.log('🔔 Disparando webhook exam2p.audit.deletion');
        await sendWebhookDeletion(log);
        
        return log;
    }

    // GET /exam2p-audit/mcp-test - Probar MCP Tool
    @Get('mcp-test')
    async testMcpTool(@Query('limit') limit?: number) {
        console.log('🤖 [TEST] Probando MCP Tool: exam2p_query_audit');
        const result = await executeQueryAudit({ limit: limit || 50 });
        return result;
    }
}
