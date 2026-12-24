---
description: Let an AI assistant answer questions about Glyph from these docs, through the docs' MCP server, llms.txt or Glyph's own MCP tools.
---

# Ask an AI about Glyph

These docs are written so an AI assistant can answer "how do I …" questions
about Glyph from them. Connect your assistant to the docs once, then ask in
your own words, for example *"How do I change where Glyph saves downloads?"*
or *"Which key starts zen mode, and can I change it?"*.

## The docs MCP server

The docs have their own [Model Context Protocol](https://modelcontextprotocol.io)
server. It is public: no account, no key, nothing to install.

```
https://docs.glyph.my/mcp
```

| Tool | Does |
| --- | --- |
| `search_docs` | finds the sections that match a question or a few keywords; returns a snippet, the address and a path for `read_doc` |
| `read_doc` | reads one page, or one section of it, as Markdown |
| `list_docs` | lists every page with a one-line description |
| `lookup_error` | looks up one or more Glyph error codes (e.g. `GX-PLAY-012` or `gx-sync-003`) with cause, fix and docs link |
| `search_errors` | searches Glyph's error codes by symptom, keywords or area |
| `list_error_areas` | lists all 22 error code areas (including `BRW` for Glyph Browser) or every code inside one area |

The server reads the same pages as this site, so answers follow the docs within
about a minute of a change. Every Glyph server offers it too, at `/docs/mcp`.

{% tabs %}
{% tab title="Claude Code" %}
```bash
claude mcp add --transport http glyph-docs https://docs.glyph.my/mcp
```
{% endtab %}

{% tab title="Claude (app and web)" %}
**Settings › Connectors › Add custom connector**, name it *Glyph docs* and
enter `https://docs.glyph.my/mcp`.
{% endtab %}

{% tab title="VS Code" %}
In `.vscode/mcp.json`:

```json
{
  "servers": {
    "glyph-docs": { "type": "http", "url": "https://docs.glyph.my/mcp" }
  }
}
```
{% endtab %}

{% tab title="Cursor and others" %}
In the `mcpServers` section of the assistant's MCP configuration:

```json
{
  "mcpServers": {
    "glyph-docs": { "url": "https://docs.glyph.my/mcp" }
  }
}
```
{% endtab %}
{% endtabs %}

## The error codes MCP server

If an assistant only needs error-code lookups (for support bots or diagnostics),
[errors.glyph.my](https://errors.glyph.my) exposes its own public, zero-auth MCP server:

```
https://errors.glyph.my/mcp
```

Every Glyph server also exposes it at `/errors/mcp`. It serves `lookup_error`,
`search_errors` and `list_error_areas` directly from the compiled catalog with
no external requests. Neither `docs.glyph.my` nor `errors.glyph.my` advertises
account OAuth metadata, so MCP clients connect with zero authentication.

## Inside Glyph's own MCP server

If you already let an assistant [control Glyph](../using-glyph/ai-assistants.md),
it has five built-in reference tools: `docs_search`, `docs_read`, `error_lookup`,
`error_search` and `plugin_api_search` (for making plugins). They are always
available, also when the assistant may not touch
playback or playlists, because they read nothing of yours. So the assistant
that plays your music can also explain a setting or any `gx-...` error code.

## Without MCP

Any assistant that can read web pages can use these:

| Address | Contains |
| --- | --- |
| `https://docs.glyph.my/llms.txt` | every docs page with its description ([llmstxt.org](https://llmstxt.org)) |
| `https://docs.glyph.my/llms-full.txt` | all docs pages in one Markdown file |
| `https://docs.glyph.my/<page>.md` | one docs page as Markdown, e.g. `/using-glyph/local-files.md` |
| `https://errors.glyph.my/llms.txt` | error code directory index and area links ([llmstxt.org](https://llmstxt.org)) |
| `https://errors.glyph.my/llms-full.txt` | every `GX-AREA-NNN` error code in one Markdown file |
| `https://errors.glyph.my/errors.json` | complete structured JSON catalog (CORS enabled) |
| `https://errors.glyph.my/<code-lowercase>.md` | one error code as Markdown (or `.json`, or via `Accept: text/markdown` / `application/json`), e.g. `/gx-play-012.md` |
| `https://errors.glyph.my/area/<area>.md` | all error codes in one area as Markdown (or `.json`), e.g. `/area/play.md` |

## Where things are

The [settings reference](../using-glyph/settings-reference.md) lists every
settings page, tab and option, and [Keyboard shortcuts](keyboard-shortcuts.md)
every key. Most "where is …" questions are answered there.
