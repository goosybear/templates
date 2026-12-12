---
name: build-a-connector-template
description: Build or update a connector template (kind connector) - the address and sign-in method of an outside API or MCP server, never its key. Use when asked to make, template or save a connector, an API connection, an OpenAPI description or an MCP server link as a template.
---

Read `build-a-template` and spec sections 1 to 3 first. A connector package is `goosy-template.json` and `connector.json`. The kind is built: Import accepts it today.

## Steps

1. Decide `kind`: `mcp` for an MCP server, `openapi` for a REST API with an OpenAPI description.
2. Fill every field of `connector.json`; use `null` for a field with no value, never leave one out.
   - `endpoint_url`: where calls go.
   - `spec_url`: for `openapi`, the public link to the API description, which must be a link: a description uploaded to Goosy Bear cannot travel. `null` for `mcp`.
   - `spec_operation_ids`: the operations this template allows, by name, or `null` for all. Allow only what the client's job needs.
   - `auth_mode`: `none`, `api_key`, `bearer`, `oauth2_authorization_code`, `oauth2_client_credentials` or `mcp_oauth`.
   - `auth_header_name`: the header an `api_key` rides in, otherwise `null`.
   - `docs_url`, `docs_llms_url`: where the vendor documents the API and its `llms.txt`, or `null`.
3. Put no key in any file. The person who deploys the template enters it in the connect sheet. A field named `api_key`, `token` or `secret` is refused.
4. Set the manifest's `needs.settings` to `["credential:<auth_mode>"]`, or `[]` for `none`.
5. Name the template for the vendor and the job (`Northwind orders`), not the client.
6. Run `check-a-template`. Done when it prints `all pass.`

## Example

`example-workspace/connectors/northwind-orders` is an OpenAPI connector that signs in with an API key. Its host is a made-up address; replace every URL with the vendor's real ones.
