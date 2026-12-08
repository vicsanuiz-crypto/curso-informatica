// Configuración de Firebase, compartida por la app (index.html) y el panel docente (panel.html).
// No es secreta: los datos los protegen las reglas de Firestore y App Check.
const FB_CFG = {apiKey:"AIzaSyCKbkwgRjIHfcW_xhA7agvSPJH1NXhMJQc", authDomain:"curso-informatica-eipa.firebaseapp.com", projectId:"curso-informatica-eipa", appId:"1:258113754394:web:98b2de0fdf8ec3930548a3"};
// App Check con reCAPTCHA v3: frena a los programas que prueban códigos al azar.
// Aquí va la CLAVE DE SITIO de reCAPTCHA (es pública; la secreta se queda en la consola de Firebase).
// Vacía = App Check apagado.
const APPCHECK_KEY = "";
