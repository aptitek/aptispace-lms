import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import {
  AlertSnackbar,
  type AlertSnackbarItem,
  type AlertSnackbarSeverity,
} from "reapti";

type ToastInput = {
  readonly id?: string;
  readonly message: string;
  readonly title?: string;
  readonly severity?: AlertSnackbarSeverity;
  readonly durationMs?: number;
};

const ToastContext = createContext({
  pushToast: (_toast: ToastInput): void => {},
  dismissToast: (_id: string): void => {},
});

export function ToastProvider(props: { readonly children: ReactNode }) {
  const { i18n } = useTranslation();
  const [items, setItems] = useState<readonly AlertSnackbarItem[]>([]);
  const seqRef = useRef(0);

  const dismissToast = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback((toast: ToastInput) => {
    seqRef.current += 1;
    const id = toast.id ?? `toast-${seqRef.current}`;
    const nextItem: AlertSnackbarItem = {
      id,
      message: toast.message,
      ...(toast.title ? { title: toast.title } : {}),
      ...(toast.severity ? { severity: toast.severity } : { severity: "info" }),
      ...(toast.durationMs !== undefined
        ? { durationMs: toast.durationMs }
        : {}),
    };
    setItems((prev) => [...prev.filter((item) => item.id !== id), nextItem]);
  }, []);

  const value = useMemo(
    () => ({ pushToast, dismissToast }),
    [pushToast, dismissToast],
  );

  return (
    <ToastContext.Provider value={value}>
      {props.children}
      <AlertSnackbar
        items={items}
        placement="top-end"
        maxVisible={3}
        defaultDurationMs={3200}
        locale={i18n.language}
        onDismiss={dismissToast}
        dataTestId="app-toast-snackbar"
      />
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
