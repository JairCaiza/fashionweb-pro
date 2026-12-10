import sharp from "sharp";

import {
    readdir,
    mkdir,
} from "node:fs/promises";

import path from "node:path";

/* =========================================
   DIRECTORIOS PRINCIPALES
========================================= */

const sourceRoot = path.resolve("assets-originales");
const outputRoot = path.resolve("public/images");

/* =========================================
   CONFIGURACIÓN POR MÓDULO
========================================= */

const configurations = {
    banners: {
        width: 1200,
        height: 1400,
        quality: 85,
        fit: "cover",
    },

    categories: {
        width: 600,
        height: 800,
        quality: 82,
        fit: "cover",
    },

    collections: {
        width: 1000,
        height: 1000,
        quality: 85,
        fit: "cover",
    },

    products: {
        width: 900,
        height: 1200,
        quality: 85,
        fit: "cover",
    },

    about: {
        width: 1400,
        height: 1400,
        quality: 85,
        fit: "inside",
    },
};

/* =========================================
   FORMATOS COMPATIBLES
========================================= */

const supportedExtensions = new Set([
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".avif",
]);

/* =========================================
   OPTIMIZACIÓN POR CARPETA
========================================= */

async function optimizeFolder(folder, config) {
    const sourceDirectory = path.join(
        sourceRoot,
        folder,
    );

    const outputDirectory = path.join(
        outputRoot,
        folder,
    );

    await mkdir(sourceDirectory, {
        recursive: true,
    });

    await mkdir(outputDirectory, {
        recursive: true,
    });

    const files = await readdir(sourceDirectory, {
        withFileTypes: true,
    });

    const generatedNames = new Set();

    let processedImages = 0;

    for (const file of files) {
        if (!file.isFile()) continue;

        const extension = path
            .extname(file.name)
            .toLowerCase();

        if (!supportedExtensions.has(extension)) {
            continue;
        }

        const fileName = path.parse(file.name).name;

        const outputName = `${fileName}.webp`;

        if (generatedNames.has(outputName.toLowerCase())) {
            throw new Error(
                `Nombre de imagen duplicado: ${folder}/${outputName}`,
            );
        }

        generatedNames.add(outputName.toLowerCase());

        const inputPath = path.join(
            sourceDirectory,
            file.name,
        );

        const outputPath = path.join(
            outputDirectory,
            outputName,
        );

        await sharp(inputPath)
            .rotate()
            .resize({
                width: config.width,
                height: config.height,
                fit: config.fit ?? "cover",
                position: "centre",
                withoutEnlargement: true,
            })
            .webp({
                quality: config.quality,
                effort: 5,
            })
            .toFile(outputPath);

        processedImages++;

        console.log(
            `[OK] ${folder}/${outputName}`,
        );
    }

    if (processedImages === 0) {
        console.log(
            `[AVISO] No se encontraron imagenes en ${folder}`,
        );
    }

    return processedImages;
}

/* =========================================
   PROCESO PRINCIPAL
========================================= */

async function main() {
    console.log(
        "Optimizando imagenes de FashionWeb Pro...\n",
    );

    let totalImages = 0;

    for (const [folder, config] of Object.entries(
        configurations,
    )) {
        totalImages += await optimizeFolder(
            folder,
            config,
        );
    }

    console.log("\nOptimizacion finalizada.");

    console.log(
        `Total de imagenes procesadas: ${totalImages}`,
    );
}

/* =========================================
   EJECUCIÓN Y CONTROL DE ERRORES
========================================= */

main().catch((error) => {
    console.error(error);

    process.exitCode = 1;
});