#!/usr/bin/env node
import { execa } from "execa";
import fs from "fs-extra";
import path from "path";
import inquirer from "inquirer";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function createProject() {
  console.log("🚀 Bienvenido al creador de proyectos React + Tailwind + Zustand!\n");

  const { name } = await inquirer.prompt([
    { name: "name", message: "Nombre del proyecto:", default: "mi-app" },
  ]);

  const projectPath = path.join(process.cwd(), name);
  fs.ensureDirSync(projectPath);

  console.log(`\n📦 Creando proyecto en ${projectPath}...\n`);

  // Crear base Vite React
  await execa("npm", ["create", "vite@latest", name, "--", "--template", "react"], {
    stdio: "inherit",
  });

  // Copiar estructura personalizada
  const templateDir = path.join(__dirname, "template");
  fs.copySync(templateDir, projectPath, { overwrite: true });

  console.log("\n📥 Instalando dependencias adicionales...\n");

  await execa("npm", ["install"], { cwd: projectPath, stdio: "inherit" });
  await execa("npm", ["install", "-D", "tailwindcss", "postcss", "autoprefixer"], {
    cwd: projectPath,
    stdio: "inherit",
  });
  await execa("npm", ["install", "zustand"], { cwd: projectPath, stdio: "inherit" });

  console.log("\n🎨 Configurando Tailwind...\n");
  await execa("npx", ["tailwindcss", "init", "-p"], { cwd: projectPath, stdio: "inherit" });

  console.log("\n✅ Proyecto creado con éxito!");
  console.log(`\n👉 Para comenzar:
     cd ${name}
     npm run dev\n`);
}

createProject().catch((err) => {
  console.error("❌ Error:", err);
});
