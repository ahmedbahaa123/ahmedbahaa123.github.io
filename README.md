# PocketOops Games

Static GitHub Pages site for the root of main. The owner approved the design, branding, artwork and screenshots at commit `6297cc1`. The public privacy page remains a draft pending implementation and compliance review.

## Preview

From the repository root run `python3 -m http.server 8123 --bind 127.0.0.1` and open http://127.0.0.1:8123/ in a browser. Stop with Ctrl+C. Open /404.html directly for local testing.

## Files

- index.html holds the studio home. Repeat the article in #games and create a corresponding game directory to add a title.
- games/chickenrush/index.html contains the game details and four full-frame gameplay screenshots.
- games/chickenrush/privacy/index.html contains the draft privacy policy.
- assets/css/style.css and assets/js/main.js provide layout and navigation.
- assets/images/play.svg is the original studio illustration. The local WebP files use ChickenRush H42A branding and Sunrise artwork, H44A1 farm captures and Pirate level 1 and 10 captures.
- favicon.svg doubles as the studio mark.
- 404.html handles missing pages on GitHub Pages.
- .nojekyll enables static deployment.
- app-ads.txt contains the Google seller entry verified by the owner against the AdMob dashboard.

## Owner-verified app-ads.txt

```text
google.com, pub-4653820371721677, DIRECT, f08c47fec0942fa0
```

Publishing this file does not enable ads in ChickenRush.

## Pending review before game release

ChickenRush is intended for teens and adults aged 13+. Google Play’s content rating is separate. Startup age screening is disabled and unknown age does not imply adulthood. Google Mobile Ads and UMP are inactive. Verify packaged Android traffic, eligibility, teen and unknown-age protections, consent controls and data practices before activating any ads. The privacy draft requires final technical and privacy validation.
