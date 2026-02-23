export type UiState = 'default' | 'hover' | 'active' | 'disabled' | 'loading' | 'error' | 'empty';

export function stateClasses(state: UiState): string[] {
  switch (state) {
    case 'hover':
      return ['shadow-md', 'ring-1', 'ring-[color:var(--primary)]'];
    case 'active':
      return ['ring-2', 'ring-[color:var(--primary)]'];
    case 'disabled':
      return ['opacity-50', 'pointer-events-none'];
    case 'loading':
      return ['animate-pulse'];
    case 'error':
      return ['border', 'border-[color:var(--danger)]'];
    case 'empty':
      return ['opacity-70', 'italic'];
    default:
      return [];
  }
}
