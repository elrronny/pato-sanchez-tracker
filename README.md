# Pato Sánchez Tracker

Sistema Operativo Financiero Personal. React + TypeScript + Vite + TailwindCSS + Supabase.

Este proyecto ya viene con:
- La estructura de carpetas completa de la arquitectura v1.1 (`app/`, `modules/`, `engines/`, `shared/`, `core/`).
- Conexión real a tu proyecto de Supabase **PATO SANCHEZ - TRACKER**, con los tipos de TypeScript generados desde las 16 tablas reales.
- Login y registro funcionando de verdad contra Supabase Auth (correo + contraseña).
- Una página de Dashboard que hace una consulta real a la base de datos, para comprobar que todo esté conectado.
- Los otros 7 módulos como placeholders navegables, listos para construirse uno por uno.

---

## 1. Antes de empezar

Necesitas tener instalado:

- **Node.js 20 o superior** — revisa con `node --version`. Si no lo tienes: [nodejs.org](https://nodejs.org)
- **Git** — revisa con `git --version`
- Una cuenta de **GitHub** (para subir el código)
- Opcional pero recomendado: **VS Code** como editor

## 2. Descomprime y entra al proyecto

```bash
unzip pato-sanchez-tracker.zip
cd pato-sanchez-tracker
```

## 3. Instala las dependencias

```bash
npm install
```

Esto va a tardar uno o dos minutos la primera vez — está bajando React, Supabase, TailwindCSS y todas las librerías que ya definimos en la arquitectura (React Hook Form, Zod, Zustand, TanStack Query, etc.).

## 4. Verifica tus variables de entorno

El archivo `.env` **ya viene incluido** con la URL y la llave pública de tu proyecto de Supabase — no necesitas hacer nada aquí. Si algún día trabajas en otro proyecto de Supabase, solo edita `.env`:

```
VITE_SUPABASE_URL=https://irmdhvalhuqkvedimkhf.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_...
```

Esta llave es pública a propósito — quien realmente protege tus datos es Row Level Security en la base de datos, no el secreto de esta llave.

## 5. Corre el proyecto en tu máquina

```bash
npm run dev
```

Esto te va a dar una dirección como `http://localhost:5173`. Ábrela en tu navegador.

Deberías ver la pantalla de login real. Crea una cuenta desde ahí (botón "Crea tu cuenta") — en cuanto te registres, el trigger que ya configuramos en Supabase te crea automáticamente tu `profile` y tu `workspace`. Confirma tu correo (Supabase te manda un enlace), inicia sesión, y deberías llegar al Dashboard — que va a decir "Todavía no tienes cuentas registradas", confirmando que la conexión con la base de datos real está funcionando.

## 6. Súbelo a GitHub

Si nunca has hecho esto:

```bash
git init
git add .
git commit -m "Primer commit: scaffold inicial de Pato Sánchez Tracker"
```

Luego crea un repositorio vacío en [github.com/new](https://github.com/new) (sin README, sin .gitignore — ya los tienes) y sigue las instrucciones que te da GitHub para conectar tu carpeta local, algo como:

```bash
git remote add origin https://github.com/TU-USUARIO/pato-sanchez-tracker.git
git branch -M main
git push -u origin main
```

## 7. Despliega en Netlify (cuando estés listo)

1. Entra a [netlify.com](https://netlify.com) y conecta tu cuenta de GitHub.
2. "Add new site" → "Import an existing project" → elige tu repositorio.
3. Netlify va a detectar automáticamente la configuración de este proyecto (`netlify.toml` ya incluido).
4. En "Environment variables", agrega las mismas dos variables del `.env`:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy.

## 8. ¿Por dónde sigo construyendo?

Según el orden que ya definimos en la arquitectura v1.1:

1. **`financial-responsibility-centers` y `categories`** — son los módulos de soporte de los que dependen los demás.
2. **`financial-engine`**, en paralelo con **`transactions`**, **`accounts`** y **`cards`** — el núcleo del sistema.
3. El resto de los módulos (`budgets`, `installment-purchases`, `partial-payments`, `reports`, `settings`) según los vayas necesitando.

Cada módulo placeholder ya está en `src/modules/<nombre>/pages/` — cuando lo construyas, reemplaza el contenido de esa página y ya. La ruta en `src/app/router/index.tsx` no cambia.

## 9. La carpeta `supabase/migrations/`

Ahí está el historial completo, en SQL, de cómo se construyó tu base de datos — las 16 tablas, los permisos de seguridad, y dos correcciones que se hicieron sobre la marcha. No hace falta correr nada de ahí manualmente (ya está aplicado en tu proyecto real), pero es la documentación de tu esquema como código. Más detalles en `supabase/README.md`.

## Comandos disponibles

| Comando | Qué hace |
|---|---|
| `npm run dev` | Corre el proyecto en desarrollo, con recarga automática |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión ya compilada, para probarla antes de subirla |
| `npm run lint` | Revisa el código con el linter (oxlint) |

## Nota sobre el tamaño del paquete

Al compilar (`npm run build`) vas a ver un aviso de que el archivo JavaScript final pesa más de 500 KB. Es normal en esta etapa — ya instalamos todas las librerías que vamos a necesitar (gráficas, tablas, formularios), pero todavía no dividimos el código por ruta. Cuando construyamos más módulos, vale la pena revisar `React.lazy()` por ruta — está documentado como buena práctica en la arquitectura v1.1, sección 10, punto 11.
