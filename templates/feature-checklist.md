# Feature checklist: <app name>

The definition of done. Every line ends as: **Platform** (done with a platform module), **App data** (done with app.db), or **Gap** (platform cannot do it yet, closest option named).

## People and journeys

| Person | Signs in? | Main journey | Done? |
|---|---|---|---|
| <owner> | yes | | |
| <staff> | yes | | |
| <customer / visitor> | no | | |

## Features

| # | Feature | Source (Platform / App data / Connector Hub / Gap) | States (loading, empty, error) | Mobile | Done |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |

## Around every main action

| Action | Who is told, how | Reminder | Undo / cancel | Money | Approval | Owner sees later |
|---|---|---|---|---|---|---|
| | | | | | | |

## Data sources

| Data | Source | Spec / action name | Looked at real data? | Approval needed |
|---|---|---|---|---|
| | | | | |

## Before hand-over

- [ ] Build check passes
- [ ] Every journey walked; every action has waiting, success, error
- [ ] Every link checked
- [ ] Desktop and phone pictures; design issues empty
- [ ] One or two numbers compared with the source, same timezone
- [ ] No duplicates (people, counts, actions); owner lists upserted and merged
- [ ] Name, description, metadata set; apple-touch-icon and title on every route
- [ ] Every section has loading, empty, error with Try again, and automatic retries
- [ ] If this is a member portal or home-screen app: last-screen launch, styleGuard, 423 reload, install toast hidden on auth screens (docs 23 to 26)
- [ ] Hand-over written
