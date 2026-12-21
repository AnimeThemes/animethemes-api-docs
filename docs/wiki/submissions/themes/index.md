---
title: Themes
---

# Themes

---

To add a *Theme* you need to click on *Add Theme*, then input the requested information.

Themes are differentiated by the name of the song, song staff or different groups. While different entries have visual changes or different audio.

* Sometimes we get OP as ED in the first episode, we should replace it when we get an OP's own credits.
* If an OP is used at the end of the episode and it is **longer** than its own length and/or plays a **different** part of the song, it should be a new ED. Otherwise, the OP theme is used.
* There are particular cases that require replacement or are ignored, ask the staff.

## General

### Type

Is this an OP or an ED or an Insert Song? Themes playing at the start are considered OP while themes playing at the end are considered EDs. There must be at least one credit while the song is playing.

### Sequence

Numeric ordering of theme. If only one theme of this type exists for the show, this can be left blank.

### Slug

The slug is the URL-friendly version of the theme name. This field is automatically generated from the theme name.

### Group

The group is to differentiate dubbed versions, exclusive versions, theatrical versions, broadcast versions, etc.

## Staff

On the staff tab, attach the artists for the theme following the [Theme Staff Spreadsheet](https://docs.google.com/spreadsheets/d/1HkW1LxkBf_DTrysOW8lQufICVjY-OmwA/edit?gid=1077073372). Note: This is under construction.

## Song

On the song tab, create it if not exists.

* Romaji Title: The romanization of the original title following the [Title Formatting](/wiki/submissions/title-formatting/).
* Native Title: The original title in which the song is credited.

Add the [staff](/wiki/submissions/song-staff/) to the song.

## Entries

On the entries tab, fill in the information following the guidelines under the text boxes. If there is more than one version, add more versions.

### Version

The Version number of the Theme.

* Changes in the storyboard that are raw scenes from the episodes are ignored (e.g Lycoris Recoil ED).

### Episodes

The range(s) of episodes that the theme entry is used. Can be left blank if used for all episodes or if there are not episodes as with movies. Ex: "1-", "1-11", "1-2, 10, 12".

### NSFW

Does the entry include Not Safe For Work content? Set at your discretion. There will not be rigid guidelines to define when this property should be set.

### Spoiler

Does the entry include content that spoils the show? You may also include up to which episode is spoiled in Notes (Ex: Ep 6 spoilers).

### Notes

Any additional information not included in other fields that may be useful. An example is the changes and their timestamps of its own version.

## Videos

::: warning
Managing videos, scripts and audios are limited to Administrators and Encoders.
:::

Last step is to upload a *Video* to this *Entry*. Just click on the video icon in the top right and follow the prompts.

* Priority to videos without overlay or as little as possible.
* We avoid RC versions when possible.

### Overlap

The degree to which the sequence and episode content overlap. None: No overlap. Transition: partial overlap. Over: full overlap.

### Source

Where did this video come from?

### NC

Set if this video is creditless.

### Subbed

Set if this video has subtitles of dialogue.

### Lyrics

Set if this video is an uncensored version of a censored sequence.

### Audio

* Create audio: Determines whether audio should be extracted.

* Derive source video from other entries: If checked, use the source Video to backfill Audio. If No, use this Video to backfill Audio. Yes should be used in most cases. No is useful for outlier videos where we may want an additional Audio to represent the song like a second verse or an SFX version.

* Overwrite existing audio: If checked, the Audio will be extracted from the Video even if the Audio already exists. If No, the Audio will only be extracted from the Video if the Audio doesn't exist. No should be used in most cases. It is useful if we are replacing Audio for a Video.

* Replace related audio: If checked, the engine will search a related audio to move and replace the content. Yes should be used only when uploading a BD version of an uploaded WEB version, so the extracted audio will use the same model.

### Script

The encoding commands used to create the video.