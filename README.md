# HR Workflow Designer

A visual workflow designer module built with **React** and **React Flow** ([@xyflow/react](https://reactflow.dev)) for creating, configuring, and testing HR workflows like onboarding, leave approval, and document verification.

![HR Workflow Designer](https://img.shields.io/badge/React-18-blue) ![React Flow](https://img.shields.io/badge/React%20Flow-v12-purple) ![Vite](https://img.shields.io/badge/Vite-5-yellow)

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app will be available at `http://localhost:5173/`.

---

## 🏗 Architecture

### Technology Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Build | Vite 5 | Fast HMR, zero-config React support |
| UI | React 18 | Component-based architecture |
| Flow Canvas | @xyflow/react (v12) | Industry-standard flow visualization |
| Icons | Lucide React | Tree-shakeable, consistent icons |
| Styling | Vanilla CSS + Custom Properties | Full control, no framework overhead |
| State | React Context + Hooks | Sufficient for this scope, zero deps |
| Mock API | Local Promise-based mocks | Portable, no server required |

### Folder Structure

```
src/
├── api/                          # Mock API layer
│   ├── automations.js            # GET /automations mock
│   ├── simulator.js              # POST /simulate mock (BFS traversal)
│   └── index.js                  # Barrel export
├── components/
│   ├── Canvas/                   # React Flow canvas wrapper
│   │   ├── WorkflowCanvas.jsx
│   │   └── WorkflowCanvas.css
│   ├── Nodes/                    # 5 custom node components
│   │   ├── StartNode.jsx         # Green — workflow entry
│   │   ├── TaskNode.jsx          # Blue — human task
│   │   ├── ApprovalNode.jsx      # Amber — approval step
│   │   ├── AutomatedStepNode.jsx # Purple — system action
│   │   ├── EndNode.jsx           # Red — workflow completion
│   │   ├── nodeTypes.js          # Registry mapping
│   │   └── Nodes.css
│   ├── NodeForms/                # Node editing panel & forms
│   │   ├── NodeFormPanel.jsx     # Form router (selects correct form)
│   │   ├── StartNodeForm.jsx
│   │   ├── TaskNodeForm.jsx
│   │   ├── ApprovalNodeForm.jsx
│   │   ├── AutomatedStepNodeForm.jsx
│   │   ├── EndNodeForm.jsx
│   │   └── NodeForms.css
│   ├── Sidebar/                  # Draggable node palette
│   │   ├── NodeSidebar.jsx
│   │   └── NodeSidebar.css
│   ├── Sandbox/                  # Simulation panel
│   │   ├── SandboxPanel.jsx
│   │   └── SandboxPanel.css
│   └── common/                   # Reusable form components
│       ├── FormField.jsx         # Multi-type input (text, select, toggle…)
│       ├── KeyValueEditor.jsx    # Dynamic key-value pair editor
│       └── common.css
├── context/
│   └── WorkflowContext.jsx       # Global state (nodes, edges, selection)
├── hooks/
│   ├── useWorkflow.js            # Node CRUD, export/import, validation
│   ├── useNodeEditor.js          # Form state ↔ context sync
│   └── useSimulation.js          # Simulation API state management
├── utils/
│   ├── constants.js              # Node types, colors, defaults, sidebar config
│   ├── validation.js             # Graph validation + DFS cycle detection
│   └── serialization.js          # JSON export/import utilities
├── App.jsx                       # Root layout assembly
├── App.css                       # Layout styles
├── index.css                     # Design system tokens
└── main.jsx                      # Entry point
```

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        App.jsx                              │
│  ┌──────────┐  ┌──────────────────┐  ┌──────────────────┐  │
│  │ Sidebar  │  │  WorkflowCanvas  │  │  NodeFormPanel   │  │
│  │ (drag    │  │  (React Flow)    │  │  (edit forms)    │  │
│  │  source) │  │                  │  │                  │  │
│  └──────────┘  └──────────────────┘  └──────────────────┘  │
│                         │                       │           │
│              ┌─────────────────────────────────┐            │
│              │      WorkflowContext            │            │
│              │  (nodes, edges, selection,      │            │
│              │   mutations, connections)       │            │
│              └─────────────────────────────────┘            │
│                         │                                   │
│         ┌───────────────┴───────────────┐                   │
│         │         Custom Hooks          │                   │
│         │  useWorkflow · useNodeEditor  │                   │
│         │  useSimulation                │                   │
│         └───────────────┬───────────────┘                   │
│                         │                                   │
│         ┌───────────────┴───────────────┐                   │
│         │        Mock API Layer         │                   │
│         │  automations.js · simulator.js│                   │
│         └───────────────────────────────┘                   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 Features Completed

### 1. Workflow Canvas (React Flow)
- ✅ Drag-and-drop nodes from sidebar to canvas
- ✅ Connect nodes with animated smooth-step edges
- ✅ Click nodes to edit via side panel
- ✅ Delete nodes/edges via Backspace/Delete keys
- ✅ Connection validation (Start → no incoming, End → no outgoing)
- ✅ Snap-to-grid (15px)
- ✅ Background dot grid, zoom controls, MiniMap

### 2. Custom Node Types (5)
| Node | Color | Handles | Purpose |
|------|-------|---------|---------|
| Start | 🟢 Green | Source only | Workflow entry point |
| Task | 🔵 Blue | Source + Target | Human task step |
| Approval | 🟡 Amber | Source + Target | Manager/HR approval |
| Automated Step | 🟣 Purple | Source + Target | System-triggered action |
| End | 🔴 Red | Target only | Workflow completion |

### 3. Node Editing Forms
Each node type has a dedicated form with controlled components:

- **Start Node**: Title, metadata key-value pairs
- **Task Node**: Title (required), description, assignee, due date, custom key-value fields
- **Approval Node**: Title, approver role dropdown (Manager/HRBP/Director/VP/Custom), auto-approve threshold (%)
- **Automated Step Node**: Title, action dropdown (fetched from mock API), dynamic parameter fields
- **End Node**: End message, summary flag toggle

### 4. Mock API Layer
- `GET /automations` → Returns 6 automated actions with dynamic parameter definitions
- `POST /simulate` → BFS graph traversal, step-by-step execution with realistic timing

### 5. Workflow Sandbox
- Modal-based simulation panel
- Pre-validates workflow structure
- Displays animated step-by-step execution timeline
- Shows validation errors (missing connections, cycles, etc.)
- Success summary with step count

### 6. Bonus Features
- ✅ Export/Import workflow as JSON
- ✅ MiniMap + zoom controls
- ✅ Validation with toast notifications
- ✅ Node count + edge count in top bar

---

## 🎨 Design Decisions

### State Management
Chose **React Context + hooks** over Redux/Zustand because:
- The state graph is relatively flat (nodes, edges, selection)
- No middleware or complex async flows needed
- Context provides clean dependency injection for custom hooks
- Easier to understand for code reviewers

### Form Architecture
Forms are **decoupled from node components** to follow single-responsibility:
- `NodeFormPanel` acts as a router, selecting the correct form based on `selectedNode.type`
- Each form is a standalone component receiving `formData` + `updateField`
- The `FormField` component handles 6 input types (text, number, date, textarea, select, toggle)
- `KeyValueEditor` is a fully reusable dynamic pair editor

### Mock API Design
Used **local Promise-based mocks** instead of MSW or json-server because:
- Zero additional dependencies
- Simulated delays feel realistic
- Easy to swap for real API endpoints later
- The simulator uses real BFS graph traversal with proper cycle detection

### Node Registry Pattern
`nodeTypes` is defined as a static object outside React render to prevent React Flow from re-registering node types on every render (performance best practice from React Flow docs).

---

## 🔮 What I Would Add With More Time

| Feature | Priority | Effort |
|---------|----------|--------|
| Undo/Redo | High | Medium — Use command pattern with history stack |
| Auto-layout (dagre) | Medium | Low — Integrate `@dagrejs/dagre` for automatic positioning |
| Visual validation errors on nodes | Medium | Low — Red border/badge on nodes with errors (implemented in validation.js, needs UI wiring) |
| Node templates | Medium | Medium — Pre-built workflow templates (onboarding, leave approval) |
| Conditional branching | High | High — Add decision nodes with multiple output handles |
| Node version history | Low | Medium — Track data changes per node with timestamps |
| Keyboard shortcuts | Medium | Low — Ctrl+Z undo, Ctrl+S save, etc. |
| Accessibility audit | Medium | Medium — ARIA labels, keyboard navigation improvements |
| Unit tests | High | Medium — Jest + React Testing Library for forms and hooks |

---

## 📝 Assumptions

1. **No authentication** — The app runs entirely client-side with no backend persistence.
2. **Single workflow** — One workflow is active at a time; no multi-tab support.
3. **Simulation is deterministic** — BFS traversal order; no parallel branch execution.
4. **Browser compatibility** — Targets modern browsers (Chrome/Edge/Firefox, last 2 versions).
5. **Node.js 18+** — Required for Vite dev server.

---

## 📄 License

This project is a prototype built for assessment purposes.
