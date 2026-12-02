import { useEffect, useState } from "react";
export function useRequest(loader, key = "") {
  const [state, setState] = useState({ data: null, loading: true, error: "" });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, loading: true, error: "" });
    loader({ signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted)
          setState({ data, loading: false, error: "" });
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setState({
            data: null,
            loading: false,
            error: error.message || "Ошибка загрузки.",
          });
      });
    return () => controller.abort();
  }, [loader, key, attempt]);
  return { ...state, retry: () => setAttempt((n) => n + 1) };
}
