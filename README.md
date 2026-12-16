# SignPost

Send a signed request. Get a signed reply.

SignPost is an asynchronous service desk for Deaf ASL users. Upload a signed video, IRIS 5 translates it to English with timed segments and VTT captions, the sender reviews and edits the text, then creates a structured request case for a clinic, landlord, repair desk, school, or public office. When the office replies in text, SignPost generates a signing avatar video of the reply while keeping the written text on screen.

## Why
Many offices only take phone calls or typed forms, and interpreters are not always available for everyday requests. Video relay and video remote interpreting exist, but they are live services. SignPost covers the async gap, the signed equivalent of leaving a clear message and getting an answer back in sign.

## Sign-Speak integration
Base https://api.sign-speak.com/v1 with a quota capped publishable key, as the docs intend for browser apps.
POST /files with purpose before file, poll GET /files/{id} until ready.
POST /sign/translations model iris.5.glance, response_format vtt, Idempotency-Key, poll GET /sign/translations/{id} for text, segments, caption_file.
POST /sign/generations model slg.3.md, input text, avatar default-female, poll GET /sign/generations/{id} for output video.

## Run
Set SIGN_SPEAK_PUBLISHABLE_KEY in the deployment environment. Serve public/index.html with api/config.js, for example on Vercel. No build step.

## Accessibility and safety
Visual status only, large targets, keyboard focus visible, plain language, original signed video stays beside the translation, sender must review and consent before a case is created, avatar reply never replaces written text. Everyday requests only, human interpreter escalation stated for medical, legal, emergency matters.

## New work
Everything in this repository was built during the IRIS 5 Hackathon submission period.
