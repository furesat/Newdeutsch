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
