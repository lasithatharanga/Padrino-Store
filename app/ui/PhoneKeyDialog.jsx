import { jsx, jsxs } from 'react/jsx-runtime';
import { useEffect, useState } from 'react';
import { FocusScope, Text, View, motion } from '@ps5-react/core';
import { useT } from '../i18n/index.js';
import { maskKey, useDebridSettings } from '../state/debrid-settings.js';
import { holdRemote, releaseRemote, useRemotePage } from '../state/phone-control.js';
import { providerInfo } from '../state/debrid.js';
import { Button2 } from './Button.jsx';
import { QrCode } from './QrCode.jsx';
import { EASE_OUT } from './ease.js';
import { playNotify } from './sounds.js';

  var dialogEnter = { type: "tween", duration: 0.3, ease: EASE_OUT };

  // Scan the QR with a phone on the same network, paste the debrid key there, and the console
  // saves it. The server is held only while this dialog is open, unless Phone control is on.
  function PhoneKeyDialog({ onClose }) {
    const t2 = useT();
    const debrid = useDebridSettings();
    const page = useRemotePage();
    const [started] = (0, useState)(() => debrid.key);
    const saved = Boolean(debrid.key) && debrid.key !== started;
    const info = debrid.provider ? providerInfo(debrid.provider) : null;

    (0, useEffect)(() => {
      holdRemote();
      return () => {
        releaseRemote();
      };
    }, []);

    (0, useEffect)(() => {
      if (saved) playNotify();
    }, [saved]);

    const close = () => {
      onClose();
      return true;
    };

    let status = t2("settings.remoteWaiting");
    if (page.error) status = t2("settings.remoteFailed");
    else if (!page.url) status = t2("settings.remoteNoAddress");
    else if (page.status === "connected") status = t2("settings.remoteConnected");
    if (saved) status = t2("settings.debridKeyPhoneSaved", { key: maskKey(debrid.key) });

    return /* @__PURE__ */ (0, jsx)(FocusScope, { trap: true, autoFocus: true, onBack: close, onAction: () => true, children: /* @__PURE__ */ (0, jsx)(View, { style: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, zIndex: 50, alignItems: "center", justifyContent: "center", backgroundColor: "#121110f2" }, children: /* @__PURE__ */ (0, jsxs)(motion.View, { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: dialogEnter, style: { width: 1280, gap: 28, borderRadius: 18, borderWidth: 1, borderColor: "#e09f3e33", backgroundColor: "#1c1a17", padding: 48 }, children: [
      /* @__PURE__ */ (0, jsx)(Text, { style: { fontFamily: "Inter-Regular", fontSize: 36, color: "#f5f1ea", lineHeight: 48 }, children: t2("settings.debridKeyPhoneTitle", { provider: info ? info.name : "" }) }),
      /* @__PURE__ */ (0, jsxs)(View, { style: { flexDirection: "row", gap: 48, alignItems: "center" }, children: [
        page.url ? /* @__PURE__ */ (0, jsx)(QrCode, { value: page.url, size: 440 }) : /* @__PURE__ */ (0, jsx)(View, { style: { width: 440, height: 440, backgroundColor: "#121110", borderRadius: 12 } }),
        /* @__PURE__ */ (0, jsxs)(View, { style: { flex: 1, gap: 18 }, children: [
          /* @__PURE__ */ (0, jsx)(Text, { style: { fontFamily: "Inter-Regular", fontSize: 24, color: "#a39c92", lineHeight: 36 }, children: t2("settings.debridKeyPhoneHint") }),
          page.url ? /* @__PURE__ */ (0, jsx)(Text, { style: { fontFamily: "Inter-Regular", fontSize: 20, color: "#e09f3e", lineHeight: 30 }, children: page.url }) : null,
          /* @__PURE__ */ (0, jsx)(Text, { style: { fontFamily: "Inter-Regular", fontSize: 22, color: saved ? "#e09f3e" : "#f5f1ea", lineHeight: 32 }, children: status }),
          /* @__PURE__ */ (0, jsx)(Button2, { label: t2("settings.debridKeyPhoneClose"), onPress: onClose })
        ] })
      ] })
    ] }) }) });
  }

export { PhoneKeyDialog };
