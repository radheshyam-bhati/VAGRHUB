# Data and Safety Disclaimer

## Simulation only

Rapid Rescue Grid is a software demonstration. It is **not** an emergency
dispatch system, **not** a medical device, and **not** medical advice. Do not
use it to request, coordinate, or provide real emergency services.

## No real patient data

Do not enter, store, transmit, or process real patient data, personal health
information, or other sensitive personal data. The demo seed data is synthetic.
If you adapt this project for real data, you are responsible for a full privacy,
security, and compliance review.

## Hospital names

The seed data uses synthetic hospital names and fabricated capacity values.
Any resemblance to a real hospital or health system is coincidental. Do not
present the demo data as real operational information.

Synthetic names used in the seed data: North Ridge Medical Center, City General
Hospital, Lakeview Multispecialty, Sunrise Heart Institute, Green Park Trauma
Center, and Metro Care Hospital. Test fixtures use the same convention. Real
hospital names must not be added to seed data, fixtures, screenshots, or docs.

## Non-affiliation and trademarks

Rapid Rescue Grid is not affiliated with, sponsored by, or endorsed by any real
hospital, health system, ambulance operator, or government body. Capacities,
ratings, specializations, and availability figures are invented and do not
describe any real facility.

Street and neighbourhood names, and the map coordinates attached to the
synthetic hospitals, are used only so the map looks realistic. They do not
indicate that a hospital of that name exists, or that any real hospital
operates at that location.

Any name that matches a registered mark is coincidental. If you are a rights
holder and believe a name in this repository infringes your rights, please open
an issue (without sensitive information) so it can be replaced.

The disclaimer is shown in the application footer on the landing page and on
every signed-in page.

## Contributor rule

When adding or editing seed data, fixtures, or examples, invent hospital names.
Do not copy names from real facilities. A test in
`server/src/db/seed-data.test.ts` guards the seed data against a list of known
real hospital names.

## Routing and map services

The demo may call public OSRM routing and public map tile services. Those
services receive coordinates and network metadata. Do not send real patient
locations or other sensitive data to public services. Use self-hosted or
contractually appropriate services for any real deployment.

## No warranty

The software is provided under the MIT License, without warranty. See
[LICENSE](../LICENSE).

## If you find exposed data

Do not download, copy, or redistribute it. Report it privately per
[SECURITY.md](../SECURITY.md).
