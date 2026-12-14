---
title: Troubleshooting
next: false
---

# Troubleshooting

## Packed B-frames in AVI video

### Description

"[Video uses a non-standard and wasteful way to store B-frames ('packed B-frames'). Consider using the mpeg4_unpack_bframes bitstream filter without encoding but stream copy to fix it.](https://pub-92474f7785774e91a790e086dfa6b2ef.r2.dev/document/UqcPaw0FYIi6a9omjCgvQA9UCKuEnsbuB91cNJnj.png)"

This message indicates a source file that uses DivX-style packed B-frames. Packed bitstream isn't standard MPEG-4 and was used as a workaround for issues with the Video for Windows platform.

Unaddressed, there may be potential accuracy issues with fast seek and audio-visual syncing.

### Solution

Execute the following with the source file as the input. Use the output as the source for the encode.

```powershell
ffmpeg -i "input.avi" -codec copy -bsf:v "mpeg4_unpack_bframes" output.avi
```
### Resources

* [mpeg4_unpack_bframes](https://ffmpeg.org/ffmpeg-bitstream-filters.html)