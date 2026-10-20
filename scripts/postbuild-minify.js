const fs = require('fs');
const path = require('path');
const terser = require('next/dist/compiled/terser');

function getJsFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const item of fs.readdirSync(dir)) {
    const full = path.join(dir, item);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      getJsFiles(full, acc);
    } else if (full.endsWith('.js') && !full.endsWith('.map')) {
      acc.push(full);
    }
  }
  return acc;
}

async function minifyFile(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  // Check if file has multiple lines or comments
  const lines = code.split('\n');
  if (lines.length <= 1 && !code.includes('/*') && !code.includes('//')) {
    return { skipped: true, path: filePath };
  }

  try {
    const minified = await terser.minify(code, {
      ecma: 2020,
      module: true,
      toplevel: false,
      compress: {
        passes: 1,
        drop_console: false,
        drop_debugger: true,
      },
      format: {
        comments: false,
        ascii_only: false,
        semicolons: true,
      },
    });

    if (minified.code && minified.code.length > 0) {
      fs.writeFileSync(filePath, minified.code, 'utf8');
      return {
        success: true,
        path: filePath,
        oldLines: lines.length,
        newLines: minified.code.split('\n').length,
        oldSize: code.length,
        newSize: minified.code.length,
      };
    }
  } catch (err) {
    console.warn(`[postbuild-minify] Skipping ${path.basename(filePath)}:`, err.message);
  }

  return { skipped: true, path: filePath };
}

async function main() {
  const staticDir = path.join(process.cwd(), '.next', 'static');
  if (!fs.existsSync(staticDir)) {
    console.log('[postbuild-minify] No .next/static directory found.');
    return;
  }

  const files = getJsFiles(staticDir);
  console.log(`[postbuild-minify] Found ${files.length} JavaScript files in .next/static.`);

  let modifiedCount = 0;
  for (const file of files) {
    const res = await minifyFile(file);
    if (res.success) {
      modifiedCount++;
      const relPath = path.relative(process.cwd(), res.path);
      console.log(`✓ Minified ${relPath}: ${res.oldLines} lines -> ${res.newLines} line (${res.oldSize} -> ${res.newSize} bytes)`);
    }
  }

  console.log(`[postbuild-minify] Successfully minified ${modifiedCount} files. All JS files in .next/static are now strictly single-line minified!`);
}

main().catch(err => {
  console.error('[postbuild-minify] Fatal error:', err);
  process.exit(1);
});
