# Sistema de Gestión Zapatería - Reparadora Fercho

Sistema completo de gestión para zapatería que incluye gestión de clientes, pedidos, materiales, sucursales, horarios y cobros.

## Características

- 📊 Dashboard con estadísticas en tiempo real
- 👥 Gestión de clientes
- 📋 Gestión de pedidos
- 🏪 Gestión de sucursales
- 🕒 Gestión de horarios
- 💰 Sistema de cobros
- 🛠️ Gestión de materiales
- 💳 Métodos de pago

## Tecnologías

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Backend**: Node.js, Express.js
- **Base de datos**: MySQL
- **Despliegue**: Render

## Instalación Local

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/zapateria-app.git
   cd zapateria-app
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar base de datos**
   - Crear base de datos MySQL llamada `zapateria`
   - Ejecutar el script `backend/create_tables.sql`

4. **Configurar variables de entorno**
   Crear archivo `.env` en la raíz del proyecto:
   ```
   DB_HOST=localhost
   DB_USER=tu_usuario
   DB_PASSWORD=tu_password
   DB_NAME=zapateria
   PORT=8080
   ```

5. **Ejecutar la aplicación**
   ```bash
   npm start
   ```

6. **Abrir en el navegador**
   ```
   http://localhost:8080
   ```

## Despliegue en Render

1. **Crear cuenta en Render**
   - Ir a [render.com](https://render.com)
   - Crear cuenta gratuita

2. **Crear nueva Web Service**
   - Click en "New +"
   - Seleccionar "Web Service"
   - Conectar tu repositorio de GitHub

3. **Configurar el servicio**
   - **Name**: zapateria-app
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

4. **Configurar variables de entorno**
   En la sección "Environment Variables":
   ```
   DB_HOST=tu_host_mysql
   DB_USER=tu_usuario_mysql
   DB_PASSWORD=tu_password_mysql
   DB_NAME=zapateria
   PORT=10000
   ```

5. **Desplegar**
   - Click en "Create Web Service"
   - Esperar a que se complete el despliegue

## Estructura del Proyecto

```
zapateria-app/
├── backend/
│   ├── routes/
│   │   ├── clienteRoutes.js
│   │   ├── pedidoRoutes.js
│   │   ├── materialRoutes.js
│   │   ├── metodoPagoRoutes.js
│   │   ├── sucursalRoutes.js
│   │   ├── horarioRoutes.js
│   │   ├── cobroRoutes.js
│   │   └── dashboardRoutes.js
│   ├── db.js
│   ├── server.js
│   └── create_tables.sql
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── index.html
│   ├── cliente.html
│   ├── pedido.html
│   ├── material.html
│   ├── metodo-pago.html
│   ├── sucursal.html
│   ├── horario.html
│   └── cobro.html
├── package.json
└── README.md
```

## API Endpoints

- `GET /api/clientes` - Obtener todos los clientes
- `POST /api/clientes` - Crear nuevo cliente
- `PUT /api/clientes/:id` - Actualizar cliente
- `DELETE /api/clientes/:id` - Eliminar cliente

- `GET /api/pedidos` - Obtener todos los pedidos
- `POST /api/pedidos` - Crear nuevo pedido
- `PUT /api/pedidos/:id` - Actualizar pedido
- `DELETE /api/pedidos/:id` - Eliminar pedido

- `GET /api/dashboard/stats` - Obtener estadísticas del dashboard

## Contribuir

1. Fork el proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## Contacto

Tu Nombre - [@tu_twitter](https://twitter.com/tu_twitter) - email@example.com

Link del proyecto: [https://github.com/tu-usuario/zapateria-app](https://github.com/tu-usuario/zapateria-app) 