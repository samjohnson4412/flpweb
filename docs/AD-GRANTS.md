# Google Ad Grants: the plain-English version

Google gives FLP up to $10,000 a month in free search ads. These files set up
four campaigns. **They import switched off**, so nothing runs until you turn it on.

## Once: set it up (about an hour)

**1. Get the tracking numbers.** Google requires the account to record at least
one result a month. In Google Ads, open **Goals → Conversions → Summary → New
conversion action → Website**, and add these three by hand:

| Name | Category | Count |
| --- | --- | --- |
| Donate click | Outbound click | One |
| Help contact | Contact | One |
| Sign-up | Sign-up | One |

Mark all three **Primary**. If it asks for a value, choose not to use one. Under
"Use Google tag", each shows an ID like `AW-123456789` and a label like
`AbC-D_efG`. Send Claude the ID and three labels; they go in `src/consts.ts`.
They are not secret.

**2. Import the ads.** Install the free **Google Ads Editor** app and sign in to
the grant account. Use **Account → Import → From file** for each file, in order:

1. `ad-grants/1-campaigns.csv`
2. `ad-grants/2-sitelinks.csv`
3. `ad-grants/3-callouts.csv`

Check each preview for errors, choose **Keep**, then **Post** at the end.

**3. Check two settings.** Under each new campaign's settings: Networks should be
**Google Search only** (no Search Partners, no Display), and Locations should say
**Presence**: people in, or regularly in, those places.

**4. Pause the old campaigns.** Look at how they are doing first. Weak old
campaigns drag down the score for the whole account.

**5. Turn on "FLP | Our Name" and "FLP | Donate" first.** Give it two weeks, then
turn on the others.

## The rules, and how this handles them

| Google's rule | What it means | Handled by |
| --- | --- | --- |
| 5% click-through rate every month | At least 5 of every 100 people who see an ad click it. Two bad months in a row can get the account shut off. | Specific keywords, blocked searches, and a campaign for our own name, which usually gets a high rate |
| Record results | At least 1 conversion a month | The three trackers above |
| 2+ ad groups per campaign | Group ads by topic | Every campaign has 2 to 4 |
| No single-word or vague keywords | No bidding on "charity" | None included |
| No keywords scoring 1 or 2 | Google scores each keyword out of 10 | The automatic rule below |
| Approved bidding | Google sets the bids | All use Maximize conversions |
| $329 a day limit | The most the grant spends | Budgets total $329 |

**Set the automatic rule once:** Keywords → **Automated rules → Pause keywords**,
condition **Quality Score < 3**, run **daily**.

## Once a month: ten minutes

1. **Click-through rate, last 30 days, whole account.** Under 5%? Sort keywords by
   impressions and pause the ones with many impressions and a low rate.
2. **Conversions.** Must be at least 1.
3. **Search terms.** Add anything irrelevant as a negative keyword.
4. **Recommendations.** Ignore any that add Display, Search Partners, or broad
   match. Turn off auto-apply.
5. **Email.** Answer anything from Google about the grant, including surveys.

## Good to know

- **It rarely spends the full $10,000.** Grant ads usually rank below paid ones.
  Judge it by calls, sign-ups, and gifts, not by spending.
- **Help searches jump when a storm forms.** Check in weekly from June to November.
- **The disaster-loans ad may be turned down.** Google is strict about ads that
  touch government services. The ad and page already say FLP is independent and
  free. If it is rejected, appeal once, then pause that ad group.
- **"Donate click" counts clicks to Givebutter, not gifts.** Compare it with
  Givebutter's own totals.
- **Re-check the four help guides every May** and update their "Checked" date.

To change an ad, edit `ad-grants/build.py` and run it. It refuses to write the
files if anything breaks a length limit or the rules above.

Official pages: [compliance guide](https://support.google.com/nonprofits/answer/9314402),
[account policy](https://support.google.com/nonprofits/answer/117827),
[conversion tracking](https://support.google.com/grants/answer/9038650).
