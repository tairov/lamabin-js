#!/usr/bin/env node

import { readFileSync } from 'fs';
import { request as httpsRequest } from 'https';
import { request as httpRequest } from 'http';
import { StringDecoder } from 'string_decoder';

var options = {
  stdin: false,
  html: null,
  css: null,
  js: null,
  title: null,
  api: 'https://lamabin.ai',
  // api: 'http://localhost:3000',
  meta: null,
};


// Parse command line arguments
function parseArgs(args) {

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    
    switch (arg) {
      case '--stdin':
        options.stdin = true;
        break;
      case '--html':
        options.html = args[++i];
        break;
      case '--css':
        options.css = args[++i];
        break;
      case '--js':
        options.js = args[++i];
        break;
      case '--title':
        options.title = args[++i];
        break;
      case '--api':
        options.api = args[++i];
        break;
      case '--meta':
        options.meta = args[++i];
        break;
      case '--help':
      case '-h':
        printHelp();
        process.exit(0);
        break;
      default:
        if (arg.startsWith('--')) {
          console.error(`Unknown option: ${arg}`);
          process.exit(1);
        }
    }
  }

  return options;
}

// Print help
function printHelp() {
  console.log(`
LamaBin CLI - Publish HTML/CSS/JS snippets

USAGE:
  lamabin [OPTIONS]

OPTIONS:
  --stdin              Read HTML from stdin
  --html <file>        Path to HTML file
  --css <file>         Path to CSS file
  --js <file>          Path to JavaScript file
  --title <title>      Snippet title
  --api <url>          API base URL (default: https://lamabin.ai)
  --meta <meta>        Metadata in format key=value;key2=value2
  -h, --help           Show this help

EXAMPLES:
  # HTML from stdin
  cat index.html | lamabin --stdin --title "My Page"
  
  # Files
  lamabin --html index.html --css styles.css --js app.js --title "Widget"
  
  # Mix stdin and files
  cat index.html | lamabin --stdin --css styles.css --js app.js

  # With metadata
  lamabin --html index.html --meta "model=claude-3-opus;tool=cursor"
`);
}

// Read stdin
async function readStdin() {
  return new Promise((resolve, reject) => {
    let data = '';
    
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', chunk => {
      data += chunk;
    });
    
    process.stdin.on('end', () => {
      resolve(data);
    });
    
    process.stdin.on('error', reject);
  });
}

// Read file safely
function readFileSafe(path) {
  try {
    return readFileSync(path, 'utf8');
  } catch (error) {
    console.error(`Error reading file ${path}: ${error.message}`);
    process.exit(1);
  }
}

// Make HTTP/HTTPS request
function makeRequest(url, options) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const isHttps = urlObj.protocol === 'https:';
    const request = isHttps ? httpsRequest : httpRequest;
    
    const headers = options.headers || {};
    
    // Add Content-Length if body is provided
    if (options.body) {
      headers['Content-Length'] = Buffer.byteLength(options.body);
    }
    
    const reqOptions = {
      hostname: urlObj.hostname,
      port: urlObj.port || (isHttps ? 443 : 80),
      path: urlObj.pathname + urlObj.search,
      method: options.method || 'GET',
      headers,
    };
    
    const req = request(reqOptions, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          body: data,
        });
      });
    });
    
    req.on('error', reject);
    
    if (options.body) {
      req.write(options.body);
    }
    
    req.end();
  });
}

// Main function
async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    options.stdin = true;
  } else {
    options = parseArgs(args);
  }


  // Collect content
  let html = null;
  let css = null;
  let js = null;

  // HTML: stdin takes precedence
  if (options.stdin) {
    html = await readStdin();
  } else if (options.html) {
    html = readFileSafe(options.html);
  }

  // CSS and JS from files
  if (options.css) {
    css = readFileSafe(options.css);
  }
  if (options.js) {
    js = readFileSafe(options.js);
  }

  // Validate
  if (!html && !css && !js) {
    console.error('Error: At least one of --html, --css, or --js required');
    process.exit(1);
  }

  // Build request body
  const body = {};
  if (options.title) body.title = options.title;
  if (html) body.html = html;
  if (css) body.css = css;
  if (js) body.js = js;

  // Build headers
  const headers = {
    'Content-Type': 'application/json',
  };
  if (options.meta) {
    headers['X-Lamabin-Meta'] = options.meta;
  }

  // Send request
  try {
    const apiUrl = options.api.replace(/\/$/, ''); // Remove trailing slash
    const { statusCode, body: responseText } = await makeRequest(
      `${apiUrl}/api/snippets`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
      }
    );

    if (statusCode === 201) {
      const data = JSON.parse(responseText);
      console.log(data.url);
      process.exit(0);
    } else {
      const error = JSON.parse(responseText);
      console.error(`Error: ${error.detail || 'Failed to create snippet'}`);
      process.exit(1);
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

main();
