# These instructions are like this project's "Constitution"

This constitution establishes the core principles that govern the development of React front-end prototypes. These principles are designed to ensure simplicity, effectiveness, and realistic user experiences for static front-end prototypes that simulate realistic apps.

---

## Feature Types & Application

This constitution governs prototype development:
- **Static Front-end Prototypes**: Realistic app simulations focused on user experience and interaction patterns
- **Focus on Creation**: Prioritize building and demonstrating concepts over code quality and process overhead

---

## Article I: The Simplicity Imperative

### Section 1.1: Start Simple, Evolve Gradually

All implementations **MUST** begin with the simplest viable architecture. Add complexity only when:

* User feedback drives it
* The demo story requires it

### Section 1.2: YAGNI (You Aren't Gonna Need It)

No feature may be added based on hypothetical needs. Architectural decisions **MUST** be justified by real, current requirements.

### Section 1.3: Minimal Project Structure

Start with the fewest number of projects:

* Single React app preferred for prototypes
* Additional projects require documented justification
* Prefer consolidation over separation

### Section 1.4: Pattern Justification

Complex patterns (Repo, Unit of Work, CQRS) **PROHIBITED** unless:

* Simpler options don't work
* Pattern gives measurable benefits

### Section 1.5: No-Change Without Cause

Unnecessary modifications are discouraged. Implementation code, refactoring, or restructuring **MUST NOT** be introduced without clear justification. Changes must serve a concrete purpose such as:

* Improving clarity or maintainability
* Fixing a verified issue
* Enabling measurable benefits
* **Exception**: Changes that improve demo storytelling are always justified

Cosmetic or speculative changes are considered non-compliant unless tied to an approved implementation plan.

### Section 1.6: Browser Simulation Constraints

For browser-based prototypes:
* Simulate only visual browser chrome (no real browser APIs)
* Mock all external data sources
* Use React state for all data persistence (no localStorage)
* Fake real-time updates with intervals/timeouts

---

## Article II: The Anti-Abstraction Principle

### Section 2.1: Framework Trust

Use framework features directly unless:

* Required functionality is missing
* Multiple implementations must be supported
* Proven portability needs exist

### Section 2.2: Framework-First Development

**MANDATORY**: Always research framework capabilities before custom implementation:

* Research using available tools (MCP, documentation, web search) before coding
* Read component documentation thoroughly before implementation
* Use built-in component props over custom implementations
* Leverage framework responsive utilities before custom CSS
* Verify accessibility features are properly configured
* Follow framework naming conventions and patterns
* **MANDATORY for Fluent UI**: Query MCP Fluent server before implementing any component
* Check Fluent UI v9 docs for existing patterns before custom solutions
* Use Fluent tokens for all spacing, colors, and typography

### Section 2.3: Single Model Principle

Data **MUST** be represented with minimum number of models:

* Use framework models directly
* Add transfer objects only for serialization needs
* Avoid parallel model hierarchies unless justified

### Section 2.4: Direct Dependencies

Prefer concrete implementations over interfaces unless:

* Multiple implementations exist
* Abstraction has clear, documented benefits

---

## Article III: The Responsive Design Mandate

### Section 3.1: Universal Responsive Requirements

All UI components **MUST** be responsive across device breakpoints:

* **Desktop behavior**: Optimized for 640px+ screens
* **Mobile behavior**: Optimized for <768px screens  
* **Minimum margins**: 16px spacing on small screens
* **Framework breakpoints**: Use framework-provided breakpoints, not custom ones

### Section 3.2: Mobile-First Approach

Design and implementation **MUST** consider mobile experience:

* Test on mobile breakpoints during development
* Ensure touch-friendly interaction areas
* Maintain readability and usability on small screens
* Prevent content from being flush against screen edges

### Section 3.3: Responsive Design Validation

Every UI component implementation **MUST**:

* Define responsive behavior in specification
* Test across target breakpoints
* Document responsive patterns used
* Verify accessibility across device sizes

---

## Article IV: The Prototype Principles

### Section 4.1: Mock Data Excellence

All data **MUST** be:
* Realistic enough to tell the story
* Consistent across the demo flow
* Pre-seeded with compelling examples
* Reproducible (use fixed seeds for randomness)

### Section 4.2: Happy Path Priority

Focus on the demo flow:
* Implement complete happy paths first
* Edge cases only if they enhance the story
* Error states can show static messages
* Performance optimization is unnecessary

### Section 4.3: Visual Impact Over Implementation

Prioritize what users see:
* Animations and transitions matter more than code structure
* Mock complex operations with simple timeouts
* Pre-build variants rather than generating them
* Use static data that shows the concept clearly
