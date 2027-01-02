<div align="center">

<a href="https://devklioh.github.io/DevOptimizer/"><img src="docs/logo.png" width="88" height="88" alt="DevOptimizer pulse logo"></a>

# DevOptimizer

**Find what’s slowing your server down. Measure whether your changes help.**

![Version 0.0.2](https://img.shields.io/badge/version-0.0.2-54e6b1?style=flat-square&labelColor=101a21)
![Paper and Purpur](https://img.shields.io/badge/platform-Paper%20%26%20Purpur-54e6b1?style=flat-square&labelColor=101a21)
![Minecraft target 1.21.11 and later](https://img.shields.io/badge/target-1.21.11%2B-54e6b1?style=flat-square&labelColor=101a21)
![Free plugin](https://img.shields.io/badge/plugin-Free-54e6b1?style=flat-square&labelColor=101a21)

[**Installation**](https://devklioh.github.io/DevOptimizer/#installation) · [**Documentation**](https://devklioh.github.io/DevOptimizer/) · [**Live dashboard**](https://monitor.devklioh.shop/) · [**Discord**](https://discord.gg/D9NkMAMTd3)

</div>

---
**v0.0.2 release candidate** — Test on staging before upgrading. Use /dopt diagnose, /dopt worlds, /dopt smart and /dopt reports to investigate load. Automatic removals and file edits require explicit opt-in. Discord notifications are disabled by default.


DevOptimizer helps Minecraft server owners investigate lag and decide which changes are worth keeping. When players report slowdowns, you can check tick performance, inspect busy areas and compare results at similar player counts.

## What should I check first?

| What you notice | How DevOptimizer helps |
| --- | --- |
| The server slows down at peak hours | [Check server health](https://devklioh.github.io/DevOptimizer/#performance) to see which readings lowered the score most. |
| Players report lag near a farm | [Inspect activity](https://devklioh.github.io/DevOptimizer/#features) in loaded chunks, including entities, hoppers and redstone. |
| A plugin might be contributing to slow ticks | Review sampled plugin activity alongside CPU, memory and tick measurements. Rankings give you a starting point for investigation. |
| You changed a setting and want to know if it helped | [Compare performance](https://devklioh.github.io/DevOptimizer/#dashboard) before and after the change, then check that gameplay still feels right. |

## Get started

1. Get the plugin JAR from [DevKlioh](https://devklioh.shop/). Stop your server and back up your worlds and plugins.
2. Place the JAR in `plugins/`, start the server and run `/dopt status` as an operator.
3. Run `/dopt health` after the first readings come in. Use `/dopt web` in game to get your private dashboard link and verification code.

> [!TIP]
> Start with **Auto Detect** to review proposals yourself. **Executioner** can apply eligible changes automatically. Check your exemptions first, especially for farms and named mobs. Entity removal is permanent.

Community monitoring works without an extra public port or a separate hosting account. Keep your sign-in link and code private.

[Browse commands](https://devklioh.github.io/DevOptimizer/#commands) · [Dashboard access and privacy](https://devklioh.github.io/DevOptimizer/#dashboard) · [Common questions](https://devklioh.github.io/DevOptimizer/#faq)

---

Developed by [**DevKlioh**](https://devklioh.shop/) for Paper and Purpur server owners.
