import React, { useEffect } from "react";
import { App } from "./ui/App";
import "./style.scss";

// Ported from https://github.com/RabbyHub/vault-decryptor.
// Everything runs in the page: vault files and the password never leave the browser.
const VaultDecryptor = () => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Rabby Vault Decryptor";

    const referrer = document.createElement("meta");
    referrer.name = "referrer";
    referrer.content = "no-referrer";
    document.head.appendChild(referrer);

    return () => {
      document.title = prevTitle;
      referrer.remove();
    };
  }, []);

  return (
    <div className="vault-decryptor">
      <App />
    </div>
  );
};

export default VaultDecryptor;
