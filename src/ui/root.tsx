import { StrictMode } from "react";

import { render, type Instance } from "ink";
import { Provider } from "react-redux";

import { PatternProvider } from "../context/pattern/pattern.tsx";
import { store } from "../store/store.ts";
import { Layout } from "./layout/layout.tsx";

export function Root() {
  return <Layout />;
}

/**
 * Warning! this is NOT a React component
 */
export function renderRoot(): Instance {
  return render(
    <StrictMode>
      <Provider store={store}>
        <PatternProvider>
          <Root />
        </PatternProvider>
      </Provider>
    </StrictMode>,
    {
      alternateScreen: true,
    },
  );
}
