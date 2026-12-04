/* Camp Bulletin Board: the ONE place every link lives.
   Set on:false to hide a card or button completely (a group with nothing left hides too).
   An empty url with status:"soon" shows a "coming soon" card that is not clickable. */
window.BOARD_LINKS = [
  { id: "waiver", label: "Sign Your Waiver", url: "https://www.spirit.camp/waivers", on: true, note: "his ask Wed 12-02 10:29 AM in the Helm: new first item" },
  { id: "intake", label: "Intake form", url: "../intake/", on: false, note: "Drives the orange \"Didn't do your intake form yet? Do it first\" banner. OFF since Wed 12-02 (his word: everyone has done it). TEMPLATE RULE: set on:true at the first launch of any new event." },
  { id: "handbook", label: "The Handbook", url: "../", on: true },
  { id: "outfit", label: "Planning your counselor outfit", url: "../#ch-6", on: true, note: "handbook ch 6 Getting Ready (costumes)" },
  { id: "preparing", label: "Preparing for Camp", url: "https://www.spirit.camp/preparing-for-camp", on: true },
  { id: "directions", label: "Getting to camp (Google Maps)", url: "https://maps.google.com/?cid=13064938374775409867", on: true },
  { id: "rideshare", label: "Ride Share Board", url: "https://docs.google.com/spreadsheets/d/1egJca1F53KOgqsOeLGcvp9szv6iQbzwJRptdi0jIAMs/edit", on: true, note: "His call Fri 10:50 PM: keep ride board link (sheet is edit-anyone-with-link)" },
  { id: "scrapbook", label: "The Scrapbook", url: "../scrapbook/", on: true },
  { id: "scrapbook_edit", label: "Change or edit your scrapbook page", url: "../scrapbook-edit/", on: false, note: "card #71; ships in the same PR as site/scrapbook-edit/" },
  { id: "presentations", label: "Presentations", url: "presentations.html", on: true, note: "his ask Thu 12-03 2:57 PM in the Helm: tile + page (bulletin/presentations.html)" },
  { id: "pres_up_catalyst", label: "Upload your Catalyst slides", url: "https://drive.google.com/drive/folders/1S7Cdg20lWuQhY3xIqwcskyKHeST7knEA", on: true },
  { id: "pres_up_commons", label: "Upload your Community Commons slides", url: "https://drive.google.com/drive/folders/1Q-btUzOtpEuGrMcZ11b223byqCX3e58S", on: true },
  { id: "photo_album", label: "Camp photo album", url: "https://drive.google.com/drive/folders/1Dh-jx9yCZ9j6TxIml_E8-lYwrKGLCdgh", on: true, note: "his Drive folder \"December 2026 Gathering Photos\", sent Thu 12-03; anyone with the link can add photos" },
  { id: "whatsapp", label: "WhatsApp group", url: "https://chat.whatsapp.com/KtwRNoK39EFADwi5mHOu4w", on: true, note: "His call Fri 10:52 PM: keep (page shared with guests only; anyone with the URL can join)" },
  { id: "email", label: "Email the camp", url: "mailto:spiritcampevents@gmail.com", on: true },
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/spiritcamp_/", on: true },
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/spirit.camp.retreat", on: true },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/spirit-camp", on: false, note: "unconfirmed" },
  { id: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@spiritcamp", on: true },
  { id: "review_google", label: "Review on Google", url: "https://www.google.com/search?q=Spirit+Camp+Retreat+Center+Little+River#lrd=0x8081ac8edd1bfd41:0xb54ffc3b18db8ccb,3", on: true },
  { id: "review_tripadvisor", label: "Review on Tripadvisor", url: "https://www.tripadvisor.com/UserReviewEdit-g32632-d25566491", on: true },
  { id: "review_yelp", label: "Review on Yelp", url: "https://www.yelp.com/biz/spirit-camp-retreat-center-little-river-2", on: true }
];
