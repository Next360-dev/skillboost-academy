/**
 * eslint-plugin-ds.js
 *
 * Custom ESLint rules to enforce Design System constraints.
 * Add to your ESLint config:
 *
 * plugins: ['./eslint-plugin-ds.js'],
 * rules: {
 *   'ds/no-glass-in-dashboard': 'error',
 *   'ds/no-arbitrary-spacing': 'warn',
 *   'ds/no-direct-magicui': 'error',
 *   'ds/no-transition-all': 'warn',
 * }
 */

module.exports = {
  rules: {

    /**
     * RULE: no-glass-in-dashboard
     * Prevents glassmorphism classes from being used inside (dashboard) routes.
     *
     * Triggered by: "backdrop-blur", "backdrop-filter", "saturate", glass variant
     */
    "no-glass-in-dashboard": {
      meta: {
        type: "problem",
        docs: {
          description: "Glassmorphism is not allowed in dashboard routes.",
        },
      },
      create(context) {
        const isDashboardFile = context.getFilename().includes("/(dashboard)/")
          || context.getFilename().includes("/dashboard/");

        if (!isDashboardFile) return {};

        const GLASS_PATTERNS = [
          "backdrop-blur",
          "backdrop-filter",
          "saturate-",
          "variant=\"glass\"",
        ];

        return {
          Literal(node) {
            if (typeof node.value !== "string") return;
            for (const pattern of GLASS_PATTERNS) {
              if (node.value.includes(pattern)) {
                context.report({
                  node,
                  message: `Glassmorphism (${pattern}) is not allowed in dashboard routes. Use solid surface tokens instead.`,
                });
              }
            }
          },
        };
      },
    },

    /**
     * RULE: no-arbitrary-spacing
     * Warns when arbitrary Tailwind spacing values are used instead of scale tokens.
     * e.g. p-[13px], mt-[7px], gap-[11px]
     */
    "no-arbitrary-spacing": {
      meta: {
        type: "suggestion",
        docs: {
          description: "Use design token spacing scale instead of arbitrary values.",
        },
      },
      create(context) {
        const ARBITRARY_SPACING = /\b(p|m|px|py|pt|pb|pl|pr|mx|my|mt|mb|ml|mr|gap|space)-\[\d+px\]/;

        return {
          Literal(node) {
            if (typeof node.value !== "string") return;
            if (ARBITRARY_SPACING.test(node.value)) {
              context.report({
                node,
                message: `Arbitrary spacing detected. Use spacing scale tokens (space-1, space-2, ...) instead of "${node.value}".`,
              });
            }
          },
        };
      },
    },

    /**
     * RULE: no-direct-magicui
     * Prevents direct imports from @magicui or magic-ui packages in page/route files.
     * Magic UI must only be imported inside components/ds/ wrappers.
     */
    "no-direct-magicui": {
      meta: {
        type: "problem",
        docs: {
          description: "Import Magic UI components via design system wrappers only.",
        },
      },
      create(context) {
        const isWrapper = context.getFilename().includes("/components/ds/")
          || context.getFilename().includes("/components/magicui/");

        if (isWrapper) return {};

        return {
          ImportDeclaration(node) {
            const src = node.source.value;
            if (
              typeof src === "string" &&
              (src.includes("@magicui") || src.includes("magic-ui"))
            ) {
              context.report({
                node,
                message: `Direct Magic UI imports are not allowed outside components/ds/. Import from "@/components/ds" instead.`,
              });
            }
          },
        };
      },
    },

    /**
     * RULE: no-transition-all
     * Bans `transition: all` or Tailwind `transition` class without a specific property.
     * Forces explicit transition property targeting.
     */
    "no-transition-all": {
      meta: {
        type: "suggestion",
        docs: {
          description: "Avoid `transition: all`. Specify individual properties for performance.",
        },
      },
      create(context) {
        return {
          Literal(node) {
            if (typeof node.value !== "string") return;
            // Catches: "transition" (bare Tailwind class, catches the `transition` utility)
            // but not "transition-[transform,...]" which is fine
            if (
              node.value.split(" ").includes("transition") ||
              node.value.includes("transition: all")
            ) {
              context.report({
                node,
                message: `Avoid bare "transition" (which applies to all properties). Use "transition-[transform,opacity]" style instead.`,
              });
            }
          },
        };
      },
    },

  },
};
