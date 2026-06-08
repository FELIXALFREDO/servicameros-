# Configuración de Google Sheets para ServiCameros

## Paso 1: Crear la Hoja de Cálculo

1. Ve a [Google Sheets](https://sheets.google.com) y crea una hoja nueva.
2. Nómbrala **"ServiCameros - Leads"**.
3. En la **fila 1**, escribe estos encabezados exactos:

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| Nombre | Teléfono | Email | Servicio | Mensaje | Fecha |

## Paso 2: Crear el Google Apps Script

1. En tu hoja de cálculo, ve a **Extensiones > Apps Script**.
2. Borra todo el código que aparezca y pega el siguiente:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.nombre || '',
      data.telefono || '',
      data.email || '',
      data.servicio || '',
      data.mensaje || '',
      data.fecha || new Date().toLocaleString('es-ES')
    ]);
    
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Guarda el archivo (Ctrl+S). Dale un nombre como "FormHandler".

## Paso 3: Desplegar como Web App

1. Haz clic en **Implementar > Nueva implementación**.
2. En "Tipo", selecciona **Aplicación web**.
3. Configura:
   - **Descripción:** "ServiCameros Lead Form"
   - **Ejecutar como:** Tu cuenta
   - **Quién tiene acceso:** **Cualquiera**
4. Haz clic en **Implementar**.
5. Autoriza la aplicación cuando te lo pida.
6. **Copia la URL** que te genera (será algo como `https://script.google.com/macros/s/AKfyc.../exec`).

## Paso 4: Conectar con la Web

1. Abre el archivo `landing_script.js` en tu proyecto.
2. Busca la línea:
   ```
   const GOOGLE_SHEETS_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Reemplázala con tu URL real:
   ```
   const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/TU_ID_AQUI/exec';
   ```
4. ¡Listo! Cada envío del formulario se guardará automáticamente en tu Google Sheet.

## Nota

Mientras no configures la URL, el formulario funciona en **modo demo**: simula el envío y muestra un mensaje de éxito sin guardar datos realmente.
