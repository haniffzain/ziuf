> **Branding notice — 14 November 2026:** **TRIBEZORX** (one word; proposed product name **TRIBEZORX OS**) is the project's preferred future brand candidate, **pending trademark clearance and intended registration**. This notice does **not** claim that an application has been filed, that a trademark is registered, or that the name is exclusively owned. Historical ZORX/ZIUF names, repository paths, ZPM, package/repository identifiers, signing keys, locked milestones and their evidence remain unchanged until a separately verified migration.

<p align="center">
  <img src="docs/assets/images/tribezorx-freedom-world.webp" alt="TRIBEZORX freedom world — a monochrome landscape with a curious cat following a path through modular architecture" width="1200" />
</p>

<p align="center">
  <em>Freedom is a world of your own — built one careful, verifiable step at a time.</em>
</p>

<p align="center">
  <a href="ROADMAP.md"><img src="assets/buttons/roadmap.svg" alt="Roadmap" /></a>
  <a href="HISTORY.md"><img src="assets/buttons/history.svg" alt="History" /></a>
  <a href="#package-management"><img src="assets/buttons/zpm.svg" alt="ZPM" /></a>
  <a href="#native-tribezorx-platform-services"><img src="assets/buttons/services.svg" alt="Platform services" /></a>
  <a href="#privacy-position"><img src="assets/buttons/privacy.svg" alt="Zero telemetry" /></a>
  <a href="https://buymeacoffee.com/ziuf"><img src="assets/buttons/support.svg" alt="Support TRIBEZORX" /></a>
</p>

# TRIBEZORX OS

**A small name for a long journey.**

TRIBEZORX OS is an independent Linux operating-system project focused on privacy, user ownership, modular design and a careful, evidence-driven engineering process.

TRIBEZORX is not intended to be a cosmetic rebrand of an existing Linux distribution. The project is building its own controlled Linux base, package path, system architecture and desktop experience while continuing to use mature Linux standards where they make sense.

> **Project status:** active development. **TRIBEZORX OS** is the proposed public brand, pending trademark clearance. Historical **ZORX OS** and **Ziuf OS** names remain attached to their original engineering records.

---

## Why TRIBEZORX exists

TRIBEZORX began with a simple question:

> Can a Linux operating system be private by default, pleasant to use, understandable to its owner, and still be built with enough discipline that every important layer can be traced and verified?

The project is being shaped around a few quiet principles:

- **No automatic telemetry.** The operating system should not silently report user activity.
- **Local-first diagnostics.** Crash information stays on the device unless the user chooses to share it.
- **User ownership.** The machine belongs to the person using it.
- **Independent foundation.** TRIBEZORX is being built from a controlled source-based Linux foundation rather than simply reskinning another distribution.
- **Familiar Linux.** Standard Linux commands, filesystem conventions and mature upstream technologies remain valuable.
- **Wayland-first desktop.** The graphical environment is being designed for modern Wayland systems.
- **Modular architecture.** Lower layers should not secretly depend on higher layers.
- **Evidence before claims.** A milestone is not considered complete merely because code exists; the required verification must pass.

TRIBEZORX is meant to grow quietly: fewer claims, more proof.

---

## The engineering journey

TRIBEZORX's public engineering story begins with the construction of its own bootstrap toolchain.

On **25 September 2026**, the M1 reference gate passed after the project successfully built and verified its controlled Binutils/GCC/glibc toolchain path, temporary userspace tools, target sanity checks and host-contamination audit.

From there the project moved forward one verified layer at a time:

```text
M1      Bootstrap toolchain
 ↓
M1.5    Package architecture + ZPM path
 ↓
M2      Minimal root filesystem
 ↓
M3      Kernel, boot + core services
 ↓
M4      Signed repository, updates + recovery
 ↓
M5      Networking + security foundation
 ↓
M5.5    Privilege / PolicyKit foundation
```

The project was developed under the **ZORX OS** name during much of this engineering work. The public identity later moved through **Ziuf OS** before **TRIBEZORX OS** became the proposed future brand in November 2026.

The rename is a continuation of the same engineering line, not a restart and not a change of technical foundation.

See [HISTORY.md](HISTORY.md) for the longer milestone story.

---

## Where the engineering stands

TRIBEZORX inherits the milestone history developed in the existing core engineering repositories.

| Milestone | Purpose | Current project record |
|---|---|---|
| M0 | Architecture lock | ✅ Complete |
| M1 | Bootstrap toolchain | ✅ Reference gate passed |
| M1.5 | Package architecture bootstrap | ✅ Complete and integrated |
| M2 | Minimal root filesystem | ✅ Gate passed in development branch |
| M3 | Bootable console / core system services | ✅ Gates passed in development branch |
| M4 | Signed repository, update and recovery foundation | ✅ Gate passed in development branch |
| M5.0–M5.4 | Network and security foundation through nftables firewall | ✅ Locked checkpoints in development branch |
| M5.5 | Privilege / PolicyKit foundation | 🔧 Active next checkpoint |
| M6+ | Hardware, graphics, desktop integration and later system layers | ⏳ Ahead |

The current M2–M5.4 work remains under review in the development branch while its evidence is completed. TRIBEZORX does not claim later gates before they have passed.

The milestone plan continues toward graphics/input/audio, the graphical session, native platform services, user experience, installer/ISO work and an eventual developer alpha.

See [ROADMAP.md](ROADMAP.md).

---

## Package management

The project already has an established package-management identity:

### ZPM — TRIBEZORX Package Manager

ZPM is the user-facing package-management path built around the project's controlled package architecture.

```bash
zpm install firefox
zpm update
zpm upgrade
zpm remove firefox
```

The `zpm` name is retained through the transition to TRIBEZORX.

---

## Desktop direction

TRIBEZORX is also developing its own modular desktop environment.

The desktop work is:

- **Wayland-first**
- built from restartable, independent components
- designed so the compositor can be replaced behind an abstraction
- using Hyprland as a development/reference backend rather than as TRIBEZORX's permanent UI identity
- built around human-readable configuration, recovery from malformed settings, keyboard/pointer support, accessibility and privacy defaults

Desktop prototype work has already progressed through session/shell preparation, a shared design system, ZBar foundations and a real Qt Quick graphical preview under WSLg.

Planned TRIBEZORX desktop components include:

```text
TRIBEZORX Desktop
├── session
├── shell
├── ZBar
├── launcher
├── settings
├── notifications
├── quick settings
├── overview
├── lock screen
└── TRIBEZORX Files
```

A future TRIBEZORX compositor remains a separate long-term goal. The desktop architecture is intentionally not designed to depend permanently on one compositor implementation.

---

## System architecture

The base operating system follows a dependency-ordered model:

```text
01  Toolchain / bootstrap
02  Base filesystem + libc
03  Kernel + boot
04  Init, devices + core services
05  Package management
06  Networking + security
07  Graphics, audio + input
08  Wayland desktop/session
09  Native TRIBEZORX platform services
10  User experience + applications
11  Installer, image + release infrastructure
```

A higher layer must not quietly become a hidden dependency of a lower one.

This rule is deliberately boring — and that is useful. It keeps the system understandable as it grows.

---

## Native TRIBEZORX platform services

TRIBEZORX is intended to include native system services that support privacy, security and day-to-day use without turning those features into hidden background data collection.

### Sentinel

**Sentinel** is being developed as a local-first network-behaviour and security component. Its engineering path is deliberately progressive:

```text
observe → analyse → defend
```

The current direction is to understand local network behaviour first, make decisions from evidence, and add defensive responses only when those behaviours can be implemented and verified safely. TRIBEZORX does not claim a fully autonomous defensive system before those gates exist and pass.

### Tor Route

**Tor Route** is planned as an optional, user-controlled privacy-routing capability for selected applications or traffic.

It is not intended to mean that every TRIBEZORX connection is silently forced through Tor. The user should remain in control of when privacy routing is enabled, what uses it, and when normal networking is preferred.

Other native-service ideas, including components such as **Downbar** and a future **Droid Wrapper**, remain part of the wider platform direction and will be documented as their interfaces and validation paths become mature enough to claim publicly.

---

## Privacy position

TRIBEZORX's privacy direction is simple:

**The operating system should not need to watch its user in order to work.**

### Zero telemetry, local-first logs

TRIBEZORX is designed so that temporary session data does not quietly accumulate after it is no longer needed. Where practical, ephemeral session data is intended to be cleared automatically when the session ends.

Technical diagnostic information that is genuinely useful for understanding system failures — such as crash, boot, service, kernel or hardware faults — may remain locally available for troubleshooting.

Those technical logs are intended to stay on the user's device. TRIBEZORX does not plan to upload them automatically, report them silently, or treat them as telemetry. Sharing diagnostic information should happen only through an explicit action by the user.

> **Privacy should include forgetting what no longer needs to be remembered.**

The automatic session-cleanup model is still part of active engineering work, so TRIBEZORX describes it as a design target until its implementation and validation gates have passed.

Privacy is treated as architecture, not a checkbox added near release day.

---

## What TRIBEZORX is not yet

TRIBEZORX is **not yet a finished daily-driver distribution**.

There is no stable public release to install today, and later milestone claims will only be made when their validation gates pass.

This repository exists to introduce the project, preserve its story and eventually become the public entry point to the TRIBEZORX ecosystem.

Engineering repositories and component repositories will be linked here gradually as the transition from the ZORX name is completed safely.

---

## Project family

The intended long-term structure is:

```text
TRIBEZORX OS
├── TRIBEZORX Core
├── ZPM
│   └── TRIBEZORX Package Manager
├── TRIBEZORX Desktop
├── TRIBEZORX Shell
├── TRIBEZORX Settings
├── TRIBEZORX Files
├── TRIBEZORX Installer
└── TRIBEZORX SDK
```

Names and repository boundaries may evolve while the architecture is still being validated.

---

## A note on the name

**TRIBEZORX** is intentionally short and understated.

It is not meant to sound like a claim of superiority. The project would rather let reliability, privacy and the experience of using the system give meaning to the name over time.

Internally, the four letters also fit four project values:

- **Z** — Zero telemetry
- **I** — Independence
- **U** — User first
- **F** — Freedom

This is a project mnemonic, not a requirement that the name be treated as an acronym.

---

## Development philosophy

TRIBEZORX follows one rule repeatedly:

> **Build → verify → record → move forward.**

TRIBEZORX does not need to exaggerate what it is. The project should show what has been built, what has passed, and what still remains ahead.

Failures are kept as engineering evidence rather than hidden from the project's history. Several earlier bootstrap failures led directly to stronger source verification, deterministic retry handling, isolation checks and more reliable build gates.

That history matters because TRIBEZORX is being built to be understood, not merely assembled.

---

## Current transition note

Older source code, branches, documentation and package names may still contain the historical **ZORX** or **Ziuf** identities while the transition is planned carefully.

They should not be mass-renamed until compatibility, package identity, repository history and test coverage are accounted for.

The public brand is moving to **TRIBEZORX OS**; the technical migration will follow in controlled steps.

---

## Support TRIBEZORX

TRIBEZORX is an independent project and is being developed step by step. If you would like to help with development costs, testing resources, domains, infrastructure and future release work, you can support the project here:

☕ **[Buy Me a Coffee — TRIBEZORX](https://buymeacoffee.com/ziuf)**

Support is entirely optional. TRIBEZORX's goal is to remain useful, privacy-respecting and accessible regardless of whether a user contributes financially.

---

## Project creator

**M. Haniff** — Project Creator / Lead Developer

TRIBEZORX is an independent personal Linux project under active development.
