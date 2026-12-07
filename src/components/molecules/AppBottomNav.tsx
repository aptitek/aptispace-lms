import { NavLink } from "react-router";
import { Icon } from "reapti";

interface AppBottomNavItem {
  readonly to: string;
  readonly label: string;
  readonly icon: string;
}

export function AppBottomNav(props: {
  readonly ariaLabel: string;
  readonly items: readonly AppBottomNavItem[];
}) {
  return (
    <nav
      aria-label={props.ariaLabel}
      className="app-bottom-nav"
      data-testid="app-bottom-nav"
    >
      {props.items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/"}
          className="app-bottom-nav-item"
        >
          <Icon name={item.icon} opticalSize={20} />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
