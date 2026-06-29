// Datos no traducibles (compartidos ES/EN). El contenido de texto vive en ../i18n/content.ts

export const SITE = {
  nombre: 'Café del Jardín',
  tagline: 'Montevideo · 1923',
  ciudad: 'Pocitos, Montevideo',
  direccion: 'Alejandro Chucarro 1152',
  tel: '+598 91 476 004',
  tel2: '+598 99 232 710',
  whatsapp: '59891476004', // sin + ni espacios, para wa.me
  email: 'cafedeljardin.uy@gmail.com',
  instagram: 'cafedeljardin_',
  followers: '49.8K',
  horarios: 'Dom a Vie 16–22 hs · Sáb 9–22 hs',
  horariosEn: 'Sun–Fri 4–10pm · Sat 9am–10pm',
  geo: { lat: -34.9123, lng: -56.1568 }, // aprox Pocitos — ajustar con coords exactas
};

export const GALERIA = [
  { src: '/assets/img/fuego.webp', alt: 'La estufa a leña de la casona' },
  { src: '/assets/img/amasar.webp', alt: 'Manos amasando, cocina 100% casera' },
  { src: '/assets/img/Churros.webp', alt: 'Churros con chocolate caliente' },
  { src: '/assets/img/homebebidas.webp', alt: 'Variedad de cafés' },
  { src: '/assets/img/brunch.webp', alt: 'Brunch buffet del sábado' },
];

// Línea de tiempo real para la futura animación de la casona.
export const TIMELINE = [
  { anio: '1923', texto: 'Se levanta la casona, obra de los arquitectos Bello y Reborati.' },
  { anio: '2022', texto: 'Florencia deja la neumocardiología y vuelve al origen.' },
  { anio: '2024', texto: 'Luis, ingeniero, se suma. Juntos restauran la casona.' },
  { anio: 'hoy', texto: 'Café del Jardín: café cultural, atendido por sus dueños.' },
];
