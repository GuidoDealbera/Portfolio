import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Corre antes que el proxy: sin esto, el proxy vería un slug que no existe y respondería 404.
  // Los slugs viejos sólo se publicaron en es y en en. Son dos reglas por slug porque, en Vercel, un `:path*`
  // vacío deja una barra final en el destino y suma un segundo salto; `:path+` cubre la imagen para compartir.
  async redirects() {
    return [
      // Mecánica Dealbera pasó a llamarse TallerPro (2026-12-02).
      {
        source: "/:lang(es|en)/projects/mecanica-dealbera",
        destination: "/:lang/projects/tallerpro",
        permanent: true,
      },
      {
        source: "/:lang(es|en)/projects/mecanica-dealbera/:path+",
        destination: "/:lang/projects/tallerpro/:path+",
        permanent: true,
      },
      {
        source: "/:lang(es|en)/projects/plantuvieji",
        destination: "/:lang/projects/licitaciones-de-compras",
        permanent: true,
      },
      {
        source: "/:lang(es|en)/projects/plantuvieji/:path+",
        destination: "/:lang/projects/licitaciones-de-compras/:path+",
        permanent: true,
      },
    ];
  },
  images: {
    // 75 es la calidad por defecto (capturas). 90 es para la foto del hero: a 75 se notaba en la barba y el pelo.
    qualities: [75, 90],
  },
  experimental: {
    // El layout raíz vive en app/[lang]: sin esto, las URLs sin ruta responden con el 404 por defecto de Next.
    // Es experimental; next está fijado en una versión exacta (16.4.6), así que no cambia sin que lo decidamos.
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
