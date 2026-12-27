SKYCOINS CRASH GAME — STARTER PROJECT
====================================

यह आपका editable starter source project है। इसमें virtual coins वाला Crash-game style demo,
demo player login, balance, round history और admin overview endpoint शामिल है।

चलाने के लिए:
1) कंप्यूटर पर Node.js (LTS) इंस्टॉल करें।
2) इस project folder में terminal खोलें।
3) चलाएँ: npm install
4) Admin key सेट करें:
   Windows PowerShell: $env:ADMIN_KEY="अपनी-लंबी-गुप्त-key"
   macOS/Linux: export ADMIN_KEY="अपनी-लंबी-गुप्त-key"
5) चलाएँ: npm start
6) Browser में खोलें: http://localhost:3000

महत्वपूर्ण:
- यह शुरुआती prototype है, production-ready या audited नहीं।
- Player data अभी server memory में है; server restart पर reset हो सकता है।
- Login केवल demo name है, password/OTP authentication नहीं।
- Admin key को किसी के साथ साझा न करें और default key बदलें।
- Real money betting, deposits, withdrawals या cash prizes शामिल नहीं हैं।
- इसे public internet पर launch करने से पहले secure database, proper auth, HTTPS,
  server-authoritative game logic, abuse protection, privacy policy, backups और security review चाहिए।
- पैसे लगाकर खेलने/कैश जीतने वाले games पर भारत में लागू कानूनों और नियमों की सलाह लें।
