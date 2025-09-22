# TerraNova - Control Flow Diagram (CFD)

This document outlines the control flow for the TerraNova application, illustrating the sequence of events, decisions, and user interactions.

## Key

*   `[User Action]`: Represents an input from the player.
*   `(Process)`: A step or action taken by the system.
*   `<Decision>`: A branch in the logic based on a condition.
*   `{Display}`: Information or UI shown to the player.
*   `-->`: Represents the flow of control.

---

## 1.0 Application Start & Initialization

This flow describes what happens when a player first loads the application.

```mermaid
graph TD
    A([Start Game]) --> B{GamePage Mounts};
    B --> C(useEffect: Check localStorage for 'terranova-save');
    C --> D<Is there a saved state?>;
    D -- Yes --> E(Parse saved JSON);
    E --> F<Is parsed data valid and role found?>;
    F -- Yes --> G(Load Game: Set metrics, chapter, role, etc.);
    G --> H{Display Loaded Game State};
    D -- No --> I(No saved state found);
    F -- No --> I;
    I --> J{Display Role Selection Dialog};

    subgraph Daily Fact
        K(useEffect: Check 'lastTerraNovaVisit' date)
        K --> L<Is today a new day?>
        L -- Yes --> M{Display Daily Fact Dialog}
        M --> N([User closes dialog])
    end

    C --> K;
```

---

## 2.0 Role Selection Flow

This flow occurs when a new game is started or progress is reset.

```mermaid
graph TD
    A{Display Role Selection Dialog} --> B[User selects a Role];
    B --> C{Display Name Input Screen};
    C --> D[User enters Player Name and confirms];
    D --> E(Validate Player Name);
    E --> F<Is name valid?>;
    F -- No --> C;
    F -- Yes --> G{Display Role Intro Story};
    G --> H[User clicks "Start Story"];
    H --> I(Process `handleRoleSelect`);
    I --> J(Reset Game State to initial values);
    J --> K(Save new initial state to localStorage);
    K --> L{Display Main Game UI};
```

---

## 3.0 Main Gameplay Loop

This is the core loop that repeats for each choice the player makes.

```mermaid
graph TD
    A{Chapter is Displayed} --> B[User clicks a Choice button];
    B --> C(Process `handleAction`);
    C --> D(Store current metrics as 'previousMetrics');
    D --> E(Apply choice function to update metrics);
    E --> F(Add choice text to `choiceHistory`);
    F --> G(Save updated game state to localStorage);

    subgraph AI Commentary
        H(startTransition: fetchAiCommentary) --> I(Call Server Action);
        I --> J(AI Flow generates commentary);
        J --> K{Display AI Commentary / Loading Skeleton};
    end
    
    G --> H;
    G --> L<Does choice award a badge?>;
    L -- Yes --> M(Add badge to `earnedBadges`);
    M --> N{Display Badge Earned Dialog};
    N --> O;
    L -- No --> O;

    O --> P<Random check for quiz trigger>;
    P -- Yes --> Q{Display Quiz Dialog};
    Q --> R[User completes quiz];
    R --> S(Apply bonus if correct);
    S --> T;
    P -- No --> T;

    T --> U<Does choice trigger a new Role?>;
    U -- Yes --> V<Is it the Endgame Role?>;
    V -- Yes --> W(Set `isEndGame` to true) --> X{Display End Game Dialog};
    V -- No --> Y(Change Role and reset game state);
    U -- No --> Z(Set `currentChapterKey` to next chapter);
    Z --> AA{Render new chapter content};

```

---

## 4.0 End Game & Personalized Advice Flow

This flow is triggered when the game ends, either by reaching the final chapter or by low Earth health.

```mermaid
graph TD
    A(Game End Condition Met) --> B(Set `isEndGame` to true);
    B --> C{Display End Game Dialog};
    C --> D(useEffect: fetchPersonalizedAdvice);
    D --> E(Server Action calls AI Flow with `choiceHistory`);
    
    subgraph AI Advice Flow
        F(Flow receives history) --> G(Prompt Gemini with choices);
        G --> H<AI response valid JSON?>;
        H -- Yes --> I(Return parsed title and advice);
        H -- No --> J(Log error and return fallback advice);
    end

    E --> F;
    I --> K(Set advice state in component);
    J --> K;
    K --> L{Display Personalized Advice / Loading state};

    C --> M[User clicks "Accept New Role" or "Try Again"];
    M --> N(Process `handleEndGameClose`);
    N --> O<Was it a win?>;
    O -- Yes --> P(Set role to Endgame Role and reset state);
    O -- No --> Q(Reset all progress and show Role Selection);
    
```

---

## 5.0 Ancillary Flows

These are other key flows that can be initiated by the user.

### 5.1 Policy Suggestion Tool

```mermaid
graph TD
    A[User clicks "Suggest Policy"] --> B(Start transition and show loading state);
    B --> C(Call `getPolicySuggestion` Server Action with current metrics);
    C --> D(AI Flow runs, using tool to check alerts);
    D --> E<Is suggestion successful?>;
    E -- Yes --> F(Set suggestion state with AI response);
    E -- No --> G{Display Toast with error message};
    F --> H{Display AI-suggested policy in an Alert};
```

### 5.2 View Story Timeline

```mermaid
graph TD
    A[User clicks "View Story"] --> B(Set `isChapterTimelineOpen` to true);
    B --> C{Display Chapter Timeline Dialog};
    C --> D(Render timeline based on all chapters for current role);
    D --> E(Highlight current, completed, and locked chapters);
    E --> F[User closes dialog];
    F --> G(Set `isChapterTimelineOpen` to false);
```
