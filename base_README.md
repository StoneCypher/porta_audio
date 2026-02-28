# porta_audio v{{version}}

> Version {{version}} was built on {{built_text}} `{{built}}` from hash `{{gh_hash}}`.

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
