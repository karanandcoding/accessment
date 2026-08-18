# Architectural & Engineering Decisions — QuickPick

### 1. Why this ingestion strategy over the obvious alternative you rejected?
For this frontend engineering challenge, the primary objective was to communicate the core product value (*"Discover nearby stores → Browse products → Add to cart → Order locally"*) and evoke an immediate **"I want to try this"** reaction within the first 3 seconds.

The obvious alternative was building a full-stack monolith with backend API endpoints, PostgreSQL database, authentication (JWT/OAuth), and placeholder CRUD operations. I rejected this alternative because a shallow full-stack prototype divides effort across boilerplate database schemas and mock auth controllers without delivering a polished, high-converting product experience. Instead, I chose a **rich client-side architecture** centered on an interactive product visualization and real-time reactive state (`CartContext`). This strategy delivers a high-fidelity Product Hunt / Linear–grade landing experience with authentic micro-interactions while remaining completely honest about using structured demonstration data.

---

### 2. One trade-off made under the time limit, and what you would do with a real week.
* **The Trade-off**: Prioritizing design fidelity, layout responsiveness (tested from 390px mobile to 1440px desktop), micro-interactions (add-to-cart state transitions, real-time cart drawer updates, simulated local checkout), and honest product messaging over server-side infrastructure, persistence, live payment integrations, and geolocation APIs.
* **With a Real Week, I Would Implement**:
  1. **Live Merchant Inventory WebSockets**: Real-time push updates for store stock levels and active open/closed status.
  2. **Interactive Mapbox / OpenStreetMap Integration**: Dynamic geofenced store radius visualizations showing actual bike/courier delivery route contours.
  3. **Merchant Onboarding Portal**: A dedicated lightweight tablet-friendly dashboard for local shopkeepers to manage daily stock and dispatch drivers.
  4. **PWA & Offline Service Worker**: Offline catalog caching with background sync for low-connectivity neighborhood environments.
  5. **Automated Testing Suite**: End-to-end Cypress/Playwright user journey testing and visual regression snapshots.

---

### 3. Where did you use AI tools, and what did you personally verify or change afterward?
* **AI Tool Usage**: AI was utilized as an assistive pair-programming tool for initial UI layout scaffolding, CSS animation brainstorming, icon selection, and structuring boilerplate components.
* **What I Personally Verified, Tested, and Modified**:
  - **Content Honesty & Tone**: Audited and rewrote all copy to eliminate any unsubstantiated claims or fake metrics (e.g., converting "Verified neighborhood stores" to "Demo neighborhood stores", adding explicit demonstration labels to mockups, and updating the footer to avoid presenting a fictitious corporate entity).
  - **Responsive Layout & Overflow**: Manually inspected CSS grid/flex constraints across mobile (390px), tablet (768px), and desktop (1440px) viewports to guarantee zero horizontal scrolling.
  - **Micro-Interaction Tuning**: Adjusted the Add-to-Cart spring animation, cart badge scale-pop duration, and cart drawer transition curves to ensure calm, purposeful motion rather than distracting effects.
  - **Code Quality & Build Integrity**: Removed unused imports/dependencies, configured Tailwind CSS v4 `@theme` directives, and validated the production build (`npm run build`).
