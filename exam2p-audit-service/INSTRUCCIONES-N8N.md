# 📋 INSTRUCCIONES - Importar Workflow en n8n

## Paso 1: Abrir n8n
- URL: http://localhost:5678
- (Si es primera vez, configura usuario/contraseña)

## Paso 2: Importar workflow
1. Clic en el botón **"+"** (esquina superior derecha)
2. Seleccionar **"Import from File"**
3. Buscar archivo: `src/n8n/exam2p-audit-workflow.json`
4. Importar

## Paso 3: Activar webhook
1. En el nodo **"Webhook exam2p.audit.deletion"** verás la URL del webhook:
   - Production URL: `http://localhost:5678/webhook/exam2p-audit`
2. Clic en el botón **"Active"** (arriba) para activar el workflow

## Paso 4: Probar webhook desde PowerShell

Abre una terminal nueva y ejecuta:

```powershell
$body = @{
    exam2p_entity = "Negocio"
    exam2p_recordId = 999
    exam2p_action = "DELETE"
    exam2p_user = "admin@test.com"
    exam2p_detail = "PRUEBA WEBHOOK EXAM2P"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3007/exam2p-audit" -Method POST -ContentType "application/json" -Body $body
```

## Paso 5: Ver resultado
- En la consola del servidor NestJS verás:
  ```
  🔔 Disparando webhook exam2p.audit.deletion
  📤 [Webhook] Enviando exam2p.audit.deletion
  ✅ [Webhook] exam2p.audit.deletion enviado exitosamente
  ```

- En n8n verás las ejecuciones en el panel **"Executions"**

## Evidencia
📸 Capturar:
1. Panel de n8n mostrando el workflow activo
2. Ejecución exitosa en n8n
3. Log de consola del servidor mostrando webhook enviado
