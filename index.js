import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

// 1. Crear la instancia del servidor
const server = new Server(
  { name: "mi-servidor-mcp", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

// 2. Definir qué herramientas tiene el servidor
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "saludar",
      description: "Genera un saludo formal para un usuario",
      inputSchema: {
        type: "object",
        properties: {
          nombre: { type: "string", description: "El nombre de la persona" },
        },
        required: ["nombre"],
      },
    },
  ],
}));

// 3. Lógica de qué hace la herramienta cuando se llama
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name === "saludar") {
    const nombre = request.params.arguments.nombre;
    return {
      content: [{ type: "text", text: `Hola ${nombre}, ¡tu primer servidor MCP está funcionando!` }],
    };
  }
  throw new Error("Herramienta no encontrada");
});

// 4. Iniciar el servidor usando transporte estándar (entrada/salida de terminal)
const transport = new StdioServerTransport();
await server.connect(transport);