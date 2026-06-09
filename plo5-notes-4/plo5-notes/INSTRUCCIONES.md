# PLO5 Notes — Guía de instalación
## Qué necesitas: solo un navegador. Sin terminal, sin código.

---

## PASO 1 — Crea cuenta en GitHub (2 min)
1. Ve a https://github.com
2. Click **Sign up**
3. Pon tu email, crea contraseña, elige username
4. Verifica el email

---

## PASO 2 — Sube los archivos (5 min)

1. En GitHub, click el botón verde **New** (arriba a la izquierda)
2. Repository name: `plo5-notes`
3. Selecciona **Public**
4. Marca ✅ **Add a README file**
5. Click **Create repository**

Ahora sube los archivos:
6. Click **Add file → Upload files**
7. Arrastra TODA la carpeta `plo5-notes` que te entregué
   - Debe quedar así la estructura:
     ```
     index.html
     package.json
     vite.config.js
     public/
       manifest.json
     src/
       main.jsx
       App.jsx
       errors.js
     ```
8. Click **Commit changes**

---

## PASO 3 — Crea cuenta en Vercel (2 min)
1. Ve a https://vercel.com
2. Click **Sign Up**
3. Elige **Continue with GitHub** — se conectan automáticamente

---

## PASO 4 — Publica la app (2 min)
1. En Vercel, click **Add New → Project**
2. Busca `plo5-notes` en la lista → click **Import**
3. Vercel detecta que es Vite automáticamente
4. Click **Deploy** — espera ~1 minuto
5. Vercel te da una URL tipo: `plo5-notes.vercel.app`

¡Listo! Abre esa URL en tu teléfono.

---

## PASO 5 — Instalar en tu teléfono como app (offline)

**iPhone (Safari):**
1. Abre la URL en Safari
2. Toca el botón compartir (cuadrado con flecha ↑)
3. Toca **"Añadir a pantalla de inicio"**
4. Ya aparece como app con ícono

**Android (Chrome):**
1. Abre la URL en Chrome
2. Toca los tres puntos ⋮ (arriba a la derecha)
3. Toca **"Añadir a pantalla de inicio"**
4. Ya aparece como app con ícono

Una vez instalada, funciona **completamente sin internet**.
Los datos de jugadores se guardan en el teléfono y nunca se borran.

---

## Si algo falla
Escríbele a Claude el error exacto que aparece y lo resuelve.
