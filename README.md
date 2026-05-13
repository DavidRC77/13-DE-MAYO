# Tienda de Mascotas — Next.js + Supabase + MVC

Arquitectura: MVC con TypeScript. Incluye modelos en `models/`, servicios en `services/` y controladores (server actions) en `controllers/`.

Variables de entorno (copiar `.env.local.example` a `.env.local`):

- `SUPABASE_URL` — URL del proyecto Supabase
- `SUPABASE_SERVICE_KEY` — Service role key (usar en servidor)

Comandos:

```
npm install
npm run dev
```

Notas:
- Se asume una tabla `pets` con columnas: `id (uuid)`, `nombre`, `raza`, `color`, `tipo`, `created_at`.
- Las acciones `createPet`, `updatePet`, `deletePet` y `getPets` devuelven mensajes de confirmación.

SQL DDL
-- Archivo: db/schema.sql
El repositorio incluye `db/schema.sql` con el DDL para las tablas `pet_types`, `pets` y `owners`.
Puedes aplicarlo en Supabase SQL editor o con `psql` si tienes acceso directo a la base de datos.

Ejemplo (psql):

```bash
# Conexión directa (REEMPLAZAR con tus credenciales)
psql "postgresql://usuario:password@HOST:PORT/database" -f db/schema.sql
```

O en Supabase (SQL editor): pega el contenido de `db/schema.sql` y ejecútalo.

