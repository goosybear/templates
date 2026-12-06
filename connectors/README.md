# Connectors

A connector teaches Goosy Bear to reach a service it does not reach on its own: its address, how it signs in, and the actions it offers. Once one is here, nobody has to wire up that service from scratch again.

Each folder here is one connector:

```
connectors/<name>/
├── goosy-template.json     what it is and what it needs
└── connector.json          the connector itself
```

A connector names how it signs in; it never carries a key. When you take one, its address is filled in and Goosy Bear asks for your own key to finish connecting it.

**Share one:** open your connector in Goosy Bear and choose **Share**. See [CONTRIBUTING](../CONTRIBUTING.md).
