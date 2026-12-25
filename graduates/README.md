# Graduates

Public profiles of people who passed the mine rehabilitation test and asked to be published.

**To publish yours:** start from the [graduates page](https://lindangulopez.github.io/what-nature-teaches/graduates/#publish).

**To add a profile (maintainer):**

1. Check that the person is an adult, agrees to be published, and left out phone numbers, addresses and emails.
2. Save the certificate as `certificates/<number>.png`.
3. Add the profile to `src/graduates.json`. Copy the `fingerprint` from the certificate: the build stops if it does not match the number, the name and the grade (`certName` holds the name on the certificate if the profile shows another one). Only `number`, `name`, `hub`, `grade` and `date` are required:
   `{"number": "", "name": "", "hub": "accra", "grade": 80, "date": "2027-01-31", "fingerprint": "", "languages": [], "skills": [], "about": "", "looking": "", "link": "https://"}`
4. Run `node graduates/src/build.mjs`, then commit.

**To remove a profile:** delete its entry, its certificate and its folder, then run the build again. The page `index.html` and the profile folders are generated: do not edit them by hand.
