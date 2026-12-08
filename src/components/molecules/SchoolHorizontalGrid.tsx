import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { ItemGrid, type ItemGridEntry } from "reapti";
import type { SchoolCatalogEntry } from "../../core/schools/catalog";
import { IconAddButton } from "../atoms/IconAddButton";
import { SchoolTile } from "../atoms/SchoolTile";

export function SchoolHorizontalGrid(props: {
  readonly schools: readonly SchoolCatalogEntry[];
  readonly selectedSchoolId: string | null;
  readonly onSelectSchool: (school: SchoolCatalogEntry) => void;
  readonly onAddSchool: () => void;
}) {
  const { t, i18n } = useTranslation();
  const { schools, selectedSchoolId, onSelectSchool, onAddSchool } = props;

  const entries = useMemo<readonly ItemGridEntry[]>(() => {
    const schoolItems: ItemGridEntry[] = schools.map((school) => ({
      id: school.id,
      label: school.name,
      content: (
        <SchoolTile
          school={school}
          selected={school.id === selectedSchoolId}
          onSelect={onSelectSchool}
        />
      ),
    }));

    const addItem: ItemGridEntry = {
      id: "add-school",
      label: t("schools.add_school_aria"),
      content: (
        <div className="schools-grid-add-slot">
          <IconAddButton
            ariaLabel={t("schools.add_school_aria")}
            dataTestId="add-school-btn"
            onClick={onAddSchool}
          />
        </div>
      ),
    };

    return [...schoolItems, addItem];
  }, [onAddSchool, onSelectSchool, schools, selectedSchoolId, t]);

  return (
    <ItemGrid
      items={entries}
      orientation="horizontal"
      tracks={1}
      collapsible={false}
      elevation={0}
      spacing="sm"
      locale={i18n.language}
      ariaLabel={t("schools.grid_aria")}
      className="schools-horizontal-grid"
      dataTestId="schools-item-grid"
    />
  );
}
