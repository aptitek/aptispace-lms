export interface ActionButtonProps {
  readonly label: string;
}

export function ActionButton({ label }: ActionButtonProps) {
  return <button type="button" className="app-shell">{label}</button>;
}
