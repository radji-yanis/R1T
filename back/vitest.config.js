import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Valeurs de test uniquement : la base « db-test » de compose.yaml
    env: {
      DATABASE_URL: 'postgres://postgres:postgres@localhost:5433/r1t_test',
      JWT_SECRET: "change_me"
    },
    setupFiles: ['./tests/setup.js'],
    restoreMocks: true, // remet les vraies fonctions après chaque test (vi.spyOn)
    fileParallelism: false, // les fichiers de test partagent la même base
  },
});