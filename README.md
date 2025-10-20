# LamaBin CLI

> Command-line tool for publishing HTML/CSS/JS snippets to LamaBin.ai

[![npm version](https://img.shields.io/npm/v/lamabin.svg)](https://www.npmjs.com/package/lamabin)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

Fast, secure HTML/CSS/JS snippet sharing from your terminal. Perfect for quick demos, sharing code with colleagues, or integrating into your development workflow.

## Features

✨ **Zero dependencies** - Uses only Node.js built-in modules  
⚡ **Fast** - Instant snippet creation and sharing  
🔒 **Secure** - Sandboxed preview with CSP protection  
🤖 **AI-friendly** - Works great with AI coding assistants  
📦 **Flexible** - Read from files or stdin, mix and match  
🎨 **Live preview** - Get an instant shareable URL with live preview

## Installation

### Use with npx (recommended)

No installation needed:

```bash
npx lamabin --help
```

```bash
### share html
echo "<h1>Hello World</h1>" | npx lamabin --stdin --title "Quick Test"
```


### Install globally

```bash
npm install -g lamabin
```

### Install as dev dependency

```bash
npm install --save-dev lamabin
```

## Quick Start

```bash
# Share an HTML file
npx lamabin --html index.html

# Share HTML, CSS, and JavaScript
npx lamabin --html index.html --css styles.css --js app.js --title "My Demo"

```

## Usage

### Basic Examples

**Share a single HTML file:**
```bash
npx lamabin --html index.html
```

**Share HTML with CSS and JavaScript:**
```bash
npx lamabin --html index.html --css styles.css --js app.js
```

**Add a title to your snippet:**
```bash
npx lamabin --html index.html --title "My Awesome Component"
```

**Read HTML from stdin:**
```bash
cat index.html | npx lamabin --stdin
```

**Mix stdin and files:**
```bash
cat index.html | npx lamabin --stdin --css styles.css --js app.js
```

### Advanced Examples

**Use with curl or wget output:**
```bash
curl https://example.com | npx lamabin --stdin --title "Example.com"
```

**Share build output:**
```bash
npm run build && npx lamabin --html dist/index.html --title "Build Output"
```

**Add metadata for tracking:**
```bash
npx lamabin --html demo.html --meta "project=myapp;version=1.0.0"
```

**Use custom API endpoint:**
```bash
npx lamabin --html index.html --api https://custom-domain.com
```

### Integration Examples

**In package.json scripts:**
```json
{
  "scripts": {
    "share": "lamabin --html dist/index.html --css dist/styles.css",
    "preview": "npm run build && npm run share"
  }
}
```

**In a shell script:**
```bash
#!/bin/bash
# Build and share
npm run build
URL=$(npx lamabin --html dist/index.html --title "Deploy Preview")
echo "Preview: $URL"
```

**With Git hooks:**
```bash
# .git/hooks/pre-push
npm run build
npx lamabin --html dist/index.html --title "Pre-push Preview"
```

**In CI/CD (GitHub Actions):**
```yaml
- name: Share preview
  run: |
    URL=$(npx lamabin --html dist/index.html --title "PR Preview")
    echo "Preview URL: $URL"
```

## Options

| Option | Description |
|--------|-------------|
| `--stdin` | Read HTML from stdin |
| `--html <file>` | Path to HTML file |
| `--css <file>` | Path to CSS file |
| `--js <file>` | Path to JavaScript file |
| `--title <title>` | Snippet title (optional) |
| `--api <url>` | API base URL (default: `https://lamabin.ai`) |
| `--meta <meta>` | Metadata in format `key=value;key2=value2` |
| `-h, --help` | Show help message |

## Output

**On success:**
- Prints the snippet URL to stdout
- Exits with code 0

```bash
$ npx lamabin --html index.html
https://lamabin.ai/p/sk_abc123xyz
```

**On error:**
- Prints error message to stderr
- Exits with non-zero code

```bash
$ npx lamabin --html notfound.html
Error reading file notfound.html: ENOENT: no such file or directory
```

## Snippet Limits

- **Maximum size:** 10MB per snippet
- **Retention:** 90 days
- **Rate limit:** 3 requests per second

## Requirements

- Node.js >= 18.0.0
- No external dependencies

## Use Cases

- 🎨 **Quick demos** - Share UI components or prototypes instantly
- 🐛 **Bug reports** - Provide live reproductions of issues
- 📚 **Code reviews** - Share code snippets with live preview
- 🤝 **Collaboration** - Quick sharing without accounts or setup
- 🤖 **AI workflows** - Let AI assistants share previews automatically
- 📖 **Documentation** - Interactive examples in docs
- 🎓 **Teaching** - Share coding examples with students

## Privacy & Security

- Snippets are public by default (anyone with the link can view)
- All snippets are sandboxed with Content Security Policy
- Network requests are blocked for security
- No tracking, no analytics, no cookies
- Snippets auto-delete after 90 days

## About LamaBin

LamaBin is a fast, secure HTML/CSS/JS snippet sharing service designed for developers and AI coding assistants. Think of it as a pastebin, but for live HTML previews.

**Features:**
- 🚀 Instant live preview
- 🔒 Sandboxed execution
- 🤖 AI-friendly API
- 📦 No signup required
- ⚡ Auto-save
- 🎨 Monaco Editor (VS Code editor)

**Links:**
- 🌐 Website: [lamabin.ai](https://lamabin.ai)
- 📦 npm: [npmjs.com/package/lamabin](https://www.npmjs.com/package/lamabin)
- 💻 GitHub: [github.com/tairov/lamabin-js](https://github.com/tairov/lamabin-js)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT © LamaBin

---

Made with 🦙 by the LamaBin team
