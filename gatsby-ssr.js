/**
 * Implement Gatsby's SSR (Server Side Rendering) APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/ssr-apis/
 */

const React = require('react');
const { LangProvider } = require('./src/i18n');

exports.wrapRootElement = ({ element }) => React.createElement(LangProvider, null, element);

// Set the theme before first paint to avoid a flash of the wrong theme.
const setThemeScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

// Without JavaScript the loader never finishes: hide it and show the prerendered
// page content instead (see layout.js).
const noScriptCss =
  '.loader{display:none!important}body.hidden{overflow:auto!important}.prerendered-content{visibility:visible!important}';

exports.onRenderBody = ({ setHeadComponents, setPreBodyComponents }) => {
  setHeadComponents([
    React.createElement(
      'noscript',
      { key: 'noscript-show-content' },
      React.createElement('style', { dangerouslySetInnerHTML: { __html: noScriptCss } }),
    ),
  ]);
  setPreBodyComponents([
    React.createElement('script', {
      key: 'theme-no-flash',
      dangerouslySetInnerHTML: { __html: setThemeScript },
    }),
  ]);
};
