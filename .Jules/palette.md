## 2024-07-22 - Visual Focus States
**Learning:** Found that `.btn`, `a`, and `.btn.primary` lack specific keyboard focus styles. While `.skip` has `:focus`, interactive elements do not explicitly have `:focus-visible` styles which are essential for keyboard accessibility navigation.
**Action:** Add `:focus-visible` states to interactive elements (like buttons and links) to improve keyboard navigation accessibility.
