# TerraNova - Data Flow Diagram (DFD)

This document outlines the data flow for the TerraNova application, detailing how information moves between the user, the frontend, the backend, and the AI services.

## DFD Components

*   **External Entities**: Represent sources or destinations of data outside the system.
    *   `[Player]`: The user interacting with the game.
    *   `[Genkit AI Service]`: The external Google AI service that runs the generative models.
*   **Processes**: Transform incoming data into outgoing data.
    *   `(Process Name)`
*   **Data Stores**: Where data is held.
    *   `D# [Data Store Name]`

---

## Level 0: Context Diagram

This is the highest-level view, showing the system as a single process interacting with external entities.

```
[Player] <--- Game State & AI Responses ---> (TerraNova Application) <--- AI Prompts & Data ---> [Genkit AI Service]
   ^                                                 |
   |------------------- Player Actions ---------------|
```

**Flows:**
*   **Player Actions**: The player selects a role, makes choices, requests advice, etc.
*   **Game State & AI Responses**: The application shows the player the current game state, story text, AI-generated commentary, and advice.
*   **AI Prompts & Data**: The application sends formatted data and prompts to the external AI service.

---

## Level 1: System Decomposition

This diagram breaks down the `(TerraNova Application)` into its major components.

```
                  +--------------------------------------------+
                  |              D1 [Browser localStorage]     |
                  +--------------------------------------------+
                                  ^           |
(Save Game State) / (Load Game State)           |
                                  |           v
[Player] <-----> (1.0 React UI Components) ------> (2.0 Game State Logic) ----> (3.0 Next.js Server Actions) ----> (4.0 Genkit AI Flows) ---> [Genkit AI Service]
                  ^           ^      ^                                                                     |
                  |           |      |                                                                     |
                  |           |      +----------------------- AI Responses --------------------------------+
                  |           |
                  |           +------------------------- Updated Metrics & Story --------------------------+
                  |
                  +---------------------------------- Player Choices & Actions -----------------------------+

```

### Process Details:

#### 1.0: React UI Components
*   **Description**: The user-facing part of the application. Renders all visual elements and captures user inputs.
*   **Inputs**:
    *   Player Actions (from `[Player]`).
    *   Updated Metrics & Story (from `(2.0 Game State Logic)`).
    *   AI Responses (from `(3.0 Next.js Server Actions)`).
*   **Outputs**:
    *   Rendered UI (to `[Player]`).
    *   Player Choices & Actions (to `(2.0 Game State Logic)`).
    *   Triggers for AI generation (to `(3.0 Next.js Server Actions)`).

#### 2.0: Game State Logic
*   **Description**: The client-side brain of the game. It manages the current state, applies choice consequences, and saves/loads progress. Resides mainly within `game-page.tsx`.
*   **Inputs**:
    *   Player Choices & Actions (from `(1.0 React UI Components)`).
    *   Loaded Game State (from `D1 [Browser localStorage]`).
*   **Outputs**:
    *   Updated Metrics & Story (to `(1.0 React UI Components)`).
    *   Game State to Save (to `D1 [Browser localStorage]`).
    *   Data for AI calls (to `(3.0 Next.js Server Actions)`).

#### 3.0: Next.js Server Actions
*   **Description**: Securely connects the client-side game to the server-side AI flows. Resides in `src/app/actions.ts`.
*   **Inputs**:
    *   Data for AI calls (e.g., current metrics, choice history) from `(2.0 Game State Logic)`.
*   **Outputs**:
    *   Formatted AI prompts (to `(4.0 Genkit AI Flows)`).
    *   AI Responses (back to `(1.0 React UI Components)`).

#### 4.0: Genkit AI Flows
*   **Description**: Server-side logic that defines and executes the AI prompts. Resides in `src/ai/flows/`.
*   **Inputs**:
    *   Formatted AI prompts from `(3.0 Next.js Server Actions)`.
*   **Outputs**:
    *   API calls to `[Genkit AI Service]`.
    *   Parsed AI responses (to `(3.0 Next.js Server Actions)`).

### Data Store Details:

#### D1: Browser localStorage
*   **Description**: Stores the player's game progress so they can resume their session.
*   **Data Stored**: A JSON object containing `CityMetrics`, `currentChapterKey`, `roleName`, `playerName`, `earnedBadges`, `choiceHistory`.
*   **Write Process**: `(2.0 Game State Logic)` after every player action.
*   **Read Process**: `(2.0 Game State Logic)` when the application first loads.
