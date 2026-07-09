# Migraciones de base de datos

Este historial refleja exactamente lo que ya está aplicado en el proyecto de Supabase
**PATO SANCHEZ - TRACKER** (`irmdhvalhuqkvedimkhf`) — incluyendo dos correcciones de
seguridad que se hicieron después de la primera versión (recursión infinita en RLS,
y vistas que no respetaban permisos por workspace).

Estos archivos son la fuente de verdad documentada del esquema. No hace falta
volver a correrlos — ya están aplicados. Sirven para:

- Que cualquiera (tú en 6 meses, o alguien más) entienda cómo se construyó la base de datos sin tener que entrar a Supabase.
- Si algún día necesitas recrear este proyecto desde cero en otra cuenta de Supabase, este historial completo lo reproduce.

## Si más adelante quieres seguir migrando desde tu máquina

Instala el CLI de Supabase y conecta este proyecto:

```bash
npm install -g supabase
supabase login
supabase link --project-ref irmdhvalhuqkvedimkhf
```

A partir de ahí, cualquier cambio nuevo al esquema se hace como un archivo más en
esta carpeta (`supabase migration new nombre_del_cambio`) y se aplica con:

```bash
supabase db push
```
