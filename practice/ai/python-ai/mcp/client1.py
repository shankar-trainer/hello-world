import asyncio
import sys

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

server_params = StdioServerParameters(
    command=sys.executable,
    args=[
        # r"F:\ishaan\2026\ai\python-ai\mcp\server.py"
        r"server.py"
    ],
)

async def main():
    async with stdio_client(server_params) as (read, write):
        async with ClientSession(read, write) as session:

            await session.initialize()

            print("Connected to MCP Server!")

            tools = await session.list_tools()

            print("\nAvailable Tools:")
            for tool in tools.tools:
                print(f"- {tool.name}: {tool.description}")

            result = await session.call_tool(
                "add",
                arguments={"a": 10, "b": 20}
            )
            print("\nAdd Tool Result:")
            print(result.content)

            result = await session.call_tool(
                "greet",
                arguments={"name": "Rahul"}
            )
            print("\nGreet Tool Result:")
            print(result.content)

if __name__ == "__main__":
    asyncio.run(main())

