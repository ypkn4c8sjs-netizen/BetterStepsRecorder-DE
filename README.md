<div align="center">

<img src="ui/build/icon.png" width="96" alt="">

# BetterStepsRecorder — German Community Edition (V8 Windows acceptance candidate)

**Unofficial modified edition of [Bunbob41/BetterStepsRecorder](https://github.com/Bunbob41/BetterStepsRecorder), based on upstream 0.2.4.**

**Records what you do on screen — every click, drag and keystroke — with a
screenshot of each step, then turns it into a guide you can hand to someone.**

A modern replacement for the deprecated Windows `PSR.exe`.

[![Latest upstream release](https://img.shields.io/github/v/release/Bunbob41/BetterStepsRecorder?label=download&style=for-the-badge)](https://github.com/Bunbob41/BetterStepsRecorder/releases/latest)
[![Windows 10/11 x64](https://img.shields.io/badge/Windows-10%20%2F%2011%20x64-0078D4?style=for-the-badge&logo=windows&logoColor=white)](#install)
[![MIT](https://img.shields.io/github/license/Bunbob41/BetterStepsRecorder?style=for-the-badge)](LICENSE)

### **[⬇ Download the original upstream installer](https://github.com/Bunbob41/BetterStepsRecorder/releases/latest)**

The linked installer is the original upstream release, not this German edition.
Build the modified portable edition locally using the instructions below.

</div>

<p><em>Original upstream screenshot (English); it does not show the new German edition or its added tools.</em></p>

<img src="docs/images/hero.png" alt="A recording open in Steps Recorder: eight
numbered steps down the left, each naming the control that was clicked. The
selected step shows a dropdown standing open in the recorded application, with a
red ring on the option that was chosen.">

---

## About this modified edition

The original application was developed by **Bunbob41** and is distributed under
the MIT license. This is an independent, community-oriented adaptation prepared
by Doncalzone with AI-assisted development. It is not an official upstream
release and does not imply endorsement by the original maintainer.

Baseline: upstream version 0.2.4, commit
[`95d07b25aff0302afdb4618a574ac990cace619b`](https://github.com/Bunbob41/BetterStepsRecorder/commit/95d07b25aff0302afdb4618a574ac990cace619b).
“V8” identifies this edition's development revision, not upstream release 7.

### What we added or changed

| Edition revision | Addition |
| --- | --- |
| V1–V3 | German localization of the interface, dynamic messages, capture descriptions, export text and bundled templates. English remains in external content and certain technical messages. |
| V4 | Pixelation tool for rectangular image regions, with preserved image dimensions and undo/redo support. |
| V5 | Editable single-file projects (`.bsrproj`), save/open/save as, insertion of partial projects, replacement of selected consecutive steps, and undo/redo for merges. |
| V6 | Local German voice dictation in the step editor using Windows PowerShell 5.1 and System.Speech; editable preview before insertion. No cloud speech service or audio file is used by this feature. |
| V7 | Single-file Windows x64 portable packaging, automatic build batch file, and German documentation screenshot generator. |

The existing capture engine, screenshot quality options, recording workflow, editing
tools and export formats are retained. The original interface design and MIT license
are retained. The German translation is embedded in the current sources;
`de-DE.json` is a maintenance reference, not a fully implemented language switch.

### Build the portable edition (Windows x64)

On a Windows build machine with Node.js 20+ (including npm) and the .NET 10 SDK,
extract the entire source archive and double-click `Portable_erstellen.bat`.
Alternatively, in the `ui` directory run:

```cmd
npm ci
npm run dist:portable
```

Expected output: `dist/BetterStepsRecorder_DE_Portable.exe`.
The portable target bundles Electron, the self-contained capture engine and
templates; it extracts program resources temporarily at launch. No separate
Node.js or .NET SDK is intended to be required on the target PC. User settings,
recordings, projects and exported documents remain outside the executable.
The optional dictation feature still requires Windows speech components.

For reproducible German documentation screenshots, run `npm run shots:de` from
`ui` after installing build dependencies. It renders fictional examples using
the real German UI, without recording the desktop or activating the microphone.
The output directory is `docs/images-de/`. The original English screenshots
below are retained as upstream documentation.

### Known limitations and testing status

- A Windows unpacked build of V6 completed successfully. The V7 portable build,
  real Windows recording/editing tests, dictation and screenshot-generator
  execution still require practical verification. Selected Node tests for
  pixelation, project round-trip/merge, dictation mocks and renderer wiring passed.
- Voice dictation requires a compatible installed German (de-DE) desktop
  recognizer, a working microphone, and Windows/IT permission. There is no
  automatic cloud fallback.
- Pixelation and blur do not guarantee anonymization. Undo data may retain
  original pixels; project files are unencrypted and can contain sensitive
  data even in excluded steps. Never publish real customer recordings or
  confidential screenshots. Review all exports and use non-sensitive examples.
- The portable executable is not signed. Follow organizational security policy;
  do not bypass endpoint protection. Dependency audit findings reported during
  the V6 build remain to be reviewed before production distribution.
- External templates are not embedded in project files. Previously recorded
  foreign-language text is not translated automatically.

### Contributions and credits

Contributions, testing reports and improvements are welcome. Use the original
project as the upstream reference, keep the original copyright and MIT license,
and clearly identify changes to this edition. A GitHub fork makes upstream
history and attribution visible; independently useful changes can be proposed
to upstream in focused pull requests. The upstream maintainer decides whether
to accept any contribution.

Original repository: [Bunbob41/BetterStepsRecorder](https://github.com/Bunbob41/BetterStepsRecorder).
Original copyright: Copyright (c) 2026 Bunbob41.
See [LICENSE](LICENSE), [CHANGELOG.md](CHANGELOG.md) and
[UEBERGABE_DE.md](UEBERGABE_DE.md).

---

## Original upstream documentation

The following sections retain the original English documentation as a reference.
The English interface labels and installer links describe upstream, not this
modified edition.

## In one paragraph

You press record and use your computer normally. Every click, drag and typed
value becomes a numbered step with a screenshot of the window it happened in,
described in words rather than coordinates. You then tidy the wording, group
the steps into phases, blur anything private, and export the result as a web
page, a PDF, a Word document or your own organisation's SOP template.

Nothing leaves the machine at any point. There is no account, no telemetry and
no network use of any kind.

### And this is what comes out

<img src="docs/images/exported-guide.png" alt="The same recording exported as an
HTML guide: a title, a numbered step reading 'Click the Calibration tab in
Meridian Sensor Setup', and the screenshot beneath it with a red ring around the
tab that was clicked.">

One portable HTML file with the images embedded — or PDF, Markdown, Word, or
your organisation's own SOP template. The wording is rewritten as instructions:
the recording says *Clicked*, the guide says **Click**.

## What it does

- **Captures accurately.** Correct on mixed-DPI multi-monitor setups, and works
  with GPU-composited applications (Chrome, Electron, VS Code) that defeat the
  usual screenshot approach.
- **Names what you clicked.** Uses UI Automation, so a step reads
  *Clicked the "Save" button in "Billing"* rather than *Clicked at 412,308*.
- **Records typing, not keystrokes.** Text is grouped per field. Password fields
  record only that a password was entered; card and SSN shapes are masked even
  in ordinary fields.
- **Starts without going back to the window.** One shortcut works everywhere:
  it starts a recording when none is running, pauses when one is, and resumes
  when it is paused. A recording started that way captures only the application
  that was in front when you pressed it — the point of a global shortcut is
  that you are already inside the thing you want to document.
- **Scopes to one application.** Documenting one system does not capture your
  mail and chat alongside it — out-of-scope events are never captured at all.
- **Frames each shot as you choose** — the window that was clicked, the whole
  monitor, or every display.
- **Blurs regions destructively.** The active screenshot pixels are replaced; undo data may still contain original pixels. Review exported images and do not rely on blur as guaranteed anonymization.
- **Marks up a screenshot.** Box, circle, arrow and highlighter, for the things
  a recorder cannot know: *this* is the field that matters, look here first.
  Right-click the highlighter for a different colour, and a guide that uses
  several can print a key explaining what each one means.
- **Groups a long procedure into phases.** Headings break forty clicks into the
  three or four pieces of work they actually are, and the app offers one
  wherever the recording moved to a different application.
- **Crops a screenshot** to the part that matters. Each step remembers the
  region of screen it came from and stores the click as a position within it,
  so cutting the picture cuts that region by the same proportion and the marker
  goes on pointing at the same thing.
- **Lets you move the click marker.** A typed step is marked at the centre of
  the field you typed into, because that is all the recorder can know; on a wide
  search box that is not where the words went, so drag it where it belongs.
- **Finds and replaces across a whole recording**, and searches *every*
  recording you have — a system gets renamed, and the alternative is retyping
  forty steps or letting the guide go stale.
- **Undo and redo everything**, from the keyboard or the right-click menu. An
  edit that touches many steps is one undo, not twenty.
- **Saves recordings as you go** (upstream behavior), and says what the recordings folder
  is costing you — SOP screenshots stack up faster than anyone expects.
- **Re-records a single step.** Guides rot when an application changes; refresh
  step 17 without touching the other forty.
- **Tells you which steps have rotted.** Press **Check** and it asks the running
  application whether the controls each step refers to still exist, and marks
  the ones that do not - so maintaining a guide is a few minutes rather than a
  re-recording.
- **Exports** to HTML (one portable file), PDF, Markdown or Word, rewritten as
  instructions: *Click Save* rather than *Clicked the Save button*.
- **Renders into your own SOP format.** Point it at your organisation's template
  and the output is their document - their headings, numbering, revision table
  and approval block - with the recording injected into the marked slots. The
  template file is only ever read. Markdown, HTML or **Word**: point it at a
  .docx and the recording is injected into that document, screenshots embedded.
  See `templates/corporate-sop.md` and `templates/corporate-sop.docx`.

## Install (original upstream edition)

1. Download **`StepsRecorder-Setup-<version>.exe`** from
   [the latest release](https://github.com/Bunbob41/BetterStepsRecorder/releases/latest).
2. Run it. It installs per-user, so there is no administrator prompt, and
   nothing else is required — no .NET, no Node.
3. Windows 10 (1607 or later) or Windows 11, x64.

Every release lists the installer's SHA-256 and the commit it was built from,
so you can check you have what was published:

```powershell
Get-FileHash StepsRecorder-Setup-0.1.0.exe -Algorithm SHA256
```

> **Windows will warn you the first time.** The binary is not code-signed yet,
> so SmartScreen may show "Windows protected your PC". Verify the source and
> follow your organization’s security policies; do not bypass protections. Some endpoint protection may also object: a tool that hooks
> input, takes screenshots and writes them to disk looks, structurally, like a
> keylogger. That is a fair thing for antivirus to be suspicious of, which is
> why the source is here to audit.

Recordings go to `Documents\StepRecordings` by default, and nothing leaves the
machine — there is no account, no telemetry and no network use of any kind.

## Using it

1. **Set out** — press **New recording** and say what you are making: a
   procedure (rendered into an SOP template), a training guide, or an evidence
   record (kept in the past tense, because it describes what was done). Name it,
   pick a template, and scope it to one application if you want everything else
   kept off the record.
2. Do the thing you are documenting. The window shrinks to a small floating
   strip so it is not in your way. `Ctrl+Shift+F9` pauses, `Ctrl+Shift+F10`
   stops, from wherever you are.
3. **Edit** — reword steps, drag to reorder them, add written steps for the
   instructions that are not clicks, add headings to group them into phases,
   mark up a screenshot, exclude steps you want kept but not published, blur
   anything sensitive, re-record a step that came out wrong. Arrow keys move
   between steps, Ctrl+click and Shift+click select several, Delete removes
   them and Ctrl+Z puts them back.
4. **Export** — HTML, PDF, Markdown, Word, or your own template.

Recordings save continuously to `Documents\StepRecordings` (configurable). Every step is on disk as it is captured. In the German edition, an explicit project save additionally creates or updates a portable editable `.bsrproj` snapshot. Name a recording in the field at the top left; the app opens onto
your recent recordings so you can pick one up again.

Exports can carry your organisation's name, logo and a footer — set them in
Settings.

## Building from source (upstream installer and development mode)

Requires the [.NET 10 SDK](https://dotnet.microsoft.com/download) and Node 20+.

Every command below is run from `ui/`, and works the same in PowerShell,
`cmd` and a POSIX shell.

```
cd ui
npm install
npm run build:capture     # publishes the C# capture engine
npm start                 # run in development
npm run dist              # build the installer into ../dist
```

## How it is put together

Two processes:

- **`capture/`** — a C# console application owning the Win32 hooks, screenshots
  and UI Automation. It speaks newline-delimited JSON over stdio.
- **`ui/`** — an Electron app that spawns it, renders steps as they arrive, and
  handles editing and export.

They are separate processes rather than a native addon: a low-level hook needs
its own message pump, and this avoids node-gyp and Electron ABI coupling
entirely. The protocol is documented in [docs/ipc-contract.md](docs/ipc-contract.md).

## What changed, and when

[CHANGELOG.md](CHANGELOG.md) — what each release added, and what it still does
not do.

## Documentation

- **[docs/FIELD-GUIDE.md](docs/FIELD-GUIDE.md)** — how the whole system works,
  in plain language and diagrams. Start here.
- **[docs/ENGINEERING.md](docs/ENGINEERING.md)** — the technical master record:
  invariants, the changelog of design decisions and their reasons, known debt.
- **[docs/ipc-contract.md](docs/ipc-contract.md)** — the message protocol.

## Tests

Every test here runs without touching the mouse or keyboard, so they can be run
on a machine you are using.

From `ui/`:

```
npm test                # 25 suites, 897 checks, a few seconds
npm run test:window     # the real page in a real Electron window
npm run test:composite  # the click marker drawn into real pixels
npm run test:diagrams   # every Mermaid diagram in these documents
```

`npm test` is a runner rather than a shell loop on purpose: the loop this
replaced was bash, and this is a Windows project. It covers export rendering,
templates, .docx, sessions, section headings, annotations, shortcut
conversion, window fitting, screenshot sizing, the library, build identity,
click markers, renderer wiring, find and replace, cropping, the undo history,
recording format versions, path confinement, archive search, application
naming and size formatting.

`npm run test:diagrams` parses every diagram in this README and in the two
documents under `docs/`, and separately forbids the one construction that
renders differently on GitHub than it does locally. The field guide is what a
stranger reads to understand the system, and a diagram with a syntax error is
not degraded but replaced — by a red box containing a parser trace.

`npm run test:window` loads the real `index.html`, `renderer.js` and stylesheet
in an Electron window with the IPC bridge stubbed, and dispatches mouse events
into the page — nothing is synthesized at the operating system. It exists
because the drag preview shipped broken twice while every other test passed:
it was present in the DOM, correct, and invisible. Set `BSR_SHOTS=<dir>` and it
also writes what the window is actually showing, because a measurement cannot
tell you a thing is drawn where nobody can see it.

The rest drive the real capture engine, so build it first — a fresh clone has
not. From the repository root:

```
dotnet build capture -c Debug          # the engine these tests drive
dotnet build tests/KbdTarget -c Debug  # something for them to point at
dotnet build tests/DpiTabTarget -c Debug  # an older, unscaled app with tabs

python tests/smoke.py                  # engine protocol
python tests/scope_test.py             # window enumeration and scoping
python tests/verify_test.py            # rot detection against a real app
cd tests/LogicTests
dotnet run                             # redaction, wording, naming, scope
                                       # rules, capture framing
```

Beyond that the interface is checked by hand. There used to be a set of suites
that drove it by synthesizing clicks at fixed pixel coordinates; they were
retired because every layout change silently broke them, they could only be run
on an idle machine and so were run rarely enough to rot unnoticed, and they
exited successfully while reporting failures. `git log -- tests/ui_drive.py`
has them if they are ever wanted back.

## Licence

MIT — see [LICENSE](LICENSE). Use it, change it, ship it; keep the copyright
notice, and it comes with no warranty.

## V8 candidate

Doncalzone and Rüdiger (AI assistance): editable privacy masks, raster-safe export, picture-in-picture, external image layers, movable zoom callouts, rich-text preview and HTML/PDF/Word/LaTeX formatting, native PNG capture, compact PDF layout, and updated German manual. See V8_ENTWICKLUNGSSTAND.md for limits and test results. Windows end-to-end testing pending. Original MIT license unchanged.

### German V8.1 – second feature round
Doncalzone and Rüdiger (AI assistance): improved automatic German step descriptions using Windows UI Automation, four writing styles, rich-text hyperlinks, paragraph alignment and font sizes, horizontal/vertical internal strip removal with adjustable seams and undo. Original images remain in editable projects; privacy masks must be reviewed before sharing exported documents. Windows acceptance testing is pending. See the updated German manual and V8_ENTWICKLUNGSSTAND.md.
