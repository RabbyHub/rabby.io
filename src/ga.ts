import ReactGA4 from "react-ga4";

const GA_MEASUREMENT_ID = "G-H8G6S9KCTX";

let isInitialized = false;
let hasAnalyticsConsent = false;
// Set once a page that shows secrets is opened; never cleared until reload.
let isDisabled = false;

const setGoogleAnalyticsDisabled = (disabled: boolean) => {
  if (typeof window !== "undefined") {
    (window as any)[`ga-disable-${GA_MEASUREMENT_ID}`] = disabled;
  }
};

setGoogleAnalyticsDisabled(true);

const initialize = () => {
  if (isInitialized) {
    return;
  }

  ReactGA4.initialize(GA_MEASUREMENT_ID, {
    gtagOptions: {
      send_page_view: false,
    },
  });
  isInitialized = true;
};

const canReport = () => {
  if (isDisabled || !hasAnalyticsConsent) {
    return false;
  }

  initialize();
  return true;
};

export const ga = {
  setAnalyticsConsent: (accepted: boolean) => {
    if (isDisabled) {
      return;
    }

    hasAnalyticsConsent = accepted;
    setGoogleAnalyticsDisabled(!accepted);

    if (accepted) {
      initialize();
    }
  },
  /**
   * Turn analytics off for the rest of this page load, whatever consent was
   * saved. If the GA script is already loaded, the ga-disable flag stops it
   * from sending anything.
   */
  disable: () => {
    isDisabled = true;
    hasAnalyticsConsent = false;
    setGoogleAnalyticsDisabled(true);
  },
  pageview: (path: string) => {
    if (!canReport()) {
      return;
    }

    ReactGA4.send({ hitType: "pageview", path });
  },
  event: (...params: Parameters<typeof ReactGA4.event>) => {
    if (!canReport()) {
      return;
    }

    ReactGA4.event(...params);
  },
};
