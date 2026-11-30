# OJBK v1

VS Code plugin for:

1. Highlight keywords for SM text read
2. Add format menus for text graph and line wrap
3. Add convertion command for Traditional Chinese to Simplified Chinese

The highlighting is contributed directly to the built-in `plaintext` language
(`text.plain`), so `.txt` files (saved ones included) and untitled plain text
documents are highlighted without registering a new language type.

## Build & install from source

```bash
# 1) Install dependencies
npm install

# 2) (Optional) Compile TypeScript into ./out
#    `vsce package` already runs this via the `vscode:prepublish` script
npm run compile

# 3) Package the extension into ojbk-<version>.vsix (here: ojbk-0.0.1.vsix)
npx --yes @vscode/vsce package

# 4) Install the generated VSIX (--force also upgrades an existing install)
code --install-extension ojbk-0.0.1.vsix --force
```

Check or uninstall the installed extension:

```bash
code --list-extensions | findstr ojbk     # Windows PowerShell / cmd
code --list-extensions | grep ojbk        # macOS / Linux / Git Bash
code --uninstall-extension bforget.ojbk
```

Notes:

- The extension id is `bforget.ojbk` (from `publisher` + `name` in
  `package.json`), so the VSIX file name follows `ojbk-<version>.vsix`.
- Run `npx --yes @vscode/vsce package --out ojbk.vsix` if you prefer a fixed
  file name.
- Reload the window (`Developer: Reload Window`) after installing or upgrading
  so the grammar is picked up.
- Generated `*.vsix` files are already listed in `.gitignore`.
