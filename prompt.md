# PROMPTS - Desarrollo de la aplicación Pomodoro

## 1. Estructura HTML

### Prompt utilizado

> Crear la estructura HTML5 semántica de una aplicación web Pomodoro.
> 
> La aplicación debe incluir un temporizador de 25 minutos, indicador
> del estado actual, botones Iniciar, Pausar y Reiniciar, contador de
> Pomodoros completados y un área para mostrar notificaciones.
>
> Utilizar HTML5 semántico y elementos accesibles como aria-live.
> No utilizar frameworks ni librerías externas.

### Resultado

Se creó el archivo `index.html` con la estructura principal de la
aplicación.

---

## 2. Diseño CSS

### Prompt utilizado

> Crear los estilos CSS3 para la aplicación Pomodoro utilizando
> únicamente CSS3.
>
> El diseño debe ser limpio, responsive y funcionar correctamente
> en dispositivos móviles y escritorio.
>
> Incluir estilos para el temporizador, botones, estados hover,
> focus y disabled, buen contraste y adaptación responsive.

### Resultado

Se creó el archivo `styles.css` con el diseño visual y responsive
de la aplicación.

---

## 3. Temporizador

### Prompt utilizado

> Implementar el temporizador Pomodoro utilizando JavaScript Vanilla.
>
> El temporizador debe comenzar en 25 minutos y realizar una cuenta
> regresiva cada segundo.
>
> Implementar los botones Iniciar, Pausar y Reiniciar.
>
> No utilizar frameworks ni librerías externas.

### Resultado

Se implementó la lógica principal del temporizador en `app.js`.

---

## 4. Ciclo de descanso

### Prompt utilizado

> Ampliar el temporizador Pomodoro existente para implementar un ciclo
> de trabajo de 25 minutos y un descanso corto de 5 minutos.
>
> Al finalizar el período de trabajo debe comenzar el período de
> descanso y actualizar el estado visual de la aplicación.
>
> Utilizar únicamente JavaScript Vanilla.

### Resultado

Se incorporó la lógica de alternancia entre Trabajo y Descanso.

---

## 5. Contador de Pomodoros

### Prompt utilizado

> Incorporar un contador de Pomodoros completados.
>
> El contador debe aumentar únicamente cuando finalice un período
> completo de trabajo de 25 minutos.
>
> El contador debe mantenerse durante la sesión actual utilizando
> únicamente memoria JavaScript.

### Resultado

Se agregó el contador de Pomodoros completados a `app.js`.

---

## 6. Notificaciones

### Prompt utilizado

> Incorporar una notificación al finalizar cada ciclo del temporizador.
>
> Utilizar una notificación visual dentro de la interfaz y una señal
> sonora mediante Web Audio API.
>
> La notificación debe ser accesible y no utilizar librerías externas.

### Resultado

Se incorporaron las notificaciones visuales y sonoras al finalizar
los ciclos.

---

## 7. Pruebas y correcciones

### Prompt utilizado

> Revisar la aplicación Pomodoro completa y verificar que:
>
> - El temporizador comience en 25 minutos.
> - El botón Iniciar funcione correctamente.
> - El botón Pausar detenga la cuenta regresiva.
> - El botón Reiniciar devuelva el temporizador a su estado inicial.
> - El descanso sea de 5 minutos.
> - El contador de Pomodoros se actualice correctamente.
> - Las notificaciones funcionen.
> - La interfaz sea responsive.
> - No existan errores de JavaScript.
>
> Mantener HTML5, CSS3 y JavaScript Vanilla sin frameworks ni
> librerías externas.

### Resultado

Se realizaron pruebas funcionales y correcciones sobre la aplicación.

---

## Flujo utilizado

El desarrollo se realizó de forma incremental:

1. Planificación de la arquitectura.
2. Creación de la estructura HTML.
3. Creación del diseño CSS.
4. Implementación del temporizador.
5. Implementación del descanso.
6. Implementación del contador.
7. Implementación de notificaciones.
8. Pruebas y correcciones.

Cada funcionalidad fue implementada y comprobada antes de continuar
con la siguiente.
