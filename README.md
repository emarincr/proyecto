# Sistema de Control de Inventario de Activos Tecnológicos

Sistema de gestión de inventario para activos tecnológicos desarrollado con Express.js, TypeScript y Prisma ORM.

## Características

- Gestión de computadoras, monitores, kits de teclado/mouse y proyectores
- API RESTful completa con operaciones CRUD
- Interfaz web moderna y responsive
- Base de datos SQLite con Prisma ORM
- TypeScript para seguridad de tipos

## Tecnologías

- **Backend:** Node.js, Express.js, TypeScript
- **Base de datos:** SQLite con Prisma ORM
- **Frontend:** HTML, CSS, JavaScript

## Estructura del Proyecto

```
.
├── prisma/
│   ├── schema.prisma       # Esquema de base de datos
│   └── migrations/         # Migraciones de BD
├── src/
│   ├── config/
│   │   └── database.ts     # Configuración de Prisma
│   ├── controllers/        # Controladores de la API
│   ├── models/             # Modelos de datos
│   ├── routes/             # Rutas de Express
│   ├── views/              # Vistas y archivos estáticos
│   ├── app.ts              # Configuración de Express
│   └── server.ts           # Punto de entrada del servidor
├── package.json
└── tsconfig.json
```

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Generar el cliente de Prisma:
```bash
npm run prisma:generate
```

3. Ejecutar migraciones (si es necesario):
```bash
npm run prisma:migrate
```

## Uso

### Modo desarrollo

```bash
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

### Modo producción

1. Compilar TypeScript:
```bash
npm run build
```

2. Iniciar el servidor:
```bash
npm start
```

## API Endpoints

### Computadoras
- `GET /api/computadoras` - Obtener todas las computadoras
- `GET /api/computadoras/:id` - Obtener una computadora por ID
- `POST /api/computadoras` - Crear nueva computadora
- `PUT /api/computadoras/:id` - Actualizar computadora
- `DELETE /api/computadoras/:id` - Eliminar computadora

### Monitores
- `GET /api/monitores` - Obtener todos los monitores
- `GET /api/monitores/:id` - Obtener un monitor por ID
- `POST /api/monitores` - Crear nuevo monitor
- `PUT /api/monitores/:id` - Actualizar monitor
- `DELETE /api/monitores/:id` - Eliminar monitor

### Kits Teclado/Mouse
- `GET /api/kits` - Obtener todos los kits
- `GET /api/kits/:id` - Obtener un kit por ID
- `POST /api/kits` - Crear nuevo kit
- `PUT /api/kits/:id` - Actualizar kit
- `DELETE /api/kits/:id` - Eliminar kit

### Proyectores
- `GET /api/proyectores` - Obtener todos los proyectores
- `GET /api/proyectores/:id` - Obtener un proyector por ID
- `POST /api/proyectores` - Crear nuevo proyector
- `PUT /api/proyectores/:id` - Actualizar proyector
- `DELETE /api/proyectores/:id` - Eliminar proyector

## Estados de Activos

Los activos pueden tener los siguientes estados:
- **Disponible:** Activo en almacén, listo para asignar
- **Asignado:** Activo en uso por un usuario
- **En mantenimiento:** Activo en reparación o mantenimiento
- **Dado de baja:** Activo fuera de servicio

## Campos Obligatorios

### Computadora
- código, marca, modelo, número de serie
- procesador, RAM (GB), almacenamiento (GB), sistema operativo
- fecha de adquisición

### Monitor
- código, marca, modelo, número de serie
- pulgadas, resolución, fecha de adquisición

### Kit Teclado/Mouse
- código, marca teclado, modelo teclado
- marca mouse, modelo mouse, tipo de conexión
- fecha de adquisición

### Proyector
- código, marca, modelo, número de serie
- resolución, lúmenes, fecha de adquisición

## Licencia

ISC
