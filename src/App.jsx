import { TokenPreview } from './dev/TokenPreview'

// Temporary root: renders the design-token/UI-primitive visual-QA page until
// the real router/providers (infra_two_repo_cicd, auth_supabase, i18n tasks) land.
export function App() {
  return <TokenPreview />
}

export default App
