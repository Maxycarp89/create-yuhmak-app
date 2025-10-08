#!/usr/bin/env node
import { execa } from "execa";
import fs from "fs-extra";
import path from "path";
import inquirer from "inquirer";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Versiones específicas para evitar problemas de compatibilidad
const DEPENDENCIES = {
  tailwindcss: "^3.4.15",
  postcss: "^8.4.47",
  autoprefixer: "^10.4.20",
  zustand: "^5.0.1",
  axios: "^1.7.7"
};

function validateProjectName(name) {
  const isValid = /^[a-zA-Z0-9-_]+$/.test(name);
  if (!isValid) {
    throw new Error("El nombre del proyecto solo puede contener letras, números, guiones y guiones bajos");
  }
  return true;
}

async function createProject() {
  try {
    console.log("🚀 kit starter de proyectos YUHMAK!\n");

    const answers = await inquirer.prompt([
      { 
        name: "name", 
        message: "Nombre del proyecto:", 
        default: "mi-app",
        validate: (input) => {
          if (!input.trim()) return "El nombre del proyecto es requerido";
          return validateProjectName(input.trim()) || "Nombre de proyecto inválido";
        }
      },
      {
        name: "template",
        message: "¿Qué template prefieres?",
        type: "list",
        choices: [
          { name: "Template básico (React + Tailwind + Zustand)", value: "basic" },
          { name: "Template con autenticación", value: "auth" },
          { name: "Template con dashboard", value: "dashboard" }
        ],
        default: "basic"
      }
    ]);

    const projectName = answers.name.trim();
    const projectPath = path.join(process.cwd(), projectName);

    // Verificar si el directorio ya existe
    if (fs.existsSync(projectPath)) {
      const { overwrite } = await inquirer.prompt([
        {
          name: "overwrite",
          message: `El directorio ${projectName} ya existe. ¿Deseas sobrescribirlo?`,
          type: "confirm",
          default: false
        }
      ]);

      if (!overwrite) {
        console.log("❌ Operación cancelada.");
        return;
      }
      
      fs.removeSync(projectPath);
    }

    console.log(`\n📦 Creando proyecto "${projectName}"...\n`);

    // Crear base Vite React con template específico
    console.log("🔧 Inicializando proyecto Vite...");
    await execa("npm", ["create", "vite@latest", projectName, "--", "--template", "react"], {
      stdio: "inherit",
    });

    // Copiar estructura personalizada
    console.log("📋 Copiando template personalizado...");
    const templateDir = path.join(__dirname, "template");
    fs.copySync(templateDir, projectPath, { overwrite: true });

    // Actualizar package.json con el nombre del proyecto
    const packageJsonPath = path.join(projectPath, "package.json");
    const packageJson = fs.readJsonSync(packageJsonPath);
    packageJson.name = projectName;
    fs.writeJsonSync(packageJsonPath, packageJson, { spaces: 2 });

    console.log("\n📥 Instalando dependencias...\n");

    // Instalar todas las dependencias de una vez
    const allDeps = Object.entries(DEPENDENCIES).map(([name, version]) => `${name}@${version}`);
    
    console.log("📦 Instalando dependencias principales...");
    await execa("npm", ["install", ...allDeps], { 
      cwd: projectPath, 
      stdio: "inherit" 
    });

    console.log("🎨 Configurando Tailwind CSS...");
    // Ya no necesitamos inicializar Tailwind porque ya está configurado en el template
    // await execa("npx", ["tailwindcss", "init", "-p"], { cwd: projectPath, stdio: "inherit" });

    console.log("\n✅ ¡Proyecto creado con éxito!");
    console.log(`\n🎉 Tu proyecto "${projectName}" está listo!\n`);
    console.log(`👉 Para comenzar a desarrollar:
     cd ${projectName}
     npm run dev\n`);
    
    console.log("📚 Recursos útiles:");
    console.log("   • Tailwind CSS: https://tailwindcss.com/docs");
    console.log("   • Zustand: https://github.com/pmndrs/zustand");
    console.log("   • Vite: https://vitejs.dev/guide/\n");

  } catch (error) {
    console.error("\n❌ Error al crear el proyecto:");
    console.error(error.message);
    
    if (error.message.includes("EADDRINUSE")) {
      console.error("\n💡 Sugerencia: Verifica que no haya otro proceso usando el puerto.");
    }
    
    process.exit(1);
  }
}

// Manejar señales de interrupción
process.on('SIGINT', () => {
  console.log('\n\n❌ Operación cancelada por el usuario.');
  process.exit(0);
});

createProject();
