# React Plugin Architecture Demo

A demonstration of a modular plugin system built with React, TypeScript, and Vite. This project showcases how to create a core application that dynamically loads and renders independent plugins at runtime.

## 🚀 Features

- **Dynamic Plugin Loading**: Core application that discovers and loads plugins at runtime
- **Modular Architecture**: Each plugin is self-contained with its own functionality
- **TypeScript Support**: Full type safety across the application and plugins
- **Hot Module Replacement**: Fast development with Vite's HMR
- **Plugin Manifest System**: JSON-based plugin configuration

## 📁 Project Structure

```
src/
├── api/                    # API layer for plugin management
│   └── pluginsApi.ts       # Plugin discovery and registration
├── core/                   # Core application components
│   ├── App.tsx            # Main application component
│   └── PluginLoader.tsx   # Dynamic plugin loading logic
└── plugins/               # Plugin directory
    ├── calculator/        # Calculator plugin example
    │   ├── index.tsx      # Plugin component
    │   └── manifest.json  # Plugin configuration
    └── weather/           # Weather plugin example
        ├── index.tsx      # Plugin component
        └── manifest.json  # Plugin configuration
```

## 🧩 Plugin System

The application implements a plugin architecture where:

1. **Core Application** ([`src/core/App.tsx`](src/core/App.tsx:1)) provides the main container
2. **Plugin Loader** ([`src/core/PluginLoader.tsx`](src/core/PluginLoader.tsx:1)) handles dynamic import and rendering
3. **Plugin API** ([`src/api/pluginsApi.ts`](src/api/pluginsApi.ts:1)) manages plugin discovery
4. **Plugins** are independent React components with manifest files

### Creating New Plugins

1. Create a new directory in `src/plugins/`
2. Add a React component as the main export
3. Create a `manifest.json` with plugin metadata
4. Register the plugin in [`pluginsApi.ts`](src/api/pluginsApi.ts:1)

Example plugin manifest:

```json
{
  "name": "MyPlugin",
  "displayName": "My Custom Plugin",
  "entry": "./index.js"
}
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 🧪 Example Plugins

### Calculator Plugin

A simple counter with increment/decrement functionality located in [`src/plugins/calculator/`](src/plugins/calculator/).

### Weather Plugin

A basic weather widget displaying temperature information located in [`src/plugins/weather/`](src/plugins/weather/).

## 🔧 Technology Stack

- **React 19** - UI framework with latest features
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **ESLint** - Code linting and formatting

## 🚀 Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser to the provided URL

## 📝 Development Notes

- Plugins are loaded dynamically using ES module imports
- The `@vite-ignore` comment is used to prevent Vite from analyzing dynamic imports
- Each plugin is self-contained and can be developed independently
- The core application has no direct dependencies on specific plugins

## 🔮 Future Enhancements

- Remote plugin loading from external URLs
- Plugin lifecycle management (install, uninstall, update)
- Plugin communication system
- Plugin permissions and security model
- Plugin marketplace integration
