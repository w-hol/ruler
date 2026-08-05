# Repository guidance

- This is a dependency-free static site: keep runtime code in plain HTML, CSS, and ES modules.
- There is no build step or package install.
- Run the complete automated check with `node --test`.
- Device profiles use native pixel dimensions and physical diagonal inches; group aliases only when their display geometry is equivalent.
- Unknown or ambiguous displays must remain visibly marked `Needs setup` rather than silently claiming accuracy.
- GitHub Pages publishes the repository root from `main`.
