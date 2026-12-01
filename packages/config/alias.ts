import { registerHooks } from 'node:module';

// Node only reads package.json `imports` keys that start with '#', so '@/' needs this hook.
// '@/x' resolves to the importing file's own src/x, so each package keeps its own alias.
registerHooks({
  resolve(specifier, context, nextResolve) {
    const parent = context.parentURL ?? '';
    const src = parent.lastIndexOf('/src/');
    if (!specifier.startsWith('@/') || src === -1) return nextResolve(specifier, context);
    return nextResolve(parent.slice(0, src + '/src/'.length) + specifier.slice(2), context);
  },
});
