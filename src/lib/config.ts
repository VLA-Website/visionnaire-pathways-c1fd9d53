// Web3Forms access key is a publishable identifier (it only routes submissions
// to the configured inbox). Overridable via VITE_WEB3FORMS_ACCESS_KEY.
export const WEB3FORMS_ACCESS_KEY =
  (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined) ||
  "a43e2457-8e26-4587-b459-e4c800bccedf";