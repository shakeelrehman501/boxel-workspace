"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { SessionProvider } from "next-auth/react";
import { setupListeners } from "@reduxjs/toolkit/query";

import { makeStore } from "@/lib/redux/store/store";

export default function Providers({
  children,
}: {
  children: ReactNode;
}) {
  const [store] = useState(makeStore);

  useEffect(() => {
    return setupListeners(store.dispatch);
  }, [store]);

  return (
    <SessionProvider>
      <Provider store={store}>
        {children}
      </Provider>
    </SessionProvider>
  );
}
