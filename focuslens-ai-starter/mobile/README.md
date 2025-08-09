# AI Analyzer – Mobile (Expo)

MVP app to pick media, send note, call web API for analysis, and store "learning" locally.

## Run it
- Install Node + Expo CLI (`npm i -g expo-cli`)
- `npm install`
- `npm start`
- Open on your device with Expo Go.

## NOTE
- For MVP, this expects a publicly accessible URL (paste into the web dashboard).
- To make mobile fully self-contained, add an upload step to Supabase Storage or S3 and get a public URL before calling `/api/analyze`.
- Local "learning" is stored in AsyncStorage under `focuslens_user_model`.
