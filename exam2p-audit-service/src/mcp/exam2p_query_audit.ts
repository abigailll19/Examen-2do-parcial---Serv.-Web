/**
 * CAPA 3 - Taller 3: MCP + Gemini
 * Función: Orquestación con IA
 * 
 * Tool MCP - Nombre EXACTO: exam2p_query_audit
 * Conecta con GET /exam2p-audit
 */

import axios from 'axios';

export const MCP_TOOL_NAME = 'exam2p_query_audit';

// Definición del tool para MCP - JSON Schema
export const exam2p_query_audit = {
    name: MCP_TOOL_NAME,
    description: 'Consulta registros de auditoría del sistema desde el microservicio exam2p-audit-service',
    inputSchema: {
        type: 'object',
        properties: {
            limit: { 
                type: 'number', 
                description: 'Límite de registros a retornar (opcional)',
                default: 50 
            }
        }
    }
};

// Handler del tool - Conecta con GET /exam2p-audit
export async function executeQueryAudit(params: any = {}) {
    const limit = params.limit || 50;
    const url = 'http://localhost:3007/exam2p-audit';
    
    console.log(`🤖 [MCP Tool] Ejecutando: ${MCP_TOOL_NAME}`);
    console.log(`📍 Endpoint: GET ${url}`);
    console.log(`🔢 Limit: ${limit}`);
    
    try {
        const response = await axios.get(url);
        const results = response.data.slice(0, limit);
        
        console.log(`✅ [MCP Tool] ${results.length} registros obtenidos`);
        return {
            success: true,
            tool: MCP_TOOL_NAME,
            count: results.length,
            data: results
        };
    } catch (error) {
        console.log(`❌ [MCP Tool] Error: ${error.message}`);
        return {
            success: false,
            tool: MCP_TOOL_NAME,
            error: error.message
        };
    }
}

// Handler alternativo para uso interno (sin HTTP)
export async function handleQueryAudit(params: any, auditLogs: any[]) {
    let results = [...auditLogs];

    if (params.entity) {
        results = results.filter(l => l.exam2p_entity?.includes(params.entity));
    }
    if (params.action) {
        results = results.filter(l => l.exam2p_action === params.action);
    }
    if (params.user) {
        results = results.filter(l => l.exam2p_user?.includes(params.user));
    }

    console.log(`🤖 [MCP] ${MCP_TOOL_NAME} - ${results.length} resultados`);
    return results.slice(0, params.limit || 50);
}
