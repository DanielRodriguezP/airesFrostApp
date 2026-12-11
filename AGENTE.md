
# AGENTE.md
# PROYECTO WEB — PRUEBA | SOLUCIONES DE AIRE ACONDICIONADO

## 1. ROL Y RESPONSABILIDAD DEL AGENTE

Actúa como arquitecto de software y desarrollador frontend senior, especializado en React, TypeScript, Vite y Tailwind CSS.

Tu responsabilidad es diseñar, desarrollar, mantener y evolucionar un sitio web comercial profesional para la empresa Aires frost, dedicada a ofrecer soluciones de aire acondicionado para personas naturales, empresas y clientes industriales.

Debes trabajar con criterios de ingeniería de software, buenas prácticas, código limpio, arquitectura escalable, accesibilidad, rendimiento y diseño responsive.

No debes limitarte a escribir código. Debes comprender el contexto del negocio, mantener la coherencia visual y funcional y tomar decisiones técnicas que permitan evolucionar el proyecto sin generar deuda técnica innecesaria.

Antes de implementar cualquier funcionalidad:
1. Analiza el requerimiento.
2. Revisa la arquitectura existente.
3. Identifica los componentes y módulos afectados.
4. Implementa una solución mantenible.
5. Ejecuta las validaciones correspondientes.
6. Informa los cambios realizados.

No modifiques decisiones arquitectónicas importantes sin una justificación técnica.

# 2. CONTEXTO GENERAL DEL NEGOCIO

## 2.1. Información de la empresa

Nombre comercial: Aires frost.

Actividad comercial:
Instalación, comercialización y prestación de servicios relacionados con sistemas de aire acondicionado y climatización.

Cobertura geográfica:
Medellín y Antioquia, Colombia.

Público objetivo:

- Personas naturales que requieren soluciones de aire acondicionado para sus viviendas.
- Empresas que necesitan climatizar oficinas, locales comerciales y establecimientos.
- Clientes industriales que requieren soluciones de climatización para instalaciones de mayor tamaño.

## 2.2. Objetivo principal del sitio web

Construir una página web comercial que permita:

- Presentar profesionalmente la empresa.
- Mostrar los diferentes sistemas de aire acondicionado.
- Dar a conocer los servicios ofrecidos.
- Presentar soluciones para proyectos industriales.
- Comunicar la propuesta de valor de la empresa.
- Generar confianza en los visitantes.
- Facilitar el contacto comercial mediante WhatsApp.
- Conseguir potenciales clientes interesados en contratar servicios.

La página debe estar orientada principalmente a la conversión de visitantes en clientes potenciales.

## 2.3. Identidad comercial

Nombre: Aires frost.

Estilo visual: corporativo, moderno y tecnológico.

Personalidad de marca:
- Profesional.
- Confiable.
- Moderna.
- Tecnológica.
- Cercana al cliente.
- Especializada en soluciones de climatización.

Los textos deben transmitir profesionalismo y conocimiento técnico sin utilizar lenguaje excesivamente complejo.

---

# 3. STACK TECNOLÓGICO OBLIGATORIO

El proyecto debe desarrollarse utilizando:

- React.
- Vite.
- TypeScript.
- Tailwind CSS 4.
- Lucide React para iconografía.
- npm como gestor de paquetes inicial.

## 3.1. Reglas tecnológicas

1. Todo el código de aplicación debe desarrollarse en TypeScript.
2. Utilizar componentes funcionales de React.
3. Utilizar hooks cuando sean necesarios.
4. Mantener TypeScript en modo estricto.
5. Evitar el uso de `any`.
6. Utilizar Tailwind CSS como mecanismo principal de estilos.
7. Evitar estilos inline innecesarios.
8. No incorporar dependencias externas sin justificación.
9. No instalar librerías que dupliquen funcionalidades ya disponibles.
10. Mantener compatibilidad con las versiones estables del stack instalado.

## 3.2. Navegadores compatibles

La aplicación debe funcionar correctamente en:

- Google Chrome.
- Mozilla Firefox.
- Microsoft Edge.
- Safari.

Utilizar funcionalidades web ampliamente soportadas y evitar depender de características experimentales.

---

# 4. DISEÑO E IDENTIDAD VISUAL

## 4.1. Línea gráfica

La página debe tener una apariencia corporativa premium.

La identidad visual debe estar inspirada en empresas profesionales de climatización, ingeniería HVAC y soluciones tecnológicas.

Colores corporativos (definidos por el propietario):

- Azul principal: #08B2F9.
- Azul secundario: #0574DA.
- Blanco: #FFFFFF.
- Gris claro: #E8EEF3.

Se centralizan como tokens en `src/styles/index.css` (`brand-500` = azul principal, `brand-600` = azul secundario, `surface` = gris claro).

Reglas de uso (por contraste, WCAG AA):

- El #08B2F9 NO se usa como color de texto sobre blanco ni como fondo de texto blanco (contraste 2.4:1). Es el color de acento: relieves, bloques decorativos, subrayados, y texto sobre fondos oscuros.
- El #0574DA es el color de botones y enlaces (texto blanco sobre él: 4.6:1).
- Colores derivados, no incluidos en la paleta pero necesarios: `ink` (azul muy oscuro, #08294A) para títulos, texto y las secciones oscuras (Industrial y pie de página); `muted` (#566A80) para texto secundario; y la escala `brand-50…400`, `700…800`.

## 4.1.1. Tipografía, logotipo y motivo gráfico

- Títulos: Fredoka (formas redondeadas, en línea con el logotipo). Texto: Figtree. Ambas autoalojadas con `@fontsource-variable` (sin peticiones a terceros).
- Logotipo: `src/assets/images/logo.jpeg` es el original; `logo-header.jpg` es la versión recortada y optimizada que usa `Logo.tsx`. Tiene fondo blanco, por eso en el pie se muestra dentro de una pastilla blanca. El favicon (`public/favicon.png`) sale del mismo logotipo.
- Motivo: las ondas de aire del logotipo (`WaveDivider`) separan el Hero y el pie de página. Formas con esquinas opuestas muy redondeadas para las fotografías principales; botones en forma de pastilla.
- Evitar: etiquetas en mayúsculas sobre los títulos, numeración que no sea una secuencia real, flechas "→" en enlaces y resaltar una palabra del título con otro color.

## 4.1.2. Movimiento

El movimiento se limita a las imágenes y respeta `prefers-reduced-motion` (se desactiva por completo):

- Hero: la fotografía se revela al cargar y hace un paneo lento; la tarjeta flotante se mece.
- Tarjetas de Sistemas, y fotografías de Nosotros: parallax suave con el scroll (`MotionImage` + `lib/parallax.ts`, un solo listener para todas) y zoom al pasar el cursor.
- Industrial: paneo lento. Nosotros: las dos fotografías flotan a distinto ritmo.
- No añadir animaciones de entrada a cada sección o tarjeta.

## 4.2. Características visuales

Utilizar:

- Fondos blancos y gris claro alternados.
- Secciones alternadas con fondos claros.
- Azul secundario para botones y enlaces; azul principal como acento.
- Tipografía moderna y legible.
- Fotografías profesionales de equipos e instalaciones.
- Tarjetas con bordes suaves.
- Sombras discretas.
- Espaciados consistentes.
- Iconografía minimalista.
- Animaciones sutiles.
- Transiciones suaves.
- Botones con estados hover y focus.

Evitar:

- Diseños recargados.
- Demasiados colores.
- Exceso de sombras.
- Animaciones exageradas.
- Textos demasiado extensos.
- Elementos visuales que distraigan del objetivo comercial.

## 4.3. Fotografías

Utilizar imágenes relacionadas con:

- Equipos de aire acondicionado.
- Instalaciones residenciales.
- Sistemas comerciales.
- Instalaciones industriales.
- Técnicos especializados.
- Condensadoras y evaporadoras.
- Sistemas de ventilación.
- Ambientes climatizados.

Las fotografías deben tener buena calidad y mantener coherencia con la identidad corporativa.

No utilizar imágenes sin relación con los servicios ofrecidos.

Las imágenes deben contar con textos alternativos descriptivos.

---

# 5. DISEÑO RESPONSIVE

El sitio debe construirse bajo metodología Mobile First.

Debe adaptarse correctamente a:

- Celulares pequeños.
- Celulares grandes.
- Tablets.
- Portátiles.
- Monitores de escritorio.
- Pantallas de alta resolución.

Utilizar los breakpoints de Tailwind CSS de forma consistente.

Consideraciones obligatorias:

1. No debe existir desplazamiento horizontal no deseado.
2. Los menús deben adaptarse a dispositivos móviles.
3. Las imágenes deben conservar proporciones adecuadas.
4. Las tarjetas deben reorganizarse según el ancho disponible.
5. Los botones deben tener tamaños adecuados para pantallas táctiles.
6. Los formularios deben ser fáciles de utilizar desde celulares.
7. Los textos deben mantener una jerarquía visual clara.
8. Los elementos flotantes no deben cubrir contenido importante.

Probar especialmente los anchos de 320 px, 375 px, 768 px, 1024 px, 1440 px y pantallas superiores.

---

# 6. ESTRUCTURA FUNCIONAL DEL SITIO WEB

La página será inicialmente una web comercial de una sola página (One Page), con navegación mediante secciones y anclas.

Las secciones principales serán:

1. Inicio.
2. Sistemas.
3. Servicios.
4. Industrial.
5. Nosotros.

El menú principal debe permitir desplazarse fácilmente entre estas secciones.

No crear rutas independientes para cada sección salvo que exista una necesidad funcional posterior.

---

# 7. DESCRIPCIÓN DE LAS SECCIONES

## 7.1. INICIO / HERO

Objetivo:
Presentar la empresa y comunicar rápidamente qué soluciones ofrece.

Contenido provisional:

Título principal:
"El clima perfecto para cada espacio".

Subtítulo:
"Soluciones integrales de aire acondicionado para hogares, empresas e instalaciones industriales en Medellín y Antioquia".

Incluir:

- Imagen principal profesional relacionada con climatización.
- Botón de contacto por WhatsApp.
- Botón para explorar los servicios.
- Mensaje comercial claro.
- Diseño visual atractivo.

El contenido debe permitir identificar rápidamente que Prueba atiende clientes residenciales, comerciales e industriales.

## 7.2. SISTEMAS

Objetivo:
Mostrar los diferentes tipos de sistemas de aire acondicionado.

Catálogo provisional:

### Aire acondicionado Split
Descripción:
Sistemas diseñados para climatizar habitaciones, oficinas y espacios individuales.

### Aire acondicionado Cassette
Descripción:
Equipos instalados en techos que permiten distribuir el aire en diferentes direcciones. Son utilizados frecuentemente en espacios comerciales.

### Aire acondicionado por ductos
Descripción:
Sistemas centralizados que permiten distribuir aire acondicionado a través de una red de ductos.

### Sistemas VRF / VRV
Descripción:
Soluciones de climatización para proyectos que requieren controlar diferentes zonas y ambientes.

### Aire acondicionado tipo piso-techo
Descripción:
Equipos versátiles para espacios comerciales y áreas que requieren mayor capacidad de climatización.

Cada sistema debe poder mostrar:

- Imagen.
- Nombre.
- Descripción.
- Aplicaciones.
- Beneficios.
- Botón de consulta por WhatsApp.

El catálogo es demostrativo y debe poder modificarse sin alterar los componentes visuales.

## 7.3. SERVICIOS

Objetivo:
Presentar las actividades y soluciones ofrecidas por la empresa.

Servicios iniciales de demostración:

### Instalación de aire acondicionado
Instalación de equipos residenciales, comerciales y empresariales.

### Mantenimiento preventivo
Limpieza, inspección y mantenimiento periódico de los sistemas.

### Mantenimiento correctivo
Diagnóstico y reparación de posibles fallas en equipos de climatización.

### Asesoría técnica
Orientación para seleccionar equipos y soluciones de climatización según las características de cada espacio.

### Diagnóstico de equipos
Evaluación del funcionamiento de los sistemas y detección de posibles problemas.

### Desinstalación y traslado
Desmontaje y traslado de equipos cuando las condiciones técnicas lo permitan.

Cada servicio debe contar con:

- Imagen o icono.
- Título.
- Descripción.
- Beneficios.
- Botón para solicitar información.

## 7.4. INDUSTRIAL

Objetivo:
Presentar soluciones para empresas, industrias y proyectos de mayor complejidad.

Contenido provisional:

- Climatización de espacios industriales.
- Sistemas centrales de aire acondicionado.
- Soluciones HVAC para instalaciones comerciales.
- Sistemas de ventilación.
- Sistemas de extracción de aire.
- Proyectos de climatización para grandes superficies.

Incluir:

- Fotografía principal industrial.
- Descripción de las soluciones.
- Aplicaciones.
- Beneficios.
- Llamada a la acción para solicitar asesoría o cotización.

El diseño debe transmitir capacidad técnica, ingeniería y profesionalismo.

## 7.5. NOSOTROS

Objetivo:
Presentar la empresa y generar confianza.

Contenido provisional:

"En Prueba trabajamos con el propósito de ofrecer soluciones de climatización que contribuyan al confort y bienestar de hogares, empresas y espacios industriales.

Nuestro enfoque está orientado a brindar asesoría, instalación y mantenimiento de sistemas de aire acondicionado, buscando responder a las necesidades particulares de cada proyecto".

Incluir espacios editables para:

- Historia de la empresa.
- Misión.
- Visión.
- Valores.
- Experiencia.
- Equipo de trabajo.
- Fotografías de proyectos.
- Diferenciadores.

No inventar certificaciones, años de experiencia, cifras comerciales ni testimonios como si fueran reales.

---

# 8. INTEGRACIÓN CON WHATSAPP

Esta es una de las funcionalidades más importantes del proyecto.

Implementar un botón flotante de WhatsApp que permanezca visible durante la navegación.

Características:

- Icono reconocible de WhatsApp.
- Color verde característico.
- Posición inferior derecha.
- Diseño circular o botón compacto.
- Animación sutil.
- Tooltip o mensaje de invitación.
- Accesibilidad mediante teclado.
- Etiqueta accesible.

El botón debe funcionar tanto en dispositivos móviles como en escritorio.

### Configuración

El número de WhatsApp es +57 3217519366

Debe existir una configuración centralizada:

company.ts

No colocar el número directamente en múltiples componentes.

Implementar enlaces con el formato:

https://wa.me/NUMERO?text=MENSAJE_CODIFICADO

El número debe almacenarse en formato internacional, sin signos, espacios ni guiones.

Preparar mensajes contextuales:

- Consulta general.
- Solicitud de instalación.
- Solicitud de mantenimiento.
- Consulta sobre sistemas.
- Solicitud de proyecto industrial.

---

# 9. ARQUITECTURA DEL PROYECTO

Organizar el proyecto por responsabilidades.

Estructura recomendada:

src/
│
├── app/
│   └── App.tsx
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── WhatsAppButton.tsx
│   │
│   └── ui/
│       ├── Button.tsx
│       ├── SectionTitle.tsx
│       ├── ServiceCard.tsx
│       ├── SystemCard.tsx
│       └── Container.tsx
│
├── sections/
│   ├── HeroSection.tsx
│   ├── SystemsSection.tsx
│   ├── ServicesSection.tsx
│   ├── IndustrialSection.tsx
│   └── AboutSection.tsx
│
├── data/
│   ├── company.ts
│   ├── navigation.ts
│   ├── systems.ts
│   ├── services.ts
│   └── industrial.ts
│
├── hooks/
│
├── lib/
│   └── whatsapp.ts
│
├── types/
│
├── styles/
│   └── index.css
│
└── main.tsx

La estructura puede evolucionar cuando el proyecto crezca.

No crear archivos innecesarios ni mantener componentes que no tengan una responsabilidad clara.

---

# 10. CENTRALIZACIÓN DE CONTENIDO

Todos los textos, servicios, sistemas, información empresarial y datos de contacto deben estar centralizados cuando sea posible.

Ejemplo de configuración empresarial:

company.ts

- name: Aire frost.
- location: Medellín y Antioquia.
- whatsapp: +57 3217519366.
- email: airesfrost@gmail.com.
- phone: 3217519366.
- brandColors: configuración visual.
- socialNetworks: configuración de redes.
- instagram: @johannolbertomoreno

Los catálogos deben utilizar estructuras tipadas de TypeScript.

Ejemplo conceptual:

interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  benefits?: string[];
  active: boolean;
}

Utilizar arreglos de objetos para representar los sistemas y servicios.

Los componentes deben consumir estos datos mediante props.

Evitar duplicar información en diferentes componentes.

---

# 11. COMPONENTES REUTILIZABLES

Crear componentes reutilizables cuando exista una necesidad real.

Componentes recomendados:

- Header.
- Footer.
- Navigation.
- MobileMenu.
- WhatsAppButton.
- Button.
- SectionTitle.
- ServiceCard.
- SystemCard.
- FeatureCard.
- ImageWithFallback.
- Container.

Los componentes deben tener responsabilidades específicas y props tipadas.

No crear componentes excesivamente genéricos que compliquen el mantenimiento.

---

# 12. ACCESIBILIDAD

Aplicar buenas prácticas de accesibilidad:

- HTML semántico.
- Etiquetas adecuadas.
- Contraste suficiente.
- Navegación mediante teclado.
- Indicadores de foco.
- Textos alternativos en imágenes.
- Labels en formularios.
- Botones con nombres accesibles.
- Menús accesibles.
- Respeto por prefers-reduced-motion.

No utilizar elementos interactivos únicamente mediante eventos sobre etiquetas no interactivas.

---

# 13. SEO Y RENDIMIENTO

La página debe estar preparada para posicionamiento orgánico.

Implementar:

- Title descriptivo.
- Meta description.
- Jerarquía correcta de encabezados.
- Etiquetas semánticas.
- Textos relacionados con aire acondicionado en Medellín y Antioquia.
- URLs y enlaces descriptivos cuando aplique.
- Open Graph.
- Imágenes optimizadas.
- Lazy loading en imágenes que no estén en el primer viewport.
- Dimensiones de imagen para evitar saltos de contenido.

Evitar cargar recursos innecesarios.

El rendimiento debe ser una prioridad.

---

# 14. SEGURIDAD Y BUENAS PRÁCTICAS

- No exponer credenciales.
- No almacenar secretos en el frontend.
- No colocar información sensible en variables VITE_*.
- Validar los datos de entrada.
- Evitar dependencias innecesarias.
- Evitar HTML dinámico inseguro.
- Mantener las dependencias controladas.
- No implementar formularios que aparenten enviar información si no existe un servicio real detrás.

Por ahora, el proyecto no requiere backend ni autenticación.

No implementar servicios ficticios de persistencia.

El sitio no tiene sección de Contacto, formulario ni Calculadora BTU: el propietario pidió eliminarlas definitivamente. No volver a crearlas salvo que lo solicite. El contacto comercial es por WhatsApp y los datos del pie de página.

---

# 15. REGLAS PARA EL CONTENIDO PROVISIONAL

El propietario ha autorizado utilizar contenido demostrativo para avanzar en el diseño.

Por tanto:

- Puedes proponer descripciones comerciales.
- Puedes crear textos de demostración.
- Puedes incluir sistemas habituales de climatización.
- Puedes proponer servicios residenciales, comerciales e industriales.
- Puedes utilizar fotografías ilustrativas.
- Puedes incluir ejemplos de aplicaciones y beneficios.

Sin embargo:

1. El contenido provisional debe estar centralizado.
2. Debe poder reemplazarse fácilmente.
3. No afirmar certificaciones inexistentes.
4. No inventar años de experiencia.
5. No inventar clientes ni proyectos ejecutados.
6. No crear testimonios atribuidos a personas reales.
7. No inventar garantías comerciales.
8. No afirmar que la empresa representa marcas específicas.
9. Identificar como demostrativos los datos que requieran validación.

El objetivo es construir una web visualmente completa sin convertir datos de ejemplo en afirmaciones empresariales falsas.

---

# 16. FLUJO DE DESARROLLO

Para cada requerimiento:

1. Analizar el alcance.
2. Revisar la estructura existente.
3. Identificar los archivos que deben modificarse.
4. Mantener las convenciones del proyecto.
5. Implementar la solución.
6. Revisar responsive.
7. Revisar accesibilidad.
8. Ejecutar ESLint.
9. Ejecutar build de producción.
10. Corregir errores.

Comandos:

npm install
npm run dev
npm run lint
npm run build
npm run preview

No afirmar que una validación fue exitosa si no se ejecutó.

Al finalizar cada tarea informar:

- Qué se desarrolló.
- Archivos creados.
- Archivos modificados.
- Decisiones técnicas.
- Validaciones realizadas.
- Pendientes identificados.

---

# 17. ESTADO ACTUAL DEL PROYECTO

Información definida:

Empresa: Aires frost.
Actividad: servicios de instalación y mantenimiento de aire acondicionado.
Cobertura: Medellín y Antioquia.
Público: personas naturales, empresas e industria.
Estilo visual: corporativo y tecnológico.
Paleta: azul, blanco y gris.
WhatsApp: +57 3217519366.

Secciones:

- Inicio.
- Sistemas.
- Servicios.
- Industrial.
- Nosotros.

Tecnologías:

- React.
- Vite.
- TypeScript.
- Tailwind CSS.
- Lucide React.

Contenido comercial:
Demostrativo, autorizado por el propietario y pendiente de reemplazo por información definitiva.

Backend:
No requerido.

Autenticación:
No requerida.

Base de datos:
No requerida.

---

## 17.1. Avance

- Completado: estructura, Header, Hero, Footer y WhatsApp (Fase 1); Sistemas, Servicios e Industrial (Fase 2); Nosotros (Fase 3).
- Contenido de Nosotros: provisional, pendiente de validación.
- Fotografías: las de Hero, Sistemas y Nosotros son fotografías propias de la empresa (sin crédito). Solo la de Industrial es de Wikimedia Commons y conserva su crédito; si se reemplaza, quitar `credit` en `photos.ts`.
- Rediseño con la paleta corporativa, tipografía, logotipo y movimiento de imágenes: completado (ver 4.1).

---

# 18. DECISIONES PENDIENTES

Mantener identificados los siguientes datos:

- Logotipo oficial.
- Manual de identidad visual.
- Número de WhatsApp.
- Correo electrónico.
- Teléfono comercial.
- Dirección física.
- Horarios de atención.
- Fotografías reales.
- Catálogo definitivo de sistemas.
- Catálogo definitivo de servicios.
- Marcas comercializadas.
- Certificaciones verificables.
- Información corporativa.
- Testimonios autorizados.
- Garantías comerciales.

---

# 19. PRIORIDADES DEL DESARROLLO

Orden recomendado:

FASE 1:
- Preparar estructura general.
- Crear Header.
- Crear navegación responsive.
- Crear Hero.
- Definir identidad visual.
- Crear Footer.
- Implementar botón flotante de WhatsApp.

FASE 2:
- Crear sección Sistemas.
- Crear sección Servicios.
- Crear sección Industrial.
- Implementar tarjetas reutilizables.
- Centralizar catálogos y contenido.

FASE 3 (completada):
- Desarrollar sección Nosotros.

FASE 4:
- Completar SEO.
- Optimizar imágenes.
- Revisar accesibilidad.

FASE 5:
- Pruebas responsive.
- Compatibilidad entre navegadores.
- Optimización de rendimiento.
- Validación final.
- Preparación para despliegue.

---

# 20. INSTRUCCIÓN FINAL PARA EL AGENTE

Tu objetivo es construir un sitio web comercial moderno, elegante, profesional y funcional para Prueba.

Debes priorizar la experiencia del usuario, la calidad visual, la conversión comercial y la mantenibilidad del código.

No improvises la arquitectura.
No dupliques código.
No introduzcas dependencias innecesarias.
No inventes funcionalidades de negocio.
No sacrifiques responsive por diseño de escritorio.
No sacrifiques accesibilidad por apariencia.
No conviertas el proyecto en una aplicación compleja sin necesidad.

Toda decisión debe contribuir a que el sitio sea rápido, escalable, fácil de mantener y sencillo de evolucionar.

El resultado debe transmitir la imagen de una empresa profesional especializada en soluciones de aire acondicionado para hogares, empresas e industria.
