---
trigger: model_decision
description: component creation, UI library, park ui, ark ui, atomic design
---

# AptiSpace LMS — Park UI & Component Architecture

> **CRITICAL RULE**: Leverage Park UI and Ark UI headless components as the structural foundation when building complex interactive elements.

## 1. Component Construction (Recipes)
*   **DO:** Leverage Panda CSS `cva` (Class Variance Authority) to build recipes for all reusable components.
*   **DO:** Clearly define `base` styles, `variants`, and `compoundVariants` in your recipes.
*   **DO NOT:** Re-invent complex state logic for accessible components (e.g., Dialogs, Selects, Tabs). Always wrap Ark UI primitives and style them using the `styled` factory.

## 2. UI & Atomic Design Hierarchy
Follow strict Atomic Design layering in `src/client/components/`:
*   **Atoms:** Pure presentation, zero business logic or network fetch. Built using Park UI primitives and Panda recipes.
*   **Molecules:** Simple combinations of atoms (e.g., search input with icon, stat card).
*   **Organisms:** Feature-level components managing local UI state (e.g., course header, quiz card deck).
*   **Templates:** Layout skeletons and grid arrangements.
*   **Pages:** Routed views connecting domain data, context, and organisms.