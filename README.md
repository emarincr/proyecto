# 🖥️ Sistema de Control de Inventario de Activos Tecnológicos

Sistema profesional de gestión de inventario para activos tecnológicos desarrollado con **Node.js**, **Express**, **TypeScript** y **Prisma ORM**.

## 📋 Descripción

Sistema completo para gestionar el inventario de activos tecnológicos en una organización, incluyendo computadoras, monitores, kits de teclado/mouse y proyectores. Permite realizar operaciones CRUD, control de estados, asignación de responsables y seguimiento de ubicaciones.

## ✨ Características

- ✅ **CRUD Completo** para todos los activos tecnológicos
- ✅ **Control de Estados**: Disponible, Asignado, En mantenimiento, Dado de baja
- ✅ **Gestión de Responsables** y ubicaciones
- ✅ **Registro de Fechas** de adquisición
- ✅ **Campos de Observaciones** para notas adicionales
- ✅ **API RESTful** bien estructurada
- ✅ **Arquitectura MVC** (Model-View-Controller)
- ✅ **Validación de Datos** en todas las operaciones
- ✅ **Base de Datos SQLite** con Prisma ORM
- ✅ **TypeScript** para mayor seguridad de tipos
- ✅ **Interfaz Web** moderna y responsiva

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js + Express.js
- **Lenguaje**: TypeScript
- **ORM**: Prisma
- **Base de Datos**: SQLite
- **Frontend**: HTML5 + CSS3 + JavaScript
- **Arquitectura**: MVC (Model-View-Controller)

## 📦 Estructura del Proyecto

```
proyecto/
├── prisma/
│   ├── migrations/         # Migraciones de base de datos
│   └── schema.prisma       # Esquema de la base de datos
├── src/
│   ├── config/
│   │   └── database.ts     # Configuración de Prisma
│   ├── controllers/        # Controladores (lógica de negocio)
│   │   ├── ComputadoraController.ts
│   │   ├── MonitorController.ts
│   │   ├── KitTecladoMouseController.ts
│   │   └── ProyectorController.ts
│   ├── models/             # Modelos (acceso a datos)
│   │   ├── ComputadoraModel.ts
│   │   ├── MonitorModel.ts
│   │   ├── KitTecladoMouseModel.ts
│   │   └── ProyectorModel.ts
│   ├── routes/             # Rutas de la API
│   │   ├── computadoraRoutes.ts
│   │   ├── monitorRoutes.ts
│   │   ├── kitTecladoMouseRoutes.ts
│   │   └── proyectorRoutes.ts
│   ├── views/              # Vistas HTML
│   │   ├── public/
│   │   │   ├── css/
│   │   │   │   └── style.css
│   │   │   └── js/
│   │   │       └── app.js
│   │   └── index.html
│   └── index.ts            # Punto de entrada del servidor
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Instalación y Configuración

### Requisitos Previos

- Node.js (versión 18 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/emarincr/proyecto.git
   cd proyecto
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Generar cliente de Prisma**
   ```bash
   npm run prisma:generate
   ```

4. **Ejecutar migraciones (si es necesario)**
   ```bash
   npm run prisma:migrate
   ```

5. **Iniciar el servidor en modo desarrollo**
   ```bash
   npm run dev
   ```

El servidor estará disponible en `http://localhost:3000`

## 📖 Uso del Sistema

### Interfaz Web

Accede a `http://localhost:3000` para ver el dashboard principal con:
- Estadísticas generales de todos los activos
- Resumen de estados (Disponible, Asignado, En mantenimiento, Dado de baja)
- Navegación a las diferentes secciones

### API REST Endpoints

#### Computadoras

```
GET    /api/computadoras          # Listar todas las computadoras
GET    /api/computadoras/:id      # Obtener una computadora por ID
POST   /api/computadoras          # Crear nueva computadora
PUT    /api/computadoras/:id      # Actualizar computadora
DELETE /api/computadoras/:id      # Eliminar computadora
```

#### Monitores

```
GET    /api/monitores             # Listar todos los monitores
GET    /api/monitores/:id         # Obtener un monitor por ID
POST   /api/monitores             # Crear nuevo monitor
PUT    /api/monitores/:id         # Actualizar monitor
DELETE /api/monitores/:id         # Eliminar monitor
```

#### Kits Teclado/Mouse

```
GET    /api/kits-teclado-mouse    # Listar todos los kits
GET    /api/kits-teclado-mouse/:id # Obtener un kit por ID
POST   /api/kits-teclado-mouse    # Crear nuevo kit
PUT    /api/kits-teclado-mouse/:id # Actualizar kit
DELETE /api/kits-teclado-mouse/:id # Eliminar kit
```

#### Proyectores

```
GET    /api/proyectores           # Listar todos los proyectores
GET    /api/proyectores/:id       # Obtener un proyector por ID
POST   /api/proyectores           # Crear nuevo proyector
PUT    /api/proyectores/:id       # Actualizar proyector
DELETE /api/proyectores/:id       # Eliminar proyector
```

### Ejemplo de Petición POST

**Crear una computadora:**

```bash
curl -X POST http://localhost:3000/api/computadoras \
  -H "Content-Type: application/json" \
  -d '{
    "codigo": "PC-001",
    "marca": "Dell",
    "modelo": "OptiPlex 7090",
    "numeroSerie": "ABC123456",
    "procesador": "Intel Core i7-11700",
    "ramGB": 16,
    "almacenamientoGB": 512,
    "sistemaOperativo": "Windows 11 Pro",
    "estado": "Disponible",
    "fechaAdquisicion": "2024-01-15"
  }'
```

## 🎯 Modelos de Datos

### Computadora
- `codigo`: Código único del equipo
- `marca`: Marca del fabricante
- `modelo`: Modelo del equipo
- `numeroSerie`: Número de serie único
- `procesador`: Especificaciones del procesador
- `ramGB`: Memoria RAM en GB
- `almacenamientoGB`: Almacenamiento en GB
- `sistemaOperativo`: Sistema operativo instalado
- `estado`: Estado actual (Disponible, Asignado, En mantenimiento, Dado de baja)
- `ubicacion`: Ubicación física (opcional)
- `responsable`: Persona responsable (opcional)
- `fechaAdquisicion`: Fecha de adquisición
- `observaciones`: Notas adicionales (opcional)

### Monitor
- `codigo`: Código único
- `marca`: Marca del fabricante
- `modelo`: Modelo del monitor
- `numeroSerie`: Número de serie único
- `pulgadas`: Tamaño en pulgadas
- `resolucion`: Resolución de pantalla
- `tipoPanel`: Tipo de panel (IPS, TN, VA, etc.)
- `estado`, `ubicacion`, `responsable`, `fechaAdquisicion`, `observaciones`

### KitTecladoMouse
- `codigo`: Código único
- `marcaTeclado`: Marca del teclado
- `modeloTeclado`: Modelo del teclado
- `marcaMouse`: Marca del mouse
- `modeloMouse`: Modelo del mouse
- `tipoConexion`: Tipo de conexión (USB, Inalámbrico)
- `estado`, `ubicacion`, `responsable`, `fechaAdquisicion`, `observaciones`

### Proyector
- `codigo`: Código único
- `marca`: Marca del fabricante
- `modelo`: Modelo del proyector
- `numeroSerie`: Número de serie único
- `resolucion`: Resolución de proyección
- `lumenes`: Luminosidad en lúmenes
- `tecnologia`: Tecnología (LCD, DLP, LED)
- `estado`, `ubicacion`, `responsable`, `fechaAdquisicion`, `observaciones`

## 🔧 Scripts Disponibles

```bash
npm run dev              # Ejecutar en modo desarrollo (con hot-reload)
npm run build            # Compilar TypeScript a JavaScript
npm start                # Ejecutar en modo producción
npm run prisma:generate  # Generar cliente de Prisma
npm run prisma:migrate   # Ejecutar migraciones de base de datos
npm run prisma:studio    # Abrir Prisma Studio (GUI para BD)
```

## 🎨 Capturas de Pantalla

_(Aquí puedes agregar capturas de pantalla de tu aplicación cuando la ejecutes)_

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu característica (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

ISC License

## 👤 Autor

Proyecto desarrollado como sistema profesional de gestión de inventario.

## 🔮 Próximas Mejoras

- [ ] Sistema de autenticación y roles de usuario
- [ ] Reportes y exportación a PDF/Excel
- [ ] Búsqueda y filtros avanzados
- [ ] Historial de cambios de estado
- [ ] Notificaciones de mantenimiento programado
- [ ] Dashboard con gráficos estadísticos
- [ ] Sistema de códigos QR para activos
- [ ] API de importación masiva
- [ ] Respaldo automático de base de datos

## 📧 Soporte

Si tienes alguna pregunta o problema, por favor abre un issue en el repositorio.

---

**Desarrollado con ❤️ usando Node.js + TypeScript + Prisma**
