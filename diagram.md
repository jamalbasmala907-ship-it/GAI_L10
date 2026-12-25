# Full Round-Trip Architecture Diagram

End-to-end request/response round trip from a user's phone through the Cloudflare Pages / Workers Static Site (`https://agent-card-basmala.jamalbasmala907.workers.dev/`) to the Chef Worker (`https://chef-kitchen-basmala.jamalbasmala907.workers.dev`) and back.

```mermaid
sequenceDiagram
    autonumber
    actor Phone as Phone
    participant Site as Pages / Workers Static Site
    participant Chef as Chef Worker

    Phone->>Site: GET https://agent-card-basmala.jamalbasmala907.workers.dev/
    Site-->>Phone: 200 OK — site/index.html (Hebrew RTL page + inline JS)

    Note over Phone: User clicks "יש בזה אגוזים?" for dish 1, 2, or 3

    Phone->>Chef: GET https://chef-kitchen-basmala.jamalbasmala907.workers.dev?dish=N
    Chef-->>Phone: 200 OK — JSON { dish, nuts, answer } + Access-Control-Allow-Origin: *

    Note over Phone: Displays only data.answer (orange/red border if nuts=true, green if false)
```
