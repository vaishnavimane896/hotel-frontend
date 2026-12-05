# Browser checks (Playwright, mocked API, no backend needed)
    pip install playwright && python -m playwright install chromium
    npm run build && npx vite preview --port 4173 &
    python e2e/matrix.py 375 812     # every page at that width: horizontal overflow + JS errors
    python e2e/auth.py               # route guards for anonymous / customer / owner
    python e2e/flow.py               # cart totals match the server
