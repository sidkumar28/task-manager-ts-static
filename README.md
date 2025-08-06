# Task Management Board - TypeScript Conversion

A modern task management application demonstrating JavaScript to TypeScript conversion with drag-and-drop functionality.

## Key TypeScript Features

### 1. Comprehensive Type System (`src/types.ts`)
- **Task interface**: Complete task structure with optional properties
- **Enums**: TaskStatus and Priority for type-safe constants
- **TaskFilter interface**: Type-safe filtering options
- **DragEvent interface**: Custom drag-and-drop event typing

### 2. Class-Based Architecture (`src/taskManager.ts`)
- **TaskManager class**: Fully typed task operations
- **Generic Map usage**: Type-safe task storage
- **Method overloading**: Multiple typed method signatures
- **Private methods**: Encapsulation with proper typing

### 3. DOM Manipulation (`src/web.ts`)
- **Event handling**: Typed DOM events and handlers
- **Element casting**: Safe HTML element type assertions
- **Global declarations**: Extending Window interface
- **Class methods**: Typed drag-and-drop functionality

### 4. Advanced Features
- **Enum usage**: Type-safe status and priority handling
- **Optional chaining**: Safe property access
- **Template literals**: Type-safe string interpolation
- **Event delegation**: Properly typed event handling

## Features

- 🎯 **Drag & Drop**: Move tasks between columns
- 🏷️ **Priority System**: High, Medium, Low priorities
- 👥 **Assignee Tracking**: Assign tasks to team members
- 🔍 **Filtering**: Filter tasks by priority
- 📱 **Responsive Design**: Works on all devices

## Run the Application

```bash
# Install dependencies
npm install

# Start web server
npm run web
```

Visit http://localhost:3000 to use the task board!

## TypeScript Benefits Demonstrated

1. **Compile-time Safety**: Catch drag-and-drop errors before runtime
2. **IntelliSense**: Full autocomplete for task properties
3. **Refactoring**: Safe renaming of interfaces and methods
4. **Documentation**: Self-documenting code with type annotations