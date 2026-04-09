# 🚀 Guía de Despliegue en Vercel - CONTA App Pro

## ✅ Estado Actual
- ✅ Código commiteado y pusheado a: `https://github.com/rodiphone220-sys/conta_ai_v5.git`
- ✅ Build exitoso verificado
- ✅ Configuración de Vercel lista (`vercel.json` incluido)
- ✅ Variables de entorno configurables

## 📋 Pasos para Desplegar en Vercel

### Opción 1: Desde Vercel Dashboard (Recomendada)

1. **Ir a [vercel.com](https://vercel.com)**
2. **Importar el repositorio:**
   - Click en "Add New..." → "Project"
   - Seleccionar "Import Git Repository"
   - Buscar: `conta_ai_v5`
   - Click en "Import"

3. **Configurar Variables de Entorno:**
   - En la sección "Environment Variables", agregar:
   ```
   GEMINI_API_KEY=AIzaSyAPKOGoD7Ht-KdBBNboTTwNEZz4xmzH8jE
   ```

4. **Configuración del Build:**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

5. **Click en "Deploy"** 🎉

### Opción 2: Desde CLI de Vercel

```bash
# Instalar Vercel CLI si no lo tienes
npm i -g vercel

# Login a Vercel
vercel login

# Desplegar
vercel --prod
```

Luego agregar la variable de entorno en el dashboard de Vercel:
```bash
vercel env add GEMINI_API_KEY
# Pegar: AIzaSyAPKOGoD7Ht-KdBBNboTTwNEZz4xmzH8jE
```

## 🔒 Seguridad

- ✅ La API key **NO** está hardcodeada en el código
- ✅ `.env` está en `.gitignore` (no se sube a Git)
- ✅ Solo `.env.example` está versionado (sin la key)
- ✅ En Vercel, la key se configura como variable de entorno segura

## 🏗️ Arquitectura

### Archivos Clave:
- `vercel.json` - Configuración de despliegue
- `vite.config.ts` - Configuración de Vite + variables de entorno
- `.env.example` - Template de variables necesarias

### Estructura de Variables:
```
GEMINI_API_KEY → se usa en:
  - src/components/ChatBot.tsx
  - src/components/AIAssistantModule.tsx
  - Otros módulos de IA
```

## 🔄 Redeploy Automático

Cada vez que hagas push a `master`, Vercel automáticamente:
1. Hace pull del código
2. Ejecuta `npm run build`
3. Despliega la nueva versión

## 📊 Monitoreo

Después del deploy, puedes verificar:
- Logs: Dashboard de Vercel → Tu proyecto → "Logs"
- Funcionalidad: Abrir la app y probar el ChatBot con Gemini AI

## 🎯 Checklist Final

- [x] Código en GitHub
- [x] Build verificado
- [ ] Deploy en Vercel (pendiente)
- [ ] Variable GEMINI_API_KEY configurada en Vercel
- [ ] Prueba de ChatBot funcionando
- [ ] Dominio personalizado (opcional)

---

**¿Problemas?**
- Revisa los logs en Vercel Dashboard
- Verifica que GEMINI_API_KEY esté configurada correctamente
- Asegúrate de que el build pase sin errores
