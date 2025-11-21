## Steps to reproduce

1. Install dependencies
    ```sh
    bun install
    ```
2. Run dev server
    ```sh
    bun dev
    ```
3. Open http://localhost:3000
4. Click the link and see that there's no navigation

Downgrade to `next@15.6.0-canary.47` and repeat the steps above to see that the navigation happens without issues.

