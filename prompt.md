Build a complete, self-contained interactive 3D voxel diorama web experience in a single HTML file (using Three.js and procedural Web Audio API) titled "Voxel Ship in a Bottle". Save the output to a html file.

### 1. Voxel Art Style & Core 3D Scene
- **Cohesive Voxel Aesthetic**: Craft the ship, ocean waves, clouds, rain, cork stopper, brass gimbal stand, and surrounding desk props out of crisp, richly shaded cubic voxels (using `InstancedMesh` or merged voxel geometries for smooth 60 FPS performance).
- **The Bottle**: A sleek horizontal vintage clear glass bottle sealed on the right with a stepped voxel cork stopper. Use realistic physical glass rendering (transmission, subtle thickness, Fresnel reflections, and crisp specular highlights) so the miniature voxel world inside stays vivid and sharp.
- **Brass Gimbal Stand**: The bottle is cradled around its middle by an antique brass voxel ring mounted on a curved gimbal arc and weighted circular base, allowing the bottle to physically rock and tip smoothly like a seesaw.
- **Miniature Voxel Sailing Ship**: Inside the bottle floats a detailed three-masted wooden voxel tall ship (dark brown hull with gold horizontal trim, red lower hull, glowing stern cabin windows, tiny red/green/amber navigation lanterns, voxel rigging, billowing cream-white layered sails with smooth motion and no clipping, and tiny red pennants at the mast tips).

### 2. Three Weather & Atmosphere Modes (Smoothly Transitionable)
Include 3 selectable atmosphere presets that smoothly interpolate lighting, sky, water color, wave energy, desk illumination, and procedural audio:
1. **Sunny**: Bright sunlit blue sky outside the window casting warm sunbeams across the desk; clear turquoise voxel ocean with gentle rolling waves and light white foam; fluffy white voxel clouds drifting inside the upper bottle with tiny circling voxel seagulls; soft lapping water and light breeze audio.
2. **Night**: Deep indigo starry sky and glowing voxel moon outside the lattice window casting cool silver rim light; calm dark navy ocean with shimmering moonlight reflections and faint glowing bioluminescent foam voxels; warm glowing ship cabin windows, mast lanterns, and flickering desk candles creating dramatic warm-vs-cool contrast; gentle nocturnal surf audio.
3. **Tempest**: Dark swirling charcoal voxel storm clouds filling the upper bottle, slanted voxel rain particles, and branching voxel lightning bolts that dramatically illuminate the clouds, sails, and glass; turbulent dark teal waves with churning white foam crests and heavy splashes; intense howling wind, rain patter, and thunderclaps synced to lightning.

### 3. Surrounding Environment (Voxel Captain's Desk)
- Place the bottle on a polished dark wooden voxel study desk with a flat voxel parchment nautical map underneath the stand.
- **Voxel Desk Props**:
  - Left side: A flickering wax candle in a brass candlestick holder (brightest in Night & Tempest), a small stack of antique red/brown books, and a brass-rimmed magnifying glass.
  - Right side: A white quill feather pen resting in a dark inkwell, a second candle on stacked books, and a brass spyglass in the foreground corner.
- **Background**: A dark wooden lattice window behind the desk whose exterior sky and directional lighting dynamically match the active weather preset (Sunny, Night, or Tempest).

### 4. Physics & Interactive Controls
- **Tip the Bottle**: Dragging either end of the bottle smoothly tilts and rocks it on its brass gimbal pivot. The voxel ocean surface must respond in real time—sloshing toward the lower end with momentum, sending splash voxels against the glass, and pitching/heaving the ship naturally while keeping it contained inside.
- **Camera Controls**: Dragging the background orbits smoothly around the bottle; scrolling zooms in close to inspect the voxel ship's deck, sails, and lanterns, or pulls back to view the full desk.
- **Interactive Sky Click**: Clicking the sky inside the bottle triggers a dynamic moment—striking a vivid voxel lightning bolt with thunder in Tempest (or a rogue lightning flash on demand), triggering a shooting star and bioluminescent wave pulse in Night, or sending a playful gust of wind through the sails and clouds in Sunny.
- **Beaufort Wind Scale Slider**: A horizontal slider labeled dynamically by wind force (e.g., "Force 0 Calm" to "Force 10 Storm"). Switching weather presets automatically moves the slider to a fitting default (e.g., Force 2 for Sunny, Force 1 for Night, Force 8 for Tempest), while allowing manual override of wave height, ship sway, and wind audio at any time.

### 5. UI Overlay & Procedural Sound
- **Typography & Layout**: Clean, minimal overlay using an elegant serif title in the top-left reading `Voxel Ship in a Bottle`.
- **Controls**:
  - Weather preset switcher (`Sunny`, `Night`, `Tempest`).
  - Beaufort Wind Scale slider.
  - `Sound on / off` toggle (Web Audio API synthesizing ocean sloshing reactive to bottle tilt speed, wind, rain, thunder, and subtle wooden ship creaks).
  - Subtle control hints (`Tip the bottle by its ends`, `Click the sky`, `Scroll to zoom`, `Press H to hide UI`) plus a lightweight collapsible panel and unobtrusive FPS / voxel count readout.