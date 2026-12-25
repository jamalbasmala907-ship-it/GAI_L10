import os
from mcp.server.fastmcp import FastMCP
from mcp.server.transport_security import TransportSecuritySettings
from mcp.types import ToolAnnotations

FIRST_NAME = "Jamal"

tunnel_host = os.environ.get("TUNNEL_HOST", "").strip()
if tunnel_host:
    transport_security = TransportSecuritySettings(
        enable_dns_rebinding_protection=True,
        allowed_hosts=[
            "127.0.0.1:*",
            "localhost:*",
            "[::1]:*",
            tunnel_host,
            f"{tunnel_host}:*",
        ],
    )
else:
    # Allow requests arriving via any tunnel Host header (e.g. trycloudflare, ngrok)
    transport_security = TransportSecuritySettings(
        enable_dns_rebinding_protection=False
    )

mcp = FastMCP(
    "demo server",
    host="127.0.0.1",
    port=8000,
    streamable_http_path="/mcp",
    transport_security=transport_security,
)

READ_ONLY = ToolAnnotations(
    readOnlyHint=True,
    destructiveHint=False,
    idempotentHint=True,
    openWorldHint=False,
)


@mcp.tool(annotations=READ_ONLY)
def identify() -> dict[str, str]:
    """Return the owner's first name and server label."""
    print("[tool] identify()", flush=True)
    return {"name": FIRST_NAME, "server": "demo server"}


@mcp.tool(annotations=READ_ONLY)
def get_reading_list() -> list[str]:
    """Return 3 made-up book titles."""
    print("[tool] get_reading_list()", flush=True)
    return [
        "The Clockwork Cartographer",
        "Algorithms of the Midnight Train",
        "Notes from a Parallel Library",
    ]


if __name__ == "__main__":
    mcp.run(transport="streamable-http")
