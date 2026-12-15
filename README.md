# Grok Bot sign-in in Brave · missing OneTrust category description

Reported by [Akrem Ziani](https://github.com/akremziani) · Onzaris

On macOS 27.3, Grok Bot 1.11.3 opened Cursor’s `/loginDeepControl` page in Brave (build 159.1.101.63). With a signed-in Cursor session, the page displayed **Something went wrong** instead of the approval screen. Retrying produced the same error.

## Reproduce locally

Run `node --test repro.test.mjs` with Node.js 20 or later. No account, network access or packages are needed. The first test checks that a synthetic category without a description reproduces the exception. Three more tests check the proposed guard.

## Browser observations

1. Start sign-in from Grok Bot with Brave Shields enabled.
2. Check the browser console if the approval page fails. In this session it logged `onetrust-reject-unblock 1.6.13` and `TypeError: Cannot read properties of undefined (reading 'replace')`.
3. The stack in `2munusi9hbm-j.js` pointed to the text formatter at 11:25494 and its call with `GroupDescription` at 11:25811.

The approval screen appeared when Shields were temporarily disabled for cursor.com. Shields were restored. This observation does not establish which component omitted the field. Final desktop authentication was not verified.

## Suggested change

Before calling `replace` in the shared formatter for category names and descriptions, return an empty string for non-string values. Keep the category and its consent settings intact. See [the regression tests](./repro.test.mjs).

This is an independent reproduction with synthetic data. The proposed change was tested locally and has not been deployed to Cursor.
