# opencode-desktop-chat-wordmark

## Установка через агента

Скопируйте в чат агента:

```text
Установи https://github.com/troyan-dy/opencode-desktop-chat-wordmark для OpenCode Desktop по инструкции в README. Подключи плагин глобально, сохрани текущие настройки и не дублируй запись, если он уже подключён.
```

Из терминала ту же задачу можно передать агенту OpenCode:

```sh
opencode run "Установи https://github.com/troyan-dy/opencode-desktop-chat-wordmark для OpenCode Desktop по инструкции в README. Подключи плагин глобально, сохрани текущие настройки и не дублируй запись, если он уже подключён."
```

---

Custom wordmark on the new-session screen in OpenCode Desktop.

## Install in OpenCode Desktop

From the global OpenCode configuration directory (normally `~/.config/opencode`), run:

```sh
git clone https://github.com/troyan-dy/opencode-desktop-chat-wordmark.git local-themes/chat-wordmark
```

Add the following entry to the existing `plugins` array in your global `opencode.jsonc`:

```jsonc
{
  "plugins": [
    "./local-themes/chat-wordmark"
  ]
}
```

## Usage

Open a new session to see `zalupAI` in place of the default wordmark. To change the label, edit the CSS `content` in `gui-experimental.cjs`.

This plugin uses the [experimental OpenCode Desktop GUI plugin API](https://opencode.ai/docs/build/plugins/gui).

## Verification

Run local syntax and unit checks with Node.js:

```sh
node --check gui-experimental.cjs
node --test
```
