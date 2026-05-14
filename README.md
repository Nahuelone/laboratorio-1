
# Model Context Protocol (MCP)

## ¿Qué es un MCP?

Es un estándar abierto que permite a las aplicaciones de Inteligencia Artificial conectarse de forma segura con datos y herramientas externas. Actúa como un puente universal para que diferentes modelos de lenguaje puedan interactuar con sistemas locales o remotos sin necesidad de integraciones personalizadas para cada uno.

## ¿Por qué se creó?

Se desarrolló para solucionar la fragmentación en el ecosistema de IA. Antes, conectar un modelo a una base de datos o un archivo requería un código específico. MCP estandariza este proceso, permitiendo que una sola implementación funcione en múltiples plataformas y aplicaciones.

## ¿Cómo funciona?

Opera bajo una arquitectura cliente-servidor. El Host (como una interfaz de chat) se conecta a un Servidor MCP que expone recursos o herramientas específicas. El cliente envía solicitudes y el servidor responde con los datos necesarios, permitiendo que la IA "lea" o "actúe" sobre el entorno del usuario bajo permisos controlados.


## Ejemplo de Configuración: Filesystem con Claude Desktop

#### -requerimientos 

1- instalar nodejs 

[NODE JS](https://nodejs.org/es)


* para verificar la instalacion
```bash
node --version
```

2- entrar en la configuracion de Claude MCP

 [Filesystem MCP Server](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)

Esta configuración permite que la IA interactúe con los archivos de tu sistema local de forma segura.

```
  "mcpServers": {
    "filesystem": {
      "command": "cmd",
      "args": [
        "/c",
        "npx",
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "~/Desktop"
      ]
    }
  }
  ```
Desglose de la configuración:

* mcpServers: El nodo principal donde se definen todos los servidores externos disponibles.

* filesystem: El nombre identificador de este servidor específico.

* command: El ejecutable que inicia el proceso (en este caso, el símbolo del sistema de Windows).

* args: Lista de parámetros necesarios para la ejecución:

* /c: Indica al comando que se cierre tras ejecutar la instrucción.

* npx: Herramienta de Node.js para ejecutar paquetes sin instalarlos globalmente.

* -y: Omite la confirmación de instalación del paquete.

* @modelcontextprotocol/server-filesystem: El nombre del paquete oficial que contiene el protocolo de archivos.

* ~/Desktop: La ruta específica del directorio al que el servidor tendrá acceso (Escritorio).
  
## MCP de GITHUB

1- configurar claude con el siguiente codigo:

```
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-github"
      ],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "TU_TOKEN_AQUÍ"
      }
    }
  }
}
```

[MCP GITHUB](https://github.com/modelcontextprotocol/servers/tree/main/src/git)



  

