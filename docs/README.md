# porta_audio v0.1.0

> Version 0.1.0 was built on 2/27/2026, 7:16:15 PM `1772248575148` from hash `d6b0ec8`.

Portable, convenient audio playback for Node.

&nbsp;

## How?

```
npm install --save-dev porta_audio
```

From your module app:

```
import { play } from 'porta_audio';
play('./your.mp3');
```

From your commonjs app:

```
const pa = require('porta_audio');
pa.play('./your.wav');
```

From the CLI:

```
node -e "require('porta_audio').play('example.mp3')"
```
