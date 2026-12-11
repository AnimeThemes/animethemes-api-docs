---
title: Filtering
---

# Filtering

---

Most queries provide some filtering arguments using the AND operator. Filters are set under the `filter` input argument.

Query example:
```graphql
query {
    animeConnection(filter: { titleLike: "%monogatari%" }) {
        nodes {
            title {
                romaji
            }
        }
    }
}
```

::: tip
Currently, there are only a few filters available. Please either open an issue or ask in our Discord server if you need a specific filter.
:::