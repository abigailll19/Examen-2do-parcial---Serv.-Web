/**
 * CAPA 1 - Taller 1: Microservicios + RabbitMQ
 * Función: Comunicación asíncrona
 * 
 * Evento RabbitMQ - Nombre EXACTO: exam2p.record.deleted
 */
import * as amqp from 'amqplib';

export const RABBITMQ_EVENT = 'exam2p.record.deleted';
const QUEUE = 'exam2p_audit_queue';

let channel: amqp.Channel = null;

export async function connectRabbitMQ() {
    try {
        const conn = await amqp.connect('amqp://localhost:5672');
        channel = await conn.createChannel();
        await channel.assertQueue(QUEUE, { durable: true });
        console.log(`🐰 RabbitMQ conectado - Queue: ${QUEUE}`);
        return channel;
    } catch (e) {
        console.log('⚠️ RabbitMQ no disponible');
        return null;
    }
}

// Emitir evento exam2p.record.deleted
export function emitRecordDeleted(data: any) {
    if (!channel) return false;
    channel.sendToQueue(QUEUE, Buffer.from(JSON.stringify({
        event: RABBITMQ_EVENT,
        data,
        timestamp: new Date().toISOString()
    })));
    console.log(`📤 [RabbitMQ] Emitido: ${RABBITMQ_EVENT}`);
    return true;
}

// Escuchar eventos con callback (SIN ack para evidencia - mensajes quedan como "Unacked")
export function listenRecordDeleted(callback: (data: any) => void) {
    if (!channel) return;
    channel.consume(QUEUE, (msg) => {
        if (msg) {
            const content = JSON.parse(msg.content.toString());
            console.log(`📥 [RabbitMQ] Recibido: ${RABBITMQ_EVENT}`);
            callback(content.data);
            // NO hacer ack() para que los mensajes permanezcan visibles en la cola
            // channel.ack(msg);  // ← Comentado para evidencia
        }
    });
}

export function getChannel() {
    return channel;
}
