# 🚀 Guía de Despliegue en Render

## Pasos para desplegar en Render

### 1. Preparar el Repositorio

1. **Crear repositorio en GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/zapateria-app.git
   git push -u origin main
   ```

2. **Verificar archivos necesarios**
   - ✅ `package.json` (en la raíz)
   - ✅ `backend/server.js`
   - ✅ `backend/db.js` (configurado para variables de entorno)
   - ✅ `frontend/` (archivos HTML/CSS/JS)
   - ✅ `.gitignore`

### 2. Crear Cuenta en Render

1. Ir a [render.com](https://render.com)
2. Crear cuenta gratuita
3. Conectar con tu cuenta de GitHub

### 3. Crear Web Service

1. **Click en "New +"**
2. **Seleccionar "Web Service"**
3. **Conectar repositorio de GitHub**
4. **Configurar el servicio:**

   - **Name**: `zapateria-app`
   - **Environment**: `Node`
   - **Region**: `Oregon (US West)` (o la más cercana)
   - **Branch**: `main`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: `Free`

### 4. Configurar Variables de Entorno

En la sección "Environment Variables", agregar:

```
NODE_ENV=production
PORT=10000
DB_HOST=tu_host_mysql
DB_USER=tu_usuario_mysql
DB_PASSWORD=tu_password_mysql
DB_NAME=zapateria
DB_PORT=3306
```

### 5. Base de Datos MySQL

**Opción A: MySQL Local (para desarrollo)**
- Usar tu MySQL local
- Configurar variables de entorno con tu IP pública

**Opción B: MySQL en la nube (recomendado)**
- [PlanetScale](https://planetscale.com) (gratuito)
- [Railway](https://railway.app) (gratuito)
- [Clever Cloud](https://clever-cloud.com) (gratuito)

### 6. Configurar Base de Datos Remota

1. **Crear base de datos MySQL en la nube**
2. **Ejecutar el script SQL:**
   ```sql
   -- Copiar contenido de backend/create_tables.sql
   -- Ejecutar en tu base de datos remota
   ```

3. **Obtener credenciales de conexión:**
   - Host
   - Usuario
   - Contraseña
   - Puerto (generalmente 3306)

### 7. Actualizar Variables de Entorno

En Render, actualizar las variables con los datos de tu base de datos:

```
DB_HOST=tu_host_mysql_remoto
DB_USER=tu_usuario_mysql
DB_PASSWORD=tu_password_mysql
DB_NAME=zapateria
```

### 8. Desplegar

1. **Click en "Create Web Service"**
2. **Esperar a que se complete el build**
3. **Verificar logs** para detectar errores

### 9. Verificar Despliegue

1. **Revisar logs en Render**
2. **Probar endpoints:**
   - `https://tu-app.onrender.com/`
   - `https://tu-app.onrender.com/api/clientes`
   - `https://tu-app.onrender.com/api/pedidos`

### 10. Solución de Problemas Comunes

#### Error: "Cannot find module"
```bash
# Verificar que todas las dependencias estén en package.json
npm install
```

#### Error: "Connection refused" (Base de datos)
- Verificar credenciales de MySQL
- Asegurar que la base de datos esté accesible desde internet
- Verificar firewall/seguridad

#### Error: "Port already in use"
- Render asigna automáticamente el puerto
- Usar `process.env.PORT` en server.js ✅

#### Error: "Static files not found"
- Verificar que `frontend/` esté en el repositorio
- Verificar configuración de `express.static()`

### 11. URLs de Prueba

Una vez desplegado, tu aplicación estará disponible en:
- **Dashboard**: `https://tu-app.onrender.com/`
- **Clientes**: `https://tu-app.onrender.com/cliente.html`
- **Pedidos**: `https://tu-app.onrender.com/pedido.html`
- **API**: `https://tu-app.onrender.com/api/`

### 12. Monitoreo

- **Logs**: Revisar logs en Render Dashboard
- **Métricas**: Monitorear uso de recursos
- **Errores**: Configurar alertas si es necesario

### 13. Actualizaciones

Para actualizar la aplicación:
```bash
git add .
git commit -m "Update description"
git push origin main
```

Render detectará automáticamente los cambios y redeployará.

---

## ✅ Checklist de Despliegue

- [ ] Repositorio en GitHub
- [ ] Base de datos MySQL configurada
- [ ] Variables de entorno configuradas
- [ ] Build exitoso en Render
- [ ] Aplicación accesible via HTTPS
- [ ] APIs funcionando correctamente
- [ ] Dashboard mostrando datos reales

---

**¡Tu aplicación estará lista para usar en producción! 🎉** 