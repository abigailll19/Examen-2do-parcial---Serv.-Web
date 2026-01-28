/**
 * CAPA 2 - Taller 2: Webhooks
 * Función: Comunicación hacia n8n
 * 
 * Evento Webhook - Nombre EXACTO: exam2p.audit.deletion
 */
import axios from 'axios';

export const WEBHOOK_EVENT = 'exam2p.audit.deletion';
const N8N_URL = process.env.N8N_WEBHOOK_URL || 'http://localhost:5678/webhook/exam2p-audit';

export async function sendWebhookDeletion(data: any, url = N8N_URL) {
    try {
        const payload = {
            event: WEBHOOK_EVENT,
            timestamp: new Date().toISOString(),
            data
        };
        
        console.log(`📤 [Webhook] Enviando ${WEBHOOK_EVENT}`);
        console.log(`📍 URL: ${url}`);
        console.log(`📦 Payload:`, JSON.stringify(payload, null, 2));
        
        await axios.post(url, payload, { timeout: 5000 });
        console.log(`✅ [Webhook] ${WEBHOOK_EVENT} enviado exitosamente`);
        return true;
    } catch (e) {
        console.log(`⚠️ [Webhook] n8n no disponible - ${e.message || 'timeout'}`);
        return false;
    }
}
