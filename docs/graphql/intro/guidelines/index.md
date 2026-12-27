---
title: API Guidelines
---

# API Guidelines

### Can I use AnimeThemes.moe for my own project?

You cannot use AnimeThemes.moe for competitive or commercial services, except to generate revenue solely to cover server hosting costs. The moderation team reserves the right to deny or rescind permission for your project at any time. The moderation team will not be providing you support or making special accommodations to aid in your development effort. Additionally, this platform is not the place to discuss your development effort. Please message the moderation team if you have any concerns about the standing of your project.

### Can I host audios and videos myself?

Yes, it's actually preferred over using our hosting services. We allow streaming from our servers as long as traffic remains low, but we ask that you switch to hosting your own files as demand increases. We do not have a specific bandwidth threshold at the moment, so we leave that decision to your judgment.

### Can I keep a copy of the database?

No, you cannot keep a copy of the database. Use caches with a TTL of a few days or weeks. Do **not** spam the API with requests to initially populate your database. Instead, fetch only the data you need on demand when the corresponding cache entry is missing or has expired.

::: warning
If you want to mass download hundreds of anime openings or endings, use the torrents.
:::