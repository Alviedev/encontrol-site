import prefixSelector from "postcss-prefix-selector";

// 98.css styles bare elements (body, button, h1, a...). Scope it to `.win98` so it only
// applies inside the old-desktop pieces, not to the rest of the site.
export default {
  plugins: [
    prefixSelector({
      prefix: ".win98",
      includeFiles: [/98\.css/],
      transform(prefix, selector, prefixed) {
        if (selector === "body") return prefix;
        // `.win98` sits on the .window itself, so class selectors must match it too
        if (selector.startsWith("."))
          return `${prefix}${selector}, ${prefixed}`;
        return prefixed;
      },
    }),
    // 98.css writes `@media (not(hover))`; the build's minifier needs `(not (hover))`
    {
      postcssPlugin: "fix-98css-media",
      AtRule: {
        media(rule) {
          rule.params = rule.params.replace("not(hover)", "not (hover)");
        },
      },
    },
  ],
};
