# Industrial Calculator BYG

Offline Android engineering utility by **Momenta Innotech Private Limited**. Metallic engineering-themed interface with material density reference, weight, 35+ formula-driven profiles, carbide grades, non-overlap custom feature stack, mesh import (STL/OBJ), closed DXF LWPOLYLINE extrusion, CNC raw-stock allowance, costing, bar and rectangular plate cutting, local project records, CSV and JSON export, Android print-to-PDF.

## Install Android APK

Open **Actions → Build Android APK** in this GitHub repository. Select the most recent successful run, then download the **Industrial-Calculator-BYG-APK** artifact. Unzip and transfer `Industrial-Calculator-BYG.apk` to your Android phone, then open to install. Android may ask you to enable installation from your browser/file manager.

## Engineering formulas

All internally calculated volumes are mm³ and all densities are g/cm³. `kg = mm³ × g/cm³ ÷ 1,000,000`. Polygon input uses the shoelace formula. Header and UI diagrams are illustrative and not to scale.

## Material reference

Material densities are **indicative engineering estimates** (not certified values); carbide cobalt grades use a theoretical inverse mass-fraction mixture with WC 15.63 g/cm³ and Co 8.90 g/cm³. Actual binder, porosity and manufacturer grade cause variation. User can edit density.

## Geometry limitations

- Exact formula profiles require valid dimensions. Flange bolt holes are treated as non-overlapping holes, with no collision/bolt circle validation.
- Custom feature stack sums volumes. It **does not perform true 3D Boolean operations**. Only correct for non-overlapping additions/subtractions with cavities entirely in existing material.
- STL and OBJ compute enclosed volume **only for mesh edge-manifold** triangle sets; surface self-intersections and inconsistent face orientation are not comprehensively validated. DXF supports a single straight-segment closed LWPOLYLINE profile. STEP/IGES not implemented; these need an Open CASCADE integration. Imported files never leave the device.
- Cutting optimizer performs basic repeated straight bar cutting and uniform rectangular plate grids (0°/90°). It does not implement irregular nesting.
- PDF output uses Android print dialog / Save as PDF; XLSX is not implemented (CSV exports are provided).
- This is an installable **engineering utility v1**, not a validated industrial CAD kernel. No physical device smoke-test has been performed by the source generator.

## Development

`npm ci && npm test && npx cap add android && python3 scripts/generate_icons.py && npx cap sync android && cd android && ./gradlew assembleDebug`

The GitHub Actions workflow uses Node 22, JDK 21, Android API 36 and Capacitor 8. Debug APK is automatically signed by the Android tooling for local installation. Google Play requires a separately signed release AAB and developer registration. **Do not commit signing keys.**

## Data and privacy

Core calculations and projects are processed locally and stored in browser/WebView localStorage. No account or API is required. See [PRIVACY.md](PRIVACY.md).