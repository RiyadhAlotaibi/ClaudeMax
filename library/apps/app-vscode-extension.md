---
id: app-vscode-extension
title: VS Code extension
category: apps
tags: [vscode, extension, typescript, commands, webview, vsce]
summary: Build and publish VS Code extensions in TypeScript with commands, settings, tree views, webviews and tests, packaged with vsce.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# VS Code extension

**Use when:** you want to add commands, snippets, linters, panels or AI helpers to VS Code (and compatible editors like Cursor and VSCodium).

## Quick start
```bash
npx --package yo --package generator-code -- yo code   # choose "New Extension (TypeScript)" (ask first)
cd riyadh-tools && code .                                # press F5 to open the Extension Development Host
```
```jsonc
// package.json (contribution points)
{
  "name": "riyadh-tools", "publisher": "riyadh", "engines": { "vscode": "^1.95.0" },
  "activationEvents": [],
  "main": "./dist/extension.js",
  "contributes": {
    "commands": [{ "command": "riyadh.wrapRtl", "title": "Riyadh: Wrap selection with dir=rtl" }],
    "keybindings": [{ "command": "riyadh.wrapRtl", "key": "ctrl+alt+r", "when": "editorHasSelection" }],
    "configuration": { "title": "Riyadh Tools", "properties": {
      "riyadh.defaultTag": { "type": "string", "default": "span", "description": "Tag used when wrapping" } } }
  }
}
```
```ts
// src/extension.ts
import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerTextEditorCommand('riyadh.wrapRtl', (editor, edit) => {
      const tag = vscode.workspace.getConfiguration('riyadh').get<string>('defaultTag', 'span');
      for (const sel of editor.selections) {
        edit.replace(sel, `<${tag} dir="rtl">${editor.document.getText(sel)}</${tag}>`);
      }
    }),
  );
  const status = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
  status.text = '$(globe) RTL'; status.command = 'riyadh.wrapRtl'; status.show();
  context.subscriptions.push(status);
}
export function deactivate() {}
```
```ts
// src/test/extension.test.ts (runs with @vscode/test-cli: npx vscode-test)
test('wraps selection', async () => {
  const doc = await vscode.workspace.openTextDocument({ content: 'مرحبا', language: 'html' });
  const ed = await vscode.window.showTextDocument(doc);
  ed.selection = new vscode.Selection(0, 0, 0, 5);
  await vscode.commands.executeCommand('riyadh.wrapRtl');
  assert.strictEqual(doc.getText(), '<span dir="rtl">مرحبا</span>');
});
```
```bash
npm i -D @vscode/vsce && npx vsce package          # builds riyadh-tools-0.0.1.vsix (ask first)
code --install-extension riyadh-tools-0.0.1.vsix   # (ask first)
npx vsce publish                                   # needs an Azure DevOps PAT for the publisher (ask first)
npx ovsx publish riyadh-tools-0.0.1.vsix -p $OVSX_TOKEN   # Open VSX for VSCodium and Cursor (ask first)
```

## Core moves
- Commands contributed in `package.json` activate the extension automatically (VS Code 1.74+); avoid `*` activation.
- Push every disposable into `context.subscriptions` to avoid leaks.
- Use `context.secrets` for tokens, `context.globalState` for small data, `context.globalStorageUri` for files.
- Webviews: set a strict CSP, `localResourceRoots`, and talk through `postMessage` only.
- Bundle with esbuild into one `dist/extension.js` to cut startup time and package size.
- Language features: prefer a Language Server (`vscode-languageclient`) for heavy analysis so the editor stays responsive.

## Pitfalls
- Heavy work during `activate` slows VS Code startup; defer and lazy-load.
- Forgetting `.vscodeignore` ships `node_modules` and sources, bloating the VSIX.
- Webview without CSP can run injected scripts from content you render.

## Done when
- [ ] F5 debug session runs the command, setting and status bar item.
- [ ] `npx vscode-test` passes in CI.
- [ ] VSIX is under a few MB and installs cleanly.
- [ ] README with GIF, CHANGELOG and icon are ready for the Marketplace.
