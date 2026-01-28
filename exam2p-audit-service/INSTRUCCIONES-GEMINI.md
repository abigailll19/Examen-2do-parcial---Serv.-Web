# 🤖 INSTRUCCIONES - Probar MCP Tool con Gemini

## Prerequisitos:
1. Tener API Key de Google Gemini: https://makersuite.google.com/app/apikey

## Pasos:

### 1. Crear archivo `.env`
```bash
# En la raíz del proyecto exam2p-audit-service
GEMINI_API_KEY=tu_api_key_aqui
```

### 2. Ejecutar prueba con Gemini
```bash
cd exam2p-audit-service
npx ts-node src/mcp/test-gemini.ts
```

### 3. Qué verás (EVIDENCIA):
```
════════════════════════════════════════════════
🤖 PRUEBA MCP Tool con Gemini AI
Tool: exam2p_query_audit
════════════════════════════════════════════════

✅ Gemini configurado con tool: exam2p_query_audit

📝 Prompt: "Consulta los últimos 5 registros..."

✅ Gemini solicitó usar el tool:
{
  "name": "exam2p_query_audit",
  "args": { "limit": 5 }
}

🔧 Ejecutando tool...

🤖 [MCP Tool] Ejecutando: exam2p_query_audit
📍 Endpoint: GET http://localhost:3007/exam2p-audit
✅ [MCP Tool] 5 registros obtenidos

📊 RESULTADO DEL TOOL:
{
  "success": true,
  "tool": "exam2p_query_audit",
  "count": 5,
  "data": [...]
}

💬 RESPUESTA FINAL DE GEMINI:
"Aquí están los últimos 5 registros de auditoría..."
```

### 4. Evidencia para el examen:
📸 Capturar:
- Código: `src/mcp/exam2p_query_audit.ts`
- Log de la terminal mostrando la interacción con Gemini
- El tool siendo ejecutado por la IA
