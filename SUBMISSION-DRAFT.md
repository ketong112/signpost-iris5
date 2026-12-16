# IRIS 5 submission draft, approval required before submit

Project name: SignPost
One line pitch: Send a signed request, get a signed reply, an async service desk for Deaf ASL users.
Description: Many clinics, landlords, repair desks, and offices only take phone calls or typed forms, and an interpreter is not always available for an everyday request. SignPost lets a Deaf person upload an ASL video, see the IRIS 5 English translation with timed segments, correct it, and create a structured request case. When the office replies in text, SignPost turns the reply into a signing avatar video while keeping the written text visible. Built for Deaf and hard of hearing people who sign ASL and need everyday services without a live call.
Which parts are new: Everything. The whole prototype was built during the submission period.
Working prototype: LIVE_URL_PENDING
Demo video: VIDEO_URL_PENDING, 3 minutes or less, YouTube or Vimeo public or unlisted.
Integration: Browser app calls https://api.sign-speak.com/v1 with a quota capped publishable key. POST /files purpose before file, poll file ready, POST /sign/translations model iris.5.glance with response_format vtt and Idempotency-Key, poll for text, timed segments, caption_file. Reply path POST /sign/generations model slg.3.md avatar default-female, poll for output video. Sender review and consent gate sits between translation and case creation.
Technical verification: REPO_URL_PENDING
Feedback: PENDING after real API use.
