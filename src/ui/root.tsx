import type { Instance } from "ink";

import { StrictMode } from "react";
import { Provider } from "react-redux";
import { render } from "ink";

import { store } from "../store/store.ts";
import { App } from "./layout/layout.tsx";
import { PatternProvider } from "../context/pattern/pattern.tsx";

export function Root() {
  return <App />;
}

/**
 * Warning! this is NOT a React component
 */
export function renderRoot(): Instance {
  return render(
    (<StrictMode>
      <Provider store={store}>
        <PatternProvider>
          <Root />
        </PatternProvider>
      </Provider>
    </StrictMode>),
    {
      alternateScreen: true,
    },
  );
}
