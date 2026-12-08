import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  resolveSchoolInitials,
  type SchoolCatalogEntry,
} from "../../core/schools/catalog";

export function SchoolTile(props: {
  readonly school: SchoolCatalogEntry;
  readonly selected: boolean;
  readonly onSelect: (school: SchoolCatalogEntry) => void;
}) {
  const { t } = useTranslation();
  const [logoFailed, setLogoFailed] = useState(false);
  const { school, selected, onSelect } = props;
  const showLogo = Boolean(school.logoUrl) && !logoFailed;

  return (
    <button
      type="button"
      className="schools-tile-btn"
      aria-pressed={selected}
      data-selected={String(selected)}
      data-testid={`school-tile-${school.id}`}
      onClick={() => onSelect(school)}
    >
      <span className="schools-tile-visual">
        {showLogo ? (
          <img
            src={school.logoUrl}
            alt={t("schools.school_logo_alt", { name: school.name })}
            className="schools-tile-logo"
            onError={() => setLogoFailed(true)}
          />
        ) : (
          <span
            className="schools-tile-monogram"
            aria-hidden="true"
            data-testid={`school-fallback-${school.id}`}
          >
            {resolveSchoolInitials(school.name)}
          </span>
        )}
      </span>
      <span className="schools-tile-meta">
        <span className="schools-tile-name">{school.name}</span>
        <span className="schools-tile-city">{school.city}</span>
      </span>
    </button>
  );
}
