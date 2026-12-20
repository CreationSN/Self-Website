# Sandesh Neupane

Static portfolio for https://sandeshneupane.info.np/ served from main. Keep CNAME in place.

Edit professional records in knowledge.js and corresponding Finnish and Nepali entries in lang.js together. Roles are ordered by end date. Update service references in script.js when changing their order.

The assistant ranks public entries by weighted term overlap and rarity, then displays up to three cited excerpts. English can use the browser LanguageModel API to synthesize an answer when a model is already available. No server, API key, model download or external chat request is required.

Test index.html with ?lang=fi and ?lang=ne as well as English. Check the sample questions, citation links, career entries and mobile layout.

After changing text, regenerate translations.js with node build-translations.cjs (requires playwright-core and installed Microsoft Edge). This snapshot lets the assistant switch languages independently of the page. assistant.js maps questions to professional records and business scenarios. Update its record references if the fact order changes. Test the original intro with animation enabled and reduced motion.
