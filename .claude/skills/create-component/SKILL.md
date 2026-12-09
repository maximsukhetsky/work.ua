---
name: create-component
description: Create a component with an SCSS module. Arguments - group folder, component name
argument-hint: <GroupFolder> <ComponentName>
disable-model-invocation: true
allowed-tools: Read, Write, Glob
---

## Create component

Create the component `$1` in its own folder `src/components/$0/$1/`.

`$0` is the group folder relative to `src/components/`: `UI` + `Button` → `src/components/UI/Button/`. If `$0` already starts with `src/` or `src/components/`, don't repeat the prefix. If `$0` already ends with `$1`, don't add the component folder twice.

### Before creating

- The name must be in PascalCase. If it isn't, convert it and say so.
- Every folder in the path is in PascalCase; acronyms stay uppercase (`UI`, not `Ui`). If a folder isn't, convert it and say so.
- Match the case of existing folders (`UI`, not `ui`): macOS ignores case, but git and Vercel's Linux build don't.
- If `src/components/$0/$1/$1.tsx` already exists, create nothing, stop and ask.

```
src/components/$0/$1/
├── $1.tsx
└── $1.module.scss
```

Do not create an `index.ts`.

### Rules

- The component is created without props. When props are needed, add `type $1Props = { ... }` (use `type`, not `interface`) and destructure them in the signature.
- Styles only through the adjacent SCSS module: `import styles from "./$1.module.scss"`.
- Classes through `const cn = classNames.bind(styles)`.
- The root class is the component name in kebab-case (`FavoriteButton` → `favorite-button`): replace `root-class` in both templates with it.
- Follow the conventions in CLAUDE.md.

### Template

```tsx
import classNames from "classnames/bind";
import styles from "./$1.module.scss";

const cn = classNames.bind(styles);

export const $1 = () => {
  return <div className={cn("root-class")}></div>;
};
```

```scss
.root-class {
}
```

After creating, briefly list the created files.
