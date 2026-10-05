# Azure Pronunciation Assessment

Newdeutsch uses the existing Azure Speech resource for real pronunciation scoring.

## Server configuration

Required server-only environment variables:

- `MIC1`: Azure Speech key 1
- `MIC2`: optional fallback key 2
- `REGION`: Speech resource region, for example `westeurope`
- `ENDPUNKT`: optional existing Azure endpoint used as a region fallback

Do not expose Speech keys as `VITE_*` variables.

If `/api/tts` already works through Azure with the variables above, no new Azure key is normally required.

## Flow

1. The lesson captures microphone audio in the browser.
2. Audio is converted locally to 16 kHz mono PCM WAV.
3. The WAV is sent only to `/api/pronunciation`.
4. The server calls Azure Speech short-audio REST with a `Pronunciation-Assessment` header.
5. The browser receives normalized scores only.

The endpoint requests:

- `GradingSystem: HundredMark`
- `Granularity: Phoneme`
- `Dimension: Comprehensive`
- `EnableMiscue: true`
- language `de-DE`

Audio is not persisted by this feature.

## UI behavior

Speaking lesson phrases prefer Azure real-audio assessment and show:

- pronunciation score
- accuracy
- fluency
- completeness
- weak words
- phoneme-level scores for weak words

If real assessment cannot start, the existing Web Speech / native recognition text-match scorer remains available as fallback.


## Platform behavior

| Platform | Real Azure score | Notes |
| --- | --- | --- |
| Android Chrome / installed PWA | Yes | Uses secure `getUserMedia` + WebAudio capture. Browser microphone permission is required. |
| Windows Chrome / Edge / Firefox | Yes | Uses the system default input device. If the microphone is busy or blocked, the UI shows a specific error. |
| macOS Chrome / Edge / Firefox | Yes | Same web capture path as Windows. |
| iPhone/iPad Safari | Yes | Uses the same PCM capture path when secure microphone access is available. |
| Capacitor iOS shell | Yes | Remote HTTPS page uses the same capture path; native speech recognition remains available as fallback. |

Recording stops automatically after speech followed by about 0.9 s of silence, or at the hard safety limit. The microphone button remains manually stoppable.

If Azure/server scoring fails during a session, the app marks the cloud scorer unavailable for that lesson row and the next attempt falls back to the existing device/Web Speech recognition scorer.

### Native Android shell

The current repository ships an iOS Capacitor shell and a web/PWA build. Android Chrome/PWA needs no native project. If a native Android Capacitor shell is added later, add `android.permission.RECORD_AUDIO` to the Android manifest because the speech-recognition plugin requires microphone permission on Android.
