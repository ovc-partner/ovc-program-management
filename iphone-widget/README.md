# OVC Club To-dos, iPhone widget

A Home Screen and Lock Screen widget for club admins. It runs inside the Claude app on iPhone (iOS 26.4 or later). It is not part of the sign-up app: nothing here is built or deployed by Vercel.

![Preview of the widget in large, medium and small, light and dark](preview.jpg)

## What it does

- **All to-dos and My to-dos**, with arrows to switch between them.
- **Tick a job** by tapping its gray volleyball. It turns fluo green, moves to the bottom and shows the date it was done. Tap again to undo.
- **Claim a job, give it to someone, or remove it** by tapping its name (medium and large).
- **Add a job** with the + button, from a ready-made list. Your own jobs go in Edit Widget > Text, separated by commas.
- **Done this week**: a green cup with the number of jobs completed.

The six weekly jobs come back every Monday.

## What it does not do

It does not read or change the to-do list in the app. That list needs a login, and a widget has no safe place to keep one. Each phone keeps its own ticks, claims and dates. The app's To do list stays the club's shared list.

## Files

| File | What it is |
|---|---|
| `widget.js` | The widget: data, actions and drawing |
| `widget.json` | Its name, the site it may load the logo from, and how it refreshes |
| `preview.jpg` | A picture made on a computer, not a photo of an iPhone |

## Install a copy

Paste `widget.js` and `widget.json` into a new Claude chat and ask Claude to make this iPhone widget exactly as written. Then add "Widgets" from Claude to the Home Screen and choose it.

## Common changes

All in `widget.js`:

- `WEEKLY`: jobs that come back every Monday
- `EXTRA`: one-off jobs offered by the + button
- `AREA`: the area shown for each job
- `SHORT`: shorter names for the medium size
- `PEOPLE`: who a job can be given to
