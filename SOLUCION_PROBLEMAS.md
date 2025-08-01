# Solución de Problemas - Sistema de Zapatería

## Problemas Identificados y Soluciones

### 1. Configuración de Base de Datos

**Problema**: La configuración en `db.js` no coincide con la especificación original.

**Solución**: 
- Base de datos: `zapateria_db` (no `zapateria`)
- Contraseña: vacía (no `1010`)

Si tu configuración es diferente, modifica `zapateria-app/backend/db.js`:

```javascript
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // Tu contraseña real
  database: 'zapateria_db', // Tu nombre de base de datos real
  port: 3306
});
```

### 2. Procedimientos Almacenados para Horarios

**Problema**: Los horarios no funcionan porque faltan los procedimientos almacenados.

**Solución**: Ejecuta el archivo `horarios_procedures.sql` en MySQL Workbench:

1. Abre MySQL Workbench
2. Conéctate a tu base de datos
3. Abre el archivo `zapateria-app/backend/horarios_procedures.sql`
4. Ejecuta todo el script

### 3. Procedimientos Almacenados para Cobros

**Problema**: Los cobros no funcionan porque faltan los procedimientos almacenados.

**Solución**: Ejecuta el archivo `cobros_procedures.sql` en MySQL Workbench:

1. Abre MySQL Workbench
2. Conéctate a tu base de datos
3. Abre el archivo `zapateria-app/backend/cobros_procedures.sql`
4. Ejecuta todo el script

### 4. Formato de Hora

**Problema**: El backend espera formato `HH:MM:SS` pero el frontend envía `HH:MM`.

**Solución**: Ya corregido en el código. El frontend ahora agrega `:00` automáticamente.

### 5. Verificación de Funcionamiento

Para verificar que todo funciona:

1. **Reinicia el servidor**:
   ```bash
   cd zapateria-app/backend
   npm start
   ```

2. **Verifica la conexión a la base de datos**:
   - El servidor debe mostrar "✅ Conexión exitosa a MySQL"

3. **Prueba las APIs**:
   - Abre http://localhost:8080/api/horarios
   - Abre http://localhost:8080/api/cobros
   - Deben devolver una respuesta JSON

### 6. Problemas Específicos Reportados

#### "Este no me deja agregar"
- Verifica que todos los campos estén completos
- Revisa la consola del navegador para errores
- Verifica que la base de datos esté conectada

#### "Este no refleja, pero sí los carga en la base de datos"
- Refresca la página después de agregar
- Verifica que la función `loadHorarios()` se ejecute correctamente
- Revisa la consola del navegador para errores de red

#### "Los horarios no funcionan"
- Ejecuta los procedimientos almacenados de horarios
- Verifica que la tabla `Horario` exista en la base de datos
- Asegúrate de que haya al menos una sucursal registrada

#### "Los cobros no funcionan"
- Ejecuta los procedimientos almacenados de cobros
- Verifica que la tabla `CobroZapato` exista en la base de datos
- Revisa la consola del navegador para errores específicos

### 7. Verificación de Base de Datos

Ejecuta estas consultas en MySQL Workbench para verificar:

```sql
-- Verificar que las tablas existen
SHOW TABLES;

-- Verificar procedimientos almacenados
SHOW PROCEDURE STATUS WHERE Db = 'zapateria_db';

-- Verificar datos en horarios
SELECT * FROM Horario;

-- Verificar datos en cobros
SELECT * FROM CobroZapato;

-- Verificar datos en sucursales
SELECT * FROM Sucursal;
```

### 8. Logs de Error

Si hay problemas, revisa:

1. **Consola del navegador** (F12 → Console)
2. **Logs del servidor** en la terminal donde ejecutaste `npm start`
3. **Logs de MySQL** en MySQL Workbench

### 9. Contacto

Si los problemas persisten, proporciona:
- El error exacto que aparece
- La página específica donde ocurre
- Los logs de error del navegador y servidor 