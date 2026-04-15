# Historial de Prompts — Proyecto Reverse String

---

## Sesión de trabajo con Gemini

---

**Chatbot Gemini:**
> Adjuntado github de fork en mi repositorio.

---

**Yo:**

Actúa como senior agentic y prompt engineer. El objetivo es generar una página que invierta el orden de las palabras.

Los requerimientos se encuentran en el readme del proyecto adjunto. Un ejemplo de la salida solicitada se encuentra en la carpeta `res` (con formato `.png`).

Antes de comenzar necesito que me realices las consultas necesarias para clarificar tus dudas.

Tu misión es extraer la información necesaria para generar un prompt el cual se ejecutará en una LLM local y genere el código correspondiente. Necesito que utilices técnica de **meta-prompt** para mejorar la calidad de este.

---

**Gemini:**

Entendido. Como Senior Agentic y Prompt Engineer, mi enfoque será diseñar un meta-prompt estructurado que guíe a tu LLM local a razonar, planificar y luego ejecutar el código de manera precisa, evitando que simplemente "escupa" código sin contexto.

Analizando el `README.md`, el archivo base `index.html` y la captura de pantalla `reversestring-example.png`, observo que el entregable requiere una interfaz limpia que incluye: un campo de texto, un botón de acción principal ("Reverse"), un área de visualización del resultado y un botón secundario para copiar al portapapeles ("Copy").

Antes de redactar el meta-prompt final, necesito que me clarifiques los siguientes puntos:

1. **Gestión de Estilos:** ¿Prefieres CSS puro (Vanilla CSS) o es aceptable inyectar un framework vía CDN (como Tailwind CSS) en el `<head>` del HTML?
2. **Estructura de Archivos:** ¿El CSS debe ir incrustado en una etiqueta `<style>` en el `index.html`, o prefieres un archivo `style.css` separado?
3. **Flujo de Planificación (SDD):** ¿Te resulta útil que el prompt exija una especificación técnica formal de los selectores del DOM y los manejadores de eventos antes de escribir el código?
4. **Casos Extremos y UX:** ¿Deseas que el LLM incluya lógica para manejar estados vacíos (ej. deshabilitar el botón "Copy" si aún no hay texto invertido)?

En cuanto confirmes estos detalles, procederé a ensamblar el meta-prompt optimizado.

---

**Yo:**

Antes de responder, te comento que es un ejercicio para un curso que estoy realizando. No es relevante profundizar en CSS.

1. Puedes insertar Tailwind.
2. Insértalo en el `index.html`.
3. No es necesario SDD en este proyecto.
4. Existen características adicionales que se deben integrar:
   - a. El botón debe aparecer solo cuando haya texto suficiente, es decir, más de 3 letras.
   - b. La cadena invertida debe actualizarse en tiempo real, de forma que no dependa del botón.

Los estados vacíos que encuentres, luego de todos los requerimientos del proyecto, incluye la lógica para manejarlos.

---

**Gemini:**

Aquí tienes el meta-prompt estructurado y optimizado para que lo ejecutes en tu LLM local.

### Prompt v1 — Para LLM local (salida en bloques de código)

```
# ROL Y OBJETIVO
Actúa como un Desarrollador Frontend Senior y experto en UX. Tu misión es completar
un proyecto web que invierte una cadena de texto (Reverse String) para una entrega
del programa AI4Devs.

Debes generar el código final y funcional utilizando los archivos semilla index.html
y script.js.

# REQUERIMIENTOS TÉCNICOS Y DE DISEÑO (UI)
1. Estilos: Utiliza Tailwind CSS. Inyéctalo exclusivamente vía CDN dentro de la
   etiqueta <head> del archivo index.html. No crees archivos .css separados.
2. Interfaz: Diseña una vista limpia, minimalista y accesible. La página debe incluir:
   - Un título principal (ej. "Reverse String").
   - Un campo de entrada de texto (<input>).
   - Un contenedor de texto para mostrar el resultado de la cadena invertida.
   - Un botón para copiar el resultado al portapapeles ("Copy 📋").

# REQUERIMIENTOS DE NEGOCIO Y LÓGICA (UX)
1. Reactividad en Tiempo Real: La inversión del texto debe ejecutarse automáticamente
   mediante eventos de escucha (ej. input) a medida que el usuario escribe. La
   actualización no debe depender de que el usuario presione un botón o la tecla Enter.
2. Umbral de Ejecución: La lógica de inversión solo debe activarse si el input contiene
   estrictamente más de 3 caracteres.
3. Manejo de Estados Vacíos (Empty States):
   - Si el input está vacío o contiene 3 caracteres o menos, el contenedor del
     resultado debe permanecer oculto o vacío.
   - El botón "Copy" debe permanecer oculto hasta que haya un resultado válido generado.
   - Si el usuario borra el texto y vuelve a tener 3 caracteres o menos, la interfaz
     debe regresar automáticamente a su estado inicial.
4. Portapapeles: Al hacer clic en "Copy", el texto invertido debe guardarse en el
   portapapeles del navegador (usando la API del Clipboard) y proporcionar un feedback
   visual temporal (ej. cambiar el texto del botón a "¡Copiado!" durante 2 segundos).

# FORMATO DE ENTREGA
Tu respuesta debe contener únicamente dos bloques de código Markdown listos para copiar:
1. Un bloque con el código completo para index.html.
2. Un bloque con el código completo para script.js.

No incluyas explicaciones adicionales, introducciones ni conclusiones.
```

---

**Yo:**

Genérame un nuevo prompt que cumpla las siguientes observaciones:

- a. Revisa que, según el contexto dado, el prompt entregado cumpla con lo requerido. Por ejemplo, ya se estableció que es necesario un botón de acción principal ("Reverse"), el cual no se encuentra en el prompt de salida.
- b. Este prompt lo ejecutará un agente de Claude, así que no espero una salida. Solo necesito que se sobreescriban los archivos actuales (`index.html` y `script.js`). No es necesario que me muestres el código.

---

**Gemini:**

Tienes toda la razón. Si el agente de Claude va a ejecutar esto en un entorno local y autónomo, debemos ajustar el formato de salida para que no "hable", sino que actúe sobre los archivos, e integrar correctamente el botón "Reverse" junto con la lógica reactiva y los estados de visibilidad.

Aquí tienes el meta-prompt corregido y optimizado para el agente: `[generacion de meta-prompt v2]`

---

## Ejecución con Claude CLI en local

**Yo:** `[meta-prompt v2]`

**Claude CLI:**

```
Archivos sobreescritos:

  - reversestring-LSG/index.html — estructura con Tailwind CDN, input, botón Reverse,
    contenedor de resultado y botón Copy.
  - reversestring-LSG/script.js — lógica de inversión en tiempo real (evento input),
    umbral de visibilidad (>3 caracteres) y feedback visual del portapapeles
    ("¡Copiado!" por 2 segundos).

※ recap: Built a Reverse String web app for AI4Devs, writing index.html with Tailwind
  CDN and script.js with real-time inversion logic, visibility threshold, and clipboard
  copy. No next action pending. (disable recaps in /config)
```

---

## Meta-Prompt Final (v2) — Para agente Claude

```
# ROL Y OBJETIVO
Actúa como un Desarrollador Frontend Senior y experto en UX. Tu misión es completar
un proyecto web que invierte una cadena de texto (Reverse String) para una entrega
del programa AI4Devs.

Tu tarea es escribir y guardar el código final y funcional sobreescribiendo
directamente los archivos semilla index.html y script.js de tu entorno.

# REQUERIMIENTOS TÉCNICOS Y DE DISEÑO (UI)
1. Estilos: Utiliza Tailwind CSS inyectándolo exclusivamente vía CDN dentro de la
   etiqueta <head> del archivo index.html.
2. Interfaz: Diseña una vista limpia y accesible. La página debe estructurarse con:
   - Un título principal ("Reverse String").
   - Un campo de entrada de texto (<input>).
   - Un botón de acción principal ("Reverse 🔄").
   - Un contenedor para mostrar el texto resultante invertido.
   - Un botón secundario para copiar el resultado al portapapeles ("Copy 📋").

# REQUERIMIENTOS DE NEGOCIO Y LÓGICA (UX)
1. Lógica de Inversión: El algoritmo debe tomar el valor del input y devolverlo al
   revés (ej: si se introduce AI4Devs devuelve sveD4IA).
2. Reactividad en Tiempo Real: La cadena invertida debe actualizarse instantáneamente
   a medida que el usuario escribe (evento input), sin necesidad de depender del botón
   "Reverse". Sin embargo, el botón "Reverse" debe estar presente, ser funcional y
   ejecutar la misma lógica si el usuario decide hacer clic en él.
3. Umbral de Visibilidad (Empty States):
   - El botón "Reverse", el texto resultante y el botón "Copy" deben permanecer
     ocultos hasta que el input contenga estrictamente más de 3 letras.
   - Si el usuario borra el texto y el input vuelve a tener 3 caracteres o menos,
     todos estos elementos deben volver a ocultarse, dejando la interfaz en su estado
     inicial (solo título e input visibles).
4. Interacción del Portapapeles: Al hacer clic en el botón "Copy", el texto invertido
   debe guardarse en el portapapeles utilizando la API del Clipboard. Debe proporcionar
   un feedback visual temporal (ej. cambiar el texto del botón a "¡Copiado!" durante
   2 segundos antes de volver a la normalidad).

# INSTRUCCIONES DE EJECUCIÓN (CRÍTICO)
Eres un agente con capacidad de manipular el sistema de archivos. NO generes bloques
de código en la respuesta del chat. NO incluyas saludos, explicaciones, razonamientos
ni pasos a seguir.
Tu única acción y respuesta esperada es utilizar tus herramientas para sobreescribir
directamente los archivos index.html y script.js con la solución final y completa.
```
