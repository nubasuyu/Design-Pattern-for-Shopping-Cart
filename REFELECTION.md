Shopping Cart Refactoring: Reflection Report

A Challenges During Refactor

1. State Management: In the procedural version, the `cart` array was global, making it easy to accidentally modify from anywhere. Encapsulating it in the Module pattern required rethinking how data flows through the system.

2. Return Values: Procedural functions printed directly to console. The refactored version returns structured objects, which is more flexible but required updating all call sites.

3. Error Handling: Adding validation (e.g., negative quantities) was an afterthought in procedural code. The Module pattern encouraged designing a consistent error-response structure upfront.

B How the Design Pattern Improved the Code

1.  Encapsulation: Private state (`cart`) cannot be modified externally, preventing bugs from accidental mutations.

2.  Testability: Functions return predictable objects instead of side-effecting console output, making unit tests straightforward.

3.  Maintainability: Adding new features (e.g., discounts, item categories) only requires changes inside the module, not throughout the codebase.

4.  Reusability: The Module can be imported into multiple files or projects without namespace collisions.

5.  Clear API: The public interface (`addItem`, `viewCart`, etc.) documents exactly how to interact with the cart.

C When to Choose Design Patterns Over Procedural Code

I would choose a design pattern when:
- The application grows beyond a simple script (multiple files, team collaboration)
- State management becomes complex or error-prone
- Code needs to be tested, reused, or extended frequently
- Multiple developers need clear contracts (APIs) between components

Procedural code remains appropriate for:
- Quick prototypes or one-off scripts
- Simple, linear workflows with minimal state
- Learning exercises where the focus is on logic, not architecture

