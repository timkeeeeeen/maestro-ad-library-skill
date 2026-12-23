# Maestro Ad Library Skill

Ask your agent to find real B2B ads, compare the offers, and show where each example came from. The skill tells it when to look at the creative, how to cite the original ad, and what it can infer from public data.

## Install in Gemini CLI

The extension includes the skill and a connection to the public Ad Library. Check your existing skills and servers first to avoid installing a second copy.

```sh
gemini extensions install https://github.com/timkeeeeeen/maestro-ad-library-skill
gemini mcp list
gemini skills list
```

Review the installation prompt. Look for `maestro-ad-library` in both lists. The server should show as connected and the skill as enabled. Public searches send your query to Maestro. Keep client files and private customer data out of searches. This setup uses no API key and excludes private boards and brand tracking.

To remove the extension, run `gemini extensions uninstall maestro-ad-library`.

## Connect and install in other agents

1. [Connect the Maestro Ad Library](https://maestrogtm.com/b2b-ad-library/connect/) to your agent over MCP. Public searches work without a key.
2. Review [the skill](skills/maestro-ad-library/SKILL.md). If you already have a skill named `maestro-ad-library`, compare the files before replacing it.
3. Run the install command in the project where you want to use it. Choose your agent when prompted.

```sh
npx skills add timkeeeeeen/maestro-ad-library-skill --skill maestro-ad-library
```

## Try a search

> Show me three HubSpot ads on LinkedIn. Which offer does each one make? Give me the ad ID and original source link for each. Separate the copy you saw from your suggestions.

Check that each link leads to the ad you meant to cite. Two ads can have the same headline and different offers. Public records alone cannot tell you which one brought in more customers.

## Check a brief

Try the [local citation checker](https://timkeeeeeen.github.io/maestro-ad-library-skill/) or run it with Node.js 20 or later from a copy of this repository.

The browser sample pairs a [LinkedIn marketing plan template](https://maestrogtm.com/b2b-ad-library/ad/1173696633) with a [Meta course ad](https://maestrogtm.com/b2b-ad-library/ad/meta-1747947405706920). Both come from HubSpot. The second citation repeats the first ad’s URL. Copy the Meta URL from the original results into line two and run the check again. Both lines should match.

Save the original search results as `results.json`. Keep IDs in quotes to preserve all the digits.

```json
[{"id":"1173696633","source_url":"https://www.linkedin.com/ad-library/detail/1173696633"}]
```

In `citations.txt`, put the ID and URL from the brief on one line per ad.

```text
1173696633 https://www.linkedin.com/ad-library/detail/1173696633
```

```sh
node skills/maestro-ad-library/scripts/check.mjs results.json citations.txt
node --test engine.test.mjs
```

The checker compares the strings locally. It never opens the URLs. Exit 0 means every citation matched once, 1 means a line needs review, and 2 means the input could not be checked. It recognizes the LinkedIn, Meta, Google, and TikTok URL formats in the tests. If a platform changes its format, check the original record manually.

[Discuss formats and examples](https://github.com/timkeeeeeen/maestro-ad-library-skill/discussions)
