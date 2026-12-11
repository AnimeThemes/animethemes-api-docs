---
title: Relationships
---

# Relationships

---

The AnimeThemes API implements relationships for most types, previously known as "allowed includes" in the JSON:API.

The many-to-many relationships apply the connections specification.

## One-to-Many

A one-to-many relationship has a list of objects that reference the related type.

```graphql
query($slug: String!) {
    anime(slug: $slug) {
        themes {
            sequence
            entries {
                version
            }
            song {
                title {
                    romaji
                }
            }
        }
    }
}
```

## Many-to-Many

Every many-to-many relationship applies connection pagination and has three top fields.

The `pageInfo` field provides pagination information.

The `nodes` field returns a list of objects that reference the related type.
Use this field if you don't care about the pivot fields of the relationship.

The `edges` field returns a list of `edge` objects.
The `edge` object always contains a `node` field that returns a singular object of the related type,
and the pivot fields of the relationship.

The following query
```graphql
query {
    anime(slug: "hibike_euphonium") {
        title {
            romaji
        }
        series {
            pageInfo { # Pagination
                hasNextPage
                hasPreviousPage
                startCursor
                endCursor
            }
            nodes { # Without pivot fields
                title {
                    romaji
                }
            }
            edges { # With pivot fields
                node {
                    title {
                        romaji
                    }
                }
                createdAt
                updatedAt
            }
        }
    }
}
```
::: details
will return the JSON:
```json
{
    "data": {
        "anime": {
            "title": {
                "romaji": "Hibike! Euphonium"
            },
            "series": {
                "pageInfo": {
                    "hasNextPage": false,
                    "hasPreviousPage": false,
                    "startCursor": "68",
                    "endCursor": "68",
                },
                "nodes": [
                    {
                        "title": {
                            "romaji": "Hibike! Euphonium"
                        }
                    }
                ],
                "edges": [
                    {
                        "node": {
                            "title": {
                                "romaji": "Hibike! Euphonium"
                            }
                        },
                        "createdAt": "2021-03-27T04:58:45.326449+00:00",
                        "updatedAt": "2021-03-27T04:58:45.326449+00:00"
                    }
                ]
            }
        }
    }
}
```
:::