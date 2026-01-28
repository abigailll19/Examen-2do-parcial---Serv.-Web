/**
 * Main - Punto de entrada del microservicio
 * Puerto: 3007
 */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { connectRabbitMQ, listenRecordDeleted } from './rabbitmq/exam2p.record.deleted';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.enableCors();
    
    await app.listen(3007);

    console.log('════════════════════════════════════════════════');
    console.log('  🔍 exam2p-audit-service (NestJS)');
    console.log('  🚀 HTTP: http://localhost:3007');
    console.log('  📋 Endpoint: GET/POST /exam2p-audit');
    console.log('  💾 BD SQLite: exam2p_audit.db');
    console.log('════════════════════════════════════════════════');

    // Conectar RabbitMQ y escuchar eventos
    const channel = await connectRabbitMQ();
    if (channel) {
        listenRecordDeleted((data) => {
            console.log('🐰 [RabbitMQ] Mensaje recibido:');
            console.log(JSON.stringify(data, null, 2));
        });
    }
}

bootstrap();


