# Generate Implementation Plan

This prompt creates an implementation plan after the feature spec is approved.

## Process

1. **Check Current Feature**
   - Get current branch name
   - If no spec exists, stop and inform user

2. **Read Feature Spec**
   Extract from the spec:
   - What needs to be built (not how)

3. **Create Implementation Plan**
   Create `/specs/[branch-name]/implementation-plan.md` with:
   - Implementation phases

4. **Follow Constitution**
   Ensure the plan:
   - Focuses on mock data and happy paths (Article IV)

5. **Confirm Creation**
   Report back:
   - Ready to build when user approves

## Remember
- The spec defines WHAT and WHY
- The implementation plan defines HOW
- Keep it simple - this is for prototypes, not production
- Follow the constitution's principles
