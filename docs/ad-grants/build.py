"""Writes the Google Ads Editor import files next to this script and checks every
line against Google's length limits. Edit the ads here, then: python3 docs/ad-grants/build.py"""
import csv, pathlib
OUT = pathlib.Path(__file__).parent
SITE = 'https://floridalanternproject.org'
TAMPA = ['Hillsborough County, Florida, United States', 'Pinellas County, Florida, United States', 'Pasco County, Florida, United States', 'Manatee County, Florida, United States']
FL = ['Florida, United States']
ORG = ['Florida Lantern Project', 'Tampa 501(c)(3) Nonprofit']
NOTGOV = 'Independent Tampa nonprofit, not a government agency. Our help with the forms is free.'

C = [
 ('FLP | Get Help', 120, TAMPA, [
  ('Evacuating With Pets', '/help/pet-friendly-evacuation', ('evacuation', 'with-pets'),
   ['pet friendly hurricane shelter', 'hurricane shelters that allow pets', 'pet friendly evacuation shelter', 'pet friendly shelters tampa', 'hurricane evacuation with pets', 'where to evacuate with pets', 'pet friendly hotels for evacuation', 'evacuate with dog hurricane', 'evacuate with cat hurricane', 'pet friendly shelter pinellas county', 'pet friendly shelter hillsborough county'],
   ['Evacuating With Pets', 'Hurricane Help With Pets', 'Pet-Friendly Shelter Rules', 'Tampa Bay Pet Evacuation', 'Where to Go With Your Pets', 'What to Pack for Your Pet', 'Keep Your Pets With You', 'Shelter Rules by County', 'Free Pet Evacuation Guide', 'Talk to a Real Person'],
   ['See which Tampa Bay shelters take pets, what they ask for, and what to pack.', 'Shelter full or hotel won’t take your pets? We can help you look for options.', 'Rules for Hillsborough, Pinellas and Manatee in one place, with links to official lists.', 'Plan before the storm. Call or send a form, and a person will read it.']),
  ('Evacuating Without a Car', '/help/evacuate-without-a-car', ('evacuation', 'no-car'),
   ['evacuate without a car', 'hurricane evacuation no car', 'hurricane evacuation transportation', 'free ride to hurricane shelter', 'evacuation bus tampa', 'hurricane evacuation bus', 'how to evacuate without a car', 'transportation to hurricane shelter', 'evacuation help for elderly', 'evacuation help for disabled'],
   ['Evacuate Without a Car', 'No Car? How to Evacuate', 'Free Evacuation Buses', 'Tampa Bay Evacuation Rides', 'Rides to Hurricane Shelters', 'Hillsborough & Pinellas', 'Who to Call for a Ride', 'Free Evacuation Guide', 'Plan Your Ride Early', 'Talk to a Real Person'],
   ['Free buses run to shelters in Hillsborough and Pinellas. See who to call and when.', 'Need a special needs shelter or a ride? Find out how to register before the storm.', 'Official options won’t work for you? We may be able to help you find a ride.', 'Evacuation buses can stop hours before a storm arrives. Make your plan now.']),
  ('Roof Damage', '/help/roof-damage', ('help', 'roof-damage'),
   ['hurricane roof damage', 'hurricane roof damage help', 'help with roof damage from hurricane', 'document roof damage for insurance', 'how to document hurricane damage', 'hurricane damage assistance tampa', 'free roof help low income', 'roof repair assistance florida', 'storm damage help tampa', 'photos of roof damage for insurance'],
   ['Hurricane Roof Damage Help', 'Document Your Roof Damage', 'Drone Roof Documentation', 'Tampa Bay Storm Damage', 'Free for Low-Income Homes', 'What to Photograph First', 'Written Report You Keep', 'Before You Call Insurance', 'FAA-Certified Drone Pilot', 'Local Tampa Nonprofit'],
   ['Learn what to photograph before you repair or clean up, so your claim has records.', 'Drone surveys with a written report. Free year-round for low-income Tampa Bay households.', 'We document visible damage. We are not roofers, adjusters or a government agency.', 'Tell us what happened and where you are. A person at a Tampa nonprofit will read it.']),
  ('Disaster Loans and Aid', '/help/sba-disaster-loans', ('help', 'disaster-aid'),
   ['disaster loans for homeowners', 'sba disaster loan homeowner', 'sba disaster loan for renters', 'help with fema application', 'hurricane financial assistance florida', 'hurricane assistance for homeowners', 'disaster assistance for renters', 'hurricane relief for homeowners florida', 'help after hurricane florida', 'financial help after hurricane'],
   ['Help After a Hurricane', 'Disaster Loans, Explained', 'Not Just for Businesses', 'Homeowners and Renters', 'Free Help From a Nonprofit', 'Understand Your Options', 'Plain-English Loan Guide', 'Tampa Bay Storm Recovery', 'No Fee to Get Our Help', 'Talk to a Real Person'],
   ['Homeowners and renters can apply for disaster loans too. See the limits, terms and steps.', NOTGOV, 'Free, plain-English help understanding disaster aid and going through the paperwork.', 'Learn what to gather, where to apply, and what to do if you missed the deadline.']),
 ]),
 ('FLP | Donate', 100, FL, [
  ('Donate to Hurricane Relief', '/give/donate', ('donate', 'hurricane-aid'),
   ['donate to hurricane relief', 'donate hurricane relief florida', 'hurricane relief donations', 'hurricane relief charity', 'hurricane charities florida', 'florida hurricane relief fund', 'where to donate for hurricane victims', 'help hurricane victims florida', 'best hurricane relief charities', 'donate to hurricane victims', 'local hurricane relief charity'],
   ['Donate to Hurricane Relief', 'Help Florida Families', 'Local Tampa Bay Charity', 'Give Before the Next Storm', 'Hurricane Relief Donations', '501(c)(3) Public Charity', 'See Where Your Gift Goes', 'Volunteer-Led Relief', 'Pets Are Family Too', 'Verify Us Before You Give'],
   ['Help Florida families evacuate, document damage and recover. Give to a local nonprofit.', 'In 2024 we helped 50+ individuals and families through Hurricanes Helene and Milton.', 'EIN 86-3574323. Tax-deductible as allowed by law. Our board and filings are public.', 'Gifts made between storms mean help is ready when a family calls.']),
  ('Monthly Giving', '/give/lantern-keeper', ('give', 'monthly'),
   ['monthly donation charity', 'monthly giving hurricane relief', 'monthly donation disaster relief', 'recurring donation charity florida', 'best charities for monthly donations', 'become a monthly donor', 'donate monthly to charity', 'local charity monthly giving', 'sustaining donor nonprofit'],
   ['Give Monthly From $10', 'Become a Lantern Keeper', 'Monthly Hurricane Relief', 'Help Before the Storm Hits', 'Support Florida Families', 'Local Tampa Bay Charity', 'Be Ready for Next Season', '501(c)(3) Public Charity', 'Small Gifts, Every Month', 'Verify Us Before You Give'],
   ['Monthly gifts help keep our storm line and lodging help ready before the next hurricane.', 'Even $10 a month helps a Tampa nonprofit stay ready for hurricane season.', 'Local, volunteer-led hurricane relief. See our board, EIN and filings before you give.', 'Storms don’t wait for fundraisers. Monthly support means we can plan ahead.']),
  ('Donate Supplies', '/give/supplies', ('donate', 'supplies'),
   ['donate hurricane supplies', 'where to donate hurricane supplies', 'hurricane supply drive', 'donate supplies for hurricane victims', 'hurricane relief supplies needed', 'donate pet supplies hurricane', 'donate hurricane supplies tampa', 'host a supply drive', 'hurricane donation items needed'],
   ['Donate Hurricane Supplies', 'Host a Supply Drive', 'See What We Need', 'Supplies for Families', 'Pet Supplies Needed Too', 'Tampa Bay Supply Drives', 'Schools, Offices, Churches', 'Give Before Storm Season', 'Local Hurricane Relief', 'We Help You Plan It'],
   ['See the items we may request, from flashlights and tarps to pet food and first aid.', 'Run a drive at your school, business or congregation. We’ll tell you what is most useful.', 'Contact us before you collect, because needs change. We can help coordinate pickup.', 'Supplies gathered before hurricane season are ready when a family needs them.']),
 ]),
 ('FLP | Volunteer and Partner', 60, TAMPA, [
  ('Volunteer', '/give/volunteer', ('volunteer', 'tampa-bay'),
   ['volunteer hurricane relief', 'hurricane volunteer tampa', 'volunteer opportunities tampa', 'disaster relief volunteer', 'hurricane cleanup volunteer', 'volunteer tampa bay', 'nonprofit volunteer tampa', 'drone pilot volunteer', 'remote volunteer opportunities florida', 'volunteer after hurricane'],
   ['Volunteer in Tampa Bay', 'Hurricane Relief Volunteers', 'Remote & In-Person Roles', 'Help Answer the Storm Line', 'Join a Cleanup Crew', 'Drone Pilots Welcome', 'Help Florida Families', 'Sign Up in Minutes', 'Small Local Nonprofit', 'Use the Skills You Have'],
   ['Answer the storm line, run supply drives, document damage or join a cleanup crew.', 'Tell us what you’re good at and when you’re free. We’ll contact you when something fits.', 'We ran entirely on volunteers in 2024 and still rely on them. Come help your neighbors.', 'Some roles are remote, some are hands-on. Sign up with a short online form.']),
  ('Community Partners', '/partner', ('partner', 'community'),
   ['church disaster relief', 'church hurricane relief', 'disaster relief partnership nonprofit', 'community disaster preparedness', 'hurricane help for churches', 'disaster help for food pantries', 'hurricane preparedness for churches', 'nonprofit disaster relief partners', 'disaster response for community groups'],
   ['Hurricane Help for Churches', 'Partner With Us in Tampa', 'Serve Your Community', 'Pantries, Schools, Clinics', 'No Fee to Partner', 'Storm Help for Your People', 'You Know Who Needs Help', 'Plan Before the Storm', 'Local Tampa Nonprofit', 'Start With a Short Form'],
   ['Churches, pantries, schools and clinics: tell us who you serve and what they need.', 'We help with storm damage documentation, aid paperwork and phone service. No fee.', 'Build the relationship before the next hurricane, not during it. Start with a short form.', 'There is no fee and nothing you are required to promote.']),
 ]),
 ('FLP | Our Name', 49, FL, [
  ('Florida Lantern Project', '/', ('', ''),
   ['florida lantern project', 'florida lantern project tampa', 'florida lantern project donate', 'florida lantern project hurricane', 'florida lantern project volunteer', 'lantern project tampa', 'florida lantern project nonprofit', 'florida lantern project inc'],
   ['Florida Lantern Project', 'Official Website', 'Hurricane Relief in Tampa', 'Get Help or Give Help', 'No Family Faces It Alone', 'Tampa 501(c)(3) Nonprofit', 'Request Assistance', 'Donate or Volunteer', 'Meet Our Board', 'See Our 2024 Response'],
   ['Hurricane relief for Florida families, pets included. Get help, donate or volunteer.', 'We helped 50+ individuals and families through Hurricanes Helene and Milton in 2024.', 'A Tampa 501(c)(3) nonprofit. EIN 86-3574323. See our board and filings.', 'Before, during and after the storm, a person will answer your request.']),
  ('Sylvan Ramble Lights', '/events/lanterns-of-hope', ('light-show', ''),
   ['sylvan ramble lights', 'sylvan ramble light show', 'sylvan ramble christmas lights', 'sylvan ramble halloween lights', 'sylvan ramble tampa', 'south tampa halloween light show', 'sylvan ramble halloween house', 'sylvan ramble lights 2023'],
   ['Sylvan Ramble Lights', 'What Happened to the Show?', 'Now Florida Lantern Project', 'Help Bring the Lights Back', 'Lanterns of Hope', 'Watch Past Light Shows', 'South Tampa Light Show', 'Join the Mailing List', 'From Lights to Relief Work', 'Be the First to Know'],
   ['The South Tampa show ended in 2023. See what we’re planning and join the list for news.', 'Watch past shows and find out how to help bring the lights back as Lanterns of Hope.', 'Sylvan Ramble Lights became the Florida Lantern Project, a hurricane relief nonprofit.', 'Have a venue, a sponsor or time to give? Help us bring the light show back.']),
 ]),
]
LINKS = {
 'FLP | Get Help': [('Request Assistance', '/help/request', 'One short form', 'Read by a person'), ('Evacuating With Pets', '/help/pet-friendly-evacuation', 'Shelters, hotels, packing', 'Rules by county'), ('No Car? Read This', '/help/evacuate-without-a-car', 'Free evacuation buses', 'Who to call, and when'), ('After a Hurricane', '/help/recover', 'Damage, cleanup, aid', 'How we can help')],
 'FLP | Donate': [('Give Monthly', '/give/lantern-keeper', 'From $10 a month', 'Be ready before a storm'), ('Donate Once', '/give/donate', 'Support Florida families', 'Tax-deductible by law'), ('Verify Us', '/about/transparency', 'EIN, board and filings', 'Check us before you give'), ('What We Did in 2024', '/response', 'Helene and Milton', '50+ people and families')],
 'FLP | Volunteer and Partner': [('Volunteer Sign-Up', '/give/volunteer', 'Remote and in person', 'Short online form'), ('Partner With Us', '/partner', 'Churches, pantries, schools', 'No fee to partner'), ('Donate Supplies', '/give/supplies', 'What we may need', 'Host a drive'), ('Our Story', '/about', 'From light show to relief', 'Meet the board')],
 'FLP | Our Name': [('Get Help', '/help', 'Before, during and after', 'Pets included'), ('Donate', '/give/donate', 'Support Florida families', '501(c)(3) nonprofit'), ('Volunteer', '/give/volunteer', 'Remote and in person', 'Short online form'), ('Our Response', '/response', 'Helene and Milton', 'What we did and learned')],
}
CALLOUTS = ['Local Tampa Nonprofit', 'Pets Included', 'Volunteer-Led', 'EIN 86-3574323', '501(c)(3) Charity']
NEG = {
 'FLP | Get Help': ['jobs', 'salary', 'hiring', 'roofing contractor', 'roofing companies', 'roof replacement cost', 'business loan', 'small business loan', 'sba 7a', 'sba 504', 'ppp loan', 'fema login', 'disasterassistance.gov login', 'pet adoption', 'animal shelter near me', 'homeless shelter', 'hurricane tracker', 'hurricane shutters', 'lawyer', 'attorney', 'public adjuster', 'hurricanes hockey', 'miami hurricanes'],
 'FLP | Donate': ['jobs', 'salary', 'hiring', 'red cross', 'salvation army', 'goodwill', 'gofundme', 'donate car', 'car donation', 'donate blood', 'donate plasma', 'donate clothes', 'donate furniture', 'tax credit', 'get donations', 'need donations', 'hurricanes hockey', 'miami hurricanes'],
 'FLP | Volunteer and Partner': ['jobs', 'salary', 'hiring', 'paid', 'internship', 'court ordered', 'hospital', 'animal shelter', 'red cross', 'firefighter', 'grants for churches', 'miami hurricanes'],
 'FLP | Our Name': ['jobs', 'lantern festival', 'lantern fest', 'asian lantern', 'chinese lantern', 'water lantern', 'sky lantern', 'zoo'],
}

err = []
def fit(s, n, what):
    if len(s) > n: err.append(f'{what}: {len(s)}/{n} {s}')
    if '!' in s and what == 'headline': err.append('! in headline: ' + s)
    return s
rows = []
def row(**k): rows.append(k)
for name, budget, places, groups in C:
    row(**{'Campaign': name, 'Campaign Type': 'Search', 'Networks': 'Google search', 'Budget': budget, 'Budget type': 'Daily', 'Bid Strategy Type': 'Maximize conversions', 'Languages': 'en', 'Campaign Status': 'Paused'})
    for p in places: row(Campaign=name, Location=p)
    for n in NEG[name]: row(**{'Campaign': name, 'Keyword': n, 'Criterion Type': 'Campaign Negative Phrase'})
    if len(groups) < 2: err.append('needs 2 ad groups: ' + name)
    for ag, url, path, kws, heads, descs in groups:
        row(**{'Campaign': name, 'Ad Group': ag, 'Ad Group Status': 'Enabled'})
        if len(set(kws)) != len(kws): err.append('duplicate keyword in ' + ag)
        for k in kws:
            if ' ' not in k: err.append('single-word keyword: ' + k)
            row(**{'Campaign': name, 'Ad Group': ag, 'Keyword': k, 'Criterion Type': 'Phrase', 'Status': 'Enabled'})
        ad = {'Campaign': name, 'Ad Group': ag, 'Ad type': 'Responsive search ad', 'Final URL': SITE + url, 'Path 1': fit(path[0], 15, 'path'), 'Path 2': fit(path[1], 15, 'path'), 'Status': 'Enabled'}
        hs = list(dict.fromkeys(heads + ORG))[:15]
        for i, h in enumerate(hs, 1): ad[f'Headline {i}'] = fit(h, 30, 'headline')
        for i, d in enumerate(descs, 1): ad[f'Description {i}'] = fit(d, 90, 'description')
        row(**ad)
kw = [r['Keyword'] for r in rows if r.get('Criterion Type') == 'Phrase']
err += ['keyword in two ad groups: ' + k for k in sorted({k for k in kw if kw.count(k) > 1})]
for r in rows:
    if r.get('Criterion Type') == 'Phrase':
        err += [f'negative "{n}" blocks "{r["Keyword"]}"' for n in NEG[r['Campaign']] if f' {n} ' in f' {r["Keyword"]} ']
if sum(c[1] for c in C) > 329: err.append('daily budgets exceed the $329 grant limit')
links = [{'Campaign': c, 'Link Text': fit(t, 25, 'sitelink'), 'Final URL': SITE + u, 'Description Line 1': fit(a, 35, 'sitelink line'), 'Description Line 2': fit(b, 35, 'sitelink line')} for c, v in LINKS.items() for t, u, a, b in v]
calls = [{'Campaign': c[0], 'Callout text': fit(t, 25, 'callout')} for c in C for t in CALLOUTS]
if err: raise SystemExit('\n'.join(err))
def save(f, rs):
    cols = list(dict.fromkeys(k for r in rs for k in r))
    with open(OUT / f, 'w', newline='', encoding='utf-8-sig') as fh:
        w = csv.DictWriter(fh, cols); w.writeheader(); w.writerows(rs)
save('1-campaigns.csv', rows); save('2-sitelinks.csv', links); save('3-callouts.csv', calls)
print(len(C), 'campaigns,', sum(len(c[3]) for c in C), 'ad groups,', len(kw), 'keywords,', len(links), 'sitelinks; budget', sum(c[1] for c in C))
