/**
 * Tacloban Transparency Portal — standalone budget portal for Tacloban City, Leyte.
 * Scope: the Tacloban City District Engineering Office ledger (every DPWH line
 * listed under it), plus every line in the four programs whose title names
 * Tacloban in Region VIII (Central Office projects, farm-to-market roads,
 * health facilities, irrigation). The word "Tacloban" names no other place,
 * so the place query needs no narrower term. See examples/city.config.ts.
 */
import { defineConfig } from './src/config';

export default defineConfig({
  id: 'tacloban-city',
  kind: 'city',
  name: 'Tacloban City',
  shortName: 'Tacloban',
  operator: { name: 'Rodney Estrada', url: 'https://github.com/rodneyestrada-dev' },
  siteUrl: 'https://rodneyestrada-dev.github.io/tacloban-transparency-portal/',
  scope: {
    offices: ['Tacloban City District Engineering Office'],
    places: [{ label: 'Tacloban', region: 'VIII' }],
    districts: ['leg:leyte:1st'],
    exclude: [],
  },
  reporting: { enabled: false },
});
