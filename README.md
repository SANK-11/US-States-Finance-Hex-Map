# D3 Hex Map & Linked Line Chart — Interactive Transitions

This project visualizes **state-level U.S. statistics** using an interactive **hex map** linked with a **multi-line chart**.  
Users can explore attributes across years, animate changes, and lasso-select states to compare trends.

---

## 🧠 Overview

The page includes:
- A **control panel** for selecting attributes, year range, and playback options  
- A **hex map** for visualizing attribute values across all 50 U.S. states  
- A **linked line chart** showing time trends for selected states

All interactions, joins, and updates are handled using **D3.js (version 7)** transitions.

---

## ⚙️ Features

### 🧭 Control Panel
Includes the following user inputs:
- **Attribute Selector** — choose which dataset attribute to visualize.
- **Attribute Scale Mode** — toggle whether scaling uses values for the selected year or all years.
- **Year Selector** — slider or numeric input to select a year (1992–2019).
- **Play/Pause Button** — animates data through the years and updates charts dynamically.

All controls are linked to both the hex map and line chart for real-time updates.

---

## 🗺️ Hex Map Visualization

The hex map represents U.S. states in an approximate geographic layout (using hexes or other shapes).  
Each hex is colored based on the selected attribute using a **sequential color scale**.

### 🔹 Encodings
- **Shape:** Hexagon (or square/circle if preferred)
- **Color:** Sequential color scale mapping to the attribute’s min/max values
- **Scale Mode:**
  - *Year-based:* Scale adjusts dynamically for the selected year
  - *Global:* Scale is fixed across all years
- **Color Legend:** Updates automatically when scale or attribute changes

### 🔹 Interactions
- Changing the **attribute** triggers smooth color transitions across states.
- Adjusting **year** updates the hex map with an animated transition.
- Clicking **Play** cycles through years with continuous updates.
- Drawing a **lasso selection** around states highlights them and sends data to the line chart.
- Clicking outside clears the selection.

> You can use D3's `hexbin`, `geoJSON`, or custom layouts to construct your map.  


---

## 📈 Line Chart Visualization

The line chart displays trends for the selected states (via lasso selection). Each state is one line.

### 🔹 Encodings
- **X-Axis:** Year (1992–2019)
- **Y-Axis:** Selected attribute’s values (min/max from dataset)
- **Lines:** One per selected state
- **Labels:** State names appear at the line ends
- **Vertical Year Indicator:** A background line marking the currently selected year

### 🔹 Interactions
- When new states are selected, lines appear with D3 transitions.
- Deselected states fade out and are removed.
- Updating the **attribute** smoothly transitions all line positions and labels.
- The **year indicator** moves smoothly as the year updates.

> Inspiration: [Multi-line Chart Example (Observable)](https://observablehq.com/@nikomccarty/multiline-chart-d3)

---

## 🔄 Transitions & Joins

This project heavily uses D3’s **enter-update-exit pattern** for smooth animations:
- **Enter:** Animate new states fading or drawing in.
- **Update:** Transition line positions and colors when attributes change.
- **Exit:** Fade and remove deselected states with staggered timing.
- **Axes & Legends:** Update labels and ticks smoothly.

> Example resource: [D3 In-depth: Axes & Transitions](https://www.d3indepth.com/axes/)

---
