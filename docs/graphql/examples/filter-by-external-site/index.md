---
title: Filter by External Site
---

# Filter by External Site

---

The AnimeThemes API provides an exclusive query for one of its most common use cases.
The `filterAnimeByExternalSite` query accepts three arguments to filter anime by external resources.
An external resource may be linked to multiple anime.

## Parameters

| Name  | Type          | Description                                                                |
| :---: | :-----------: | :------------------------------------------------------------------------- |
| site  | ResourceSite! | The site enum used to filter.                                              |
| id    | [Int!]        | The ids of the anime on the external site. Required if no `link` provided. |
| link  | String        | The URL of the external resource. Required if no `id` provided.            |

## Query Example

```graphql
query ($id: [Int!]) {
    filterAnimeByExternalSite(site: ANILIST, id: $id) {
        title {
            romaji
        }
        format
        season
        year
    }
}
```

::: details
The query above will return the following JSON:
```json
{
    "data": {
        "filterAnimeByExternalSite": [
            {
                "title": {
                    "romaji": "Hibike! Euphonium 3"
                },
                "format": "TV",
                "season": "SPRING",
                "year": 2024
            }
        ]
    }
}
```
:::