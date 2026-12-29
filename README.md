# PocketOops Games

Static GitHub Pages site for the root of main. Pushing main can publish the entire site, including the draft. Keep local pending approval.

## Preview

From the repository root run `python3 -m http.server 8123 --bind 127.0.0.1` and open http://127.0.0.1:8123/ in a browser. Stop with Ctrl+C. Open /404.html directly for local testing.

## Files

- index.html holds the studio home. Repeat the article in #games and create a corresponding game directory to add a title.
- games/chickenrush/index.html contains the game details and four full-frame gameplay screenshots.
- games/chickenrush/privacy/index.html contains the unpublished draft.
- assets/css/style.css and assets/js/main.js provide layout and navigation.
- assets/images/play.svg is the original studio illustration. The local WebP files use ChickenRush H42A branding and Sunrise artwork, H44A1 farm captures and Pirate level 1 and 10 captures.
- favicon.svg doubles as the studio mark.
- 404.html handles missing pages on GitHub Pages.
- .nojekyll enables static deployment.
- app-ads.txt contains the proposed Google entry.

## Before publishing

Compare app-ads.txt byte for byte with the snippet from the correct AdMob account. The confirmed audience is children and adults aged 7+. The official rating awaits the Google Play questionnaire. Verify the Google Play developer name, neutral age screen, child and unknown-age safeguards, Families SDK eligibility, identifier restrictions, COPPA and GDPR handling, SDK data flows, consent controls, retention practices and privacy wording. Approve the draft separately before publishing. Review the selected screenshots and confirm promotional copy. No store URL has been added.
