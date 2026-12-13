import { mkdir, writeFile, rm } from "node:fs/promises";

import path from "node:path";

import { createServer, loadEnv } from "vite";

/* =========================================
   CONFIGURACIÓN GENERAL
========================================= */

const ROOT = process.cwd();

const OUTPUT_DIR = path.resolve(ROOT, "dist");

const env = loadEnv("production", ROOT, "VITE_");

const configuredUrl =
    process.env.VITE_SITE_URL || env.VITE_SITE_URL || "";

/* =========================================
   VALIDACIÓN DEL DOMINIO
========================================= */

function getSiteUrl(value) {
    if (!value.trim()) {
        return null;
    }

    const url = new URL(value.trim());

    if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error("VITE_SITE_URL debe utilizar HTTP o HTTPS.");
    }

    if (
        url.username ||
        url.password ||
        url.search ||
        url.hash ||
        url.pathname !== "/"
    ) {
        throw new Error(
            "VITE_SITE_URL debe contener únicamente el dominio."
        );
    }

    return url.origin;
}

/* =========================================
   ESCAPAR CONTENIDO XML
========================================= */

function escapeXml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

/* =========================================
   GENERADOR DE SITEMAP
========================================= */

function generateSitemap(siteUrl, routes) {
    const urls = [...new Set(routes)];

    const entries = urls.map((route) => {
        const absoluteUrl = new URL(route, siteUrl).href;

        return [
            "  <url>",
            `    <loc>${escapeXml(absoluteUrl)}</loc>`,
            "  </url>",
        ].join("\n");
    });

    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...entries,
        "</urlset>",
        "",
    ].join("\n");
}

/* =========================================
   GENERADOR DE ROBOTS.TXT
========================================= */

function generateRobots(siteUrl) {
    return [
        "User-agent: *",
        "Allow: /",
        "",
        `Sitemap: ${siteUrl}/sitemap.xml`,
        "",
    ].join("\n");
}

/* =========================================
   PROCESO PRINCIPAL
========================================= */

async function main() {
    const siteUrl = getSiteUrl(configuredUrl);

    await mkdir(OUTPUT_DIR, { recursive: true });

    if (!siteUrl) {
        await rm(
            path.join(OUTPUT_DIR, "sitemap.xml"),
            { force: true }
        );

        await writeFile(
            path.join(OUTPUT_DIR, "robots.txt"),
            "User-agent: *\nDisallow: /\n",
            "utf8"
        );

        console.warn(
            "[SEO] VITE_SITE_URL no configurada."
        );

        console.warn(
            "[SEO] Sitemap omitido e instrucciones de rastreo restrictivas."
        );

        return;
    }

    const server = await createServer({
        root: ROOT,
        mode: "production",
        server: {
            middlewareMode: true,
            hmr: false,
            watch: null,
        },
        appType: "custom",
    });

    try {
        /* =====================================
           CARGAR DATOS DEL CATÁLOGO
        ===================================== */

        const { products } = await server.ssrLoadModule(
            "/src/features/catalog/data/products.data.ts"
        );

        const { collections } = await server.ssrLoadModule(
            "/src/features/catalog/data/collections.data.ts"
        );

        const {
            ROUTES,
            getProductRoute,
            getCollectionRoute,
        } = await server.ssrLoadModule(
            "/src/config/routes.config.ts"
        );

        /* =====================================
           RUTAS ESTÁTICAS
        ===================================== */

        const staticRoutes = [
            ROUTES.HOME,
            ROUTES.CATALOG,
            ROUTES.COLLECTIONS,
            ROUTES.ABOUT,
            ROUTES.CONTACT,
            ROUTES.POLICIES,
        ];

        /* =====================================
           RUTAS DINÁMICAS
        ===================================== */

        const productRoutes = products
            .filter((product) => product.active)
            .map((product) =>
                getProductRoute(product.slug)
            );

        const collectionRoutes = collections
            .filter((collection) => collection.active)
            .map((collection) =>
                getCollectionRoute(collection.slug)
            );

        const routes = [
            ...staticRoutes,
            ...productRoutes,
            ...collectionRoutes,
        ];

        /* =====================================
           GENERAR ARCHIVOS
        ===================================== */

        await writeFile(
            path.join(OUTPUT_DIR, "sitemap.xml"),
            generateSitemap(siteUrl, routes),
            "utf8"
        );

        await writeFile(
            path.join(OUTPUT_DIR, "robots.txt"),
            generateRobots(siteUrl),
            "utf8"
        );

        console.log("");
        console.log("[SEO] Archivos generados correctamente.");
        console.log(`[SEO] Dominio: ${siteUrl}`);
        console.log(`[SEO] Paginas estaticas: ${staticRoutes.length}`);
        console.log(`[SEO] Productos activos: ${productRoutes.length}`);
        console.log(`[SEO] Colecciones activas: ${collectionRoutes.length}`);
        console.log(`[SEO] Total de URLs: ${new Set(routes).size}`);
        console.log("[SEO] dist/sitemap.xml");
        console.log("[SEO] dist/robots.txt");
        console.log("");

    } finally {
        await server.close();
    }
}

main().catch((error) => {
    console.error("[SEO] Error:", error);
    process.exitCode = 1;
});