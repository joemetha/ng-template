import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import terser from '@rollup/plugin-terser';
import postcss from 'rollup-plugin-postcss';
import virtual from '@rollup/plugin-virtual';
import copy from 'rollup-plugin-copy';

export default {
  // Define the virtual module as the single entry point.
  input: 'entry',
  plugins: [
    // Create a virtual module named "entry" that imports polyfills and main in order.
    virtual({
      entry: `
        import './dist/bounded-context-template/browser/polyfills.js';
        import './dist/bounded-context-template/browser/main.js';
      `
    }),
    resolve(),
    commonjs(),
    postcss({
      extract: false,
      minimize: true
    }),
    terser(),
    copy({
      targets: [
        { src: 'src/bundles.json', dest: 'dist/bounded-context-template' },
        { src: 'demo.html', dest: 'dist/bounded-context-template' },
        {
          src: 'dist/bounded-context-template/browser/index-webcomponent.html',
          dest: 'dist/bounded-context-template',
          rename: 'index.html',
          transform: contents => {
            // Fix asset paths to point to browser folder
            return contents
              .toString()
              .replace(/href="favicon\.ico"/g, 'href="browser/favicon.ico"')
              .replace(/href="styles\.css"/g, 'href="browser/styles.css"')
              .replace(/href="([^"]+\.js)"/g, 'href="browser/$1"')
              .replace(/src="([^"]+\.js)"/g, 'src="browser/$1"');
          }
        }
      ]
    })
  ],
  output: [
    {
      dir: 'dist/bounded-context-template',
      entryFileNames: 'bundle.js',
      chunkFileNames: '[name].js',
      format: 'es',
      name: 'MyWebComponent'
    },
    {
      dir: 'dist/bounded-context-template',
      entryFileNames: 'bundle.de.js',
      chunkFileNames: '[name].de.js',
      format: 'es',
      name: 'MyWebComponent'
    },
    {
      dir: 'dist/bounded-context-template',
      entryFileNames: 'bundle.fr.js',
      chunkFileNames: '[name].fr.js',
      format: 'es',
      name: 'MyWebComponent'
    },
    {
      dir: 'dist/bounded-context-template',
      entryFileNames: 'bundle.en.js',
      chunkFileNames: '[name].en.js',
      format: 'es',
      name: 'MyWebComponent'
    }
  ]
};
