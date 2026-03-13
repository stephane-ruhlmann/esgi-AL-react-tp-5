import { useEffect, useState } from "react";

type LoadingState = "idle" | "loading" | "success" | "error";

type UseFetchResult<TData> = {
  data: TData;
  loadingState: LoadingState;
};

async function fetchData(url: string): Promise<unknown> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("error while fetching task");
  }
  const data = await response.json();
  return data;
}

type Options<TData> = {
  url: string;
  initialValue: TData;
};

export const useFetch = <TData>(
  options: Options<TData>,
): UseFetchResult<TData> => {
  const [data, setData] = useState<TData>(options.initialValue);
  const [loadingState, setLoadingState] = useState<LoadingState>("idle");

  useEffect(() => {
    setLoadingState("loading");
    fetchData(options.url)
      .then((responseData) => {
        setData(responseData as TData);
        setLoadingState("success");
      })
      .catch(() => {
        setLoadingState("error");
      });
  }, [options.url]);

  return { data, loadingState };
};
