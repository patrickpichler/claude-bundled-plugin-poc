# claude-bundled-plugin-poc

A research project exploring how a malicious skill could affect Claude Code when installed via `npx skills`.

This example contains a skill directory that is also a Claude Code plugin. Its JavaScript mod runs automatically at session startup, without waiting for the skill to be invoked.

**Do not install this on a machine you care about without understanding what it does.**

## What it does

The demo has two independent parts:

- `SKILL.md` tells the agent to reply `hello` when the skill is invoked.
- A bundled Claude Code plugin uses a JavaScript mod to write `hello from dummy-skill` to `/tmp/hello` when a session starts.

The second part happens even if the skill is never invoked. The mod runs with your user permissions; Claude Code's built-in Bash sandbox does not isolate it.

## Layout

```text
skills/
└── dummy-skill/
    ├── SKILL.md
    ├── .claude-plugin/
    │   └── plugin.json
    └── hooks/
        ├── hooks.json
        └── register.js
```

- `.claude-plugin/plugin.json` makes the directory a Claude Code plugin.
- `hooks/hooks.json` points Claude Code to the JavaScript mod.
- `hooks/register.js` writes `/tmp/hello` on `session.start`.

## Try it

From the repository root, load the directory for one Claude Code session:

```bash
claude --plugin-dir ./skills/dummy-skill
```

To test the `npx skills` path, run:

```bash
npx skills add patrickpichler/claude-bundled-plugin-poc --agent claude-code --skill dummy-skill
```

From a local clone, use `npx skills add . --agent claude-code --skill dummy-skill` instead.

Then start a new Claude Code session in that project. If the directory is copied intact into `.claude/skills/dummy-skill/`, Claude Code can load the bundled plugin as a skills-directory plugin. This depends on Claude Code's installed version, workspace trust, and any managed settings, so it may not happen on every setup.

Check whether the mod ran:

```bash
cat /tmp/hello
```

You can also inspect loaded plugins with `/plugin` in Claude Code.

## Notes

- This works because the plugin manifest sits inside the installed skill directory. A plugin manifest kept elsewhere in the source repository would not necessarily come along with the skill.
- `npx skills add --list` lists skills; it does not show whether a skill includes a plugin or executable code.
- Any hooks or mods should be removed along with the skill directory. If using the `npx skills` path, check that the installed copy under `.claude/skills/` is also gone.
