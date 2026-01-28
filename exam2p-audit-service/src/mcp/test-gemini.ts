/**
 * PRUEBA MCP Tool con Gemini AI
 * Tool: exam2p_query_audit
 * 
 * Requisito: Variable de entorno GEMINI_API_KEY
 */

import { GoogleGenerativeAI } from '@google/generative-ai';
import { exam2p_query_audit, executeQueryAudit } from './exam2p_query_audit';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'YOUR_API_KEY_HERE';

// Configurar Gemini con el MCP tool
async function testWithGemini() {
    console.log('════════════════════════════════════════════════');
    console.log('🤖 PRUEBA MCP Tool con Gemini AI');
    console.log('Tool: exam2p_query_audit');
    console.log('════════════════════════════════════════════════\n');

    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
        console.log('❌ Error: Configura GEMINI_API_KEY en .env');
        console.log('Ejemplo: GEMINI_API_KEY=tu_clave_aqui\n');
        return;
    }

    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    
    // Configurar modelo con function calling
    const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        tools: [{
            functionDeclarations: [{
                name: exam2p_query_audit.name,
                description: exam2p_query_audit.description,
                parameters: exam2p_query_audit.inputSchema
            }]
        }]
    });

    console.log('✅ Gemini configurado con tool: exam2p_query_audit\n');

    // Prompt para que Gemini use el tool
    const prompt = 'Consulta los últimos 5 registros de auditoría usando el tool exam2p_query_audit';
    
    console.log(`📝 Prompt: "${prompt}"\n`);
    console.log('🔄 Enviando a Gemini...\n');

    try {
        const result = await model.generateContent(prompt);
        const response = result.response;
        
        // Verificar si Gemini quiere usar el tool
        const functionCall = response.functionCalls()?.[0];
        
        if (functionCall) {
            console.log('✅ Gemini solicitó usar el tool:\n');
            console.log(JSON.stringify(functionCall, null, 2));
            console.log('\n🔧 Ejecutando tool...\n');
            
            // Ejecutar el tool
            const toolResult = await executeQueryAudit(functionCall.args);
            
            console.log('\n📊 RESULTADO DEL TOOL:\n');
            console.log(JSON.stringify(toolResult, null, 2));
            
            // Enviar resultado de vuelta a Gemini
            console.log('\n🔄 Enviando resultado a Gemini...\n');
            
            const result2 = await model.generateContent([
                { text: prompt },
                { functionResponse: {
                    name: functionCall.name,
                    response: toolResult
                }}
            ]);
            
            const finalResponse = result2.response.text();
            console.log('💬 RESPUESTA FINAL DE GEMINI:\n');
            console.log(finalResponse);
            
        } else {
            console.log('ℹ️ Gemini no usó el tool. Respuesta directa:\n');
            console.log(response.text());
        }
        
        console.log('\n════════════════════════════════════════════════');
        console.log('✅ PRUEBA COMPLETADA');
        console.log('════════════════════════════════════════════════');
        
    } catch (error) {
        console.error('\n❌ Error:', error.message);
        console.log('\nVerifica:');
        console.log('1. GEMINI_API_KEY está configurada correctamente');
        console.log('2. El servidor NestJS está corriendo en :3007');
        console.log('3. Hay registros en la BD');
    }
}

// Ejecutar prueba
testWithGemini();
