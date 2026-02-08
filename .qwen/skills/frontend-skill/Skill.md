---
name: frontend-skill
description: Build frontend pages and reusable components with clean layout structure and consistent styling.
---

# Frontend Skill

## Instructions

1. **Page Construction**
   - Define clear page structure and hierarchy
   - Separate layout from content
   - Ensure pages are responsive across screen sizes
   - Follow routing conventions of the framework in use

2. **Component Design**
   - Build reusable, composable components
   - Keep components small and single-purpose
   - Pass data through well-defined props
   - Avoid duplicated UI logic

3. **Layout and Styling**
   - Implement consistent spacing, typography, and alignment
   - Use layout systems (flexbox, grid) appropriately
   - Maintain visual consistency across pages
   - Support mobile-first responsive design

4. **State and Interaction**
   - Manage UI state predictably
   - Handle user interactions cleanly
   - Provide visual feedback for user actions
   - Avoid unnecessary re-renders

5. **Accessibility and Usability**
   - Use semantic HTML elements
   - Ensure readable contrast and font sizes
   - Support keyboard navigation where applicable
   - Follow basic accessibility standards

## Best Practices
- Prefer composition over large components
- Keep styling consistent and centralized
- Use clear naming conventions for components and styles
- Optimize for readability before visual complexity
- Design layouts that can evolve without breaking

## Example Structure (Conceptual)

```jsx
<PageLayout>
  <Header />
  <MainContent>
    <FeatureCard />
    <FeatureCard />
  </MainContent>
  <Footer />
</PageLayout>
