import { useCallback } from "react";
import "../../styles/schools.css";
import "../../styles/schools-timeline.css";
import { useToast } from "../../src/client/state/toast-context";
import {
  SchoolsDirectoryWorkspace,
  type SchoolsToastPayload,
} from "../../src/components/organisms/SchoolsDirectoryWorkspace";
import { DEV_SCHOOLS_CATALOG } from "../../src/core/schools/catalog";

export default function SchoolsRoute() {
  const { pushToast } = useToast();

  const handleNotify = useCallback(
    (toast: SchoolsToastPayload) => {
      pushToast({
        id: toast.id,
        message: toast.message,
        severity: "info",
      });
    },
    [pushToast],
  );

  return (
    <SchoolsDirectoryWorkspace
      schools={DEV_SCHOOLS_CATALOG}
      onNotify={handleNotify}
    />
  );
}
