Reduce the blur intensity on the left-side overlay in the "Why sequence matters" section on the homepage.

Current setting
- File: `src/routes/index.tsx`, statement-band overlay (around line 230)
- Current class: `backdrop-blur-xl`
- Current gradient: `linear-gradient(to right, rgba(20,21,21,0.92) 0%, rgba(20,21,21,0.75) 55%, rgba(20,21,21,0) 100%)`

Proposed change
- Replace `backdrop-blur-xl` with `backdrop-blur-md`.
- Keep the same gradient and width so text contrast stays consistent.

Replicable setting
- Use `backdrop-blur-md` for the same subtle blur on other sections.
- For even less blur, use `backdrop-blur-sm`; for more, use `backdrop-blur-lg` / `backdrop-blur-xl`.
- Pair it with the same gradient pattern when overlaying a busy background image behind text.