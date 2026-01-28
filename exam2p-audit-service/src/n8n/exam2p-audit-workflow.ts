/**
 * CAPA 4 - Taller 4: n8n + Docker
 * Función: Automatización
 * 
 * Workflow n8n - Nombre EXACTO: exam2p-audit-workflow
 */

export const N8N_WORKFLOW_NAME = 'exam2p-audit-workflow';

// Configuración del workflow para importar en n8n
export const workflowConfig = {
    name: N8N_WORKFLOW_NAME,
    nodes: [
        {
            parameters: {
                httpMethod: 'POST',
                path: 'exam2p-audit',
                responseMode: 'responseNode',
                options: {}
            },
            id: '1',
            name: 'Webhook',
            type: 'n8n-nodes-base.webhook',
            typeVersion: 1.1,
            position: [250, 300],
            webhookId: 'exam2p-audit'
        },
        {
            parameters: {
                respondWith: 'json',
                responseBody: '={{ { "status": "received", "event": $json.event, "timestamp": $now } }}'
            },
            id: '2',
            name: 'Respond to Webhook',
            type: 'n8n-nodes-base.respondToWebhook',
            typeVersion: 1,
            position: [450, 300]
        }
    ],
    connections: {
        'Webhook': {
            main: [[{ node: 'Respond to Webhook', type: 'main', index: 0 }]]
        }
    },
    pinData: {},
    settings: {
        executionOrder: 'v1'
    }
};

export function getWorkflowJSON() {
    return JSON.stringify(workflowConfig, null, 2);
}
