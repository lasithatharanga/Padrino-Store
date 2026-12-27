import { useEffect, useState } from 'react';
import { loadList, saveList } from './saved.js';
import { Downloads } from '@ps5-react/core';

  // A hard cap on connections one file download may open. 0 / unset means the engine's own
  // default (64, plus host heuristics). A positive integer is a ceiling the pool never exceeds,
  // whatever the job asked for. Kept in settings.json beside the speed limit.
  var SETTINGS = "settings.json";
  var LIMITS = [0, 1, 2, 4, 8, 16, 32];
  var saved = loadList(SETTINGS, "settings").maxConnections;
  var maxConnections = Number.isInteger(saved) && saved > 0 ? Math.min(saved, 64) : 0;
  var listeners = /* @__PURE__ */ new Set();
  function apply() {
    try {
      if (typeof Downloads.setMaxConnections !== "function") {
        console.log("[max-connections] this engine has no connection cap; the setting is kept but does nothing");
        return;
      }
      Downloads.setMaxConnections(maxConnections);
    } catch (error) {
      console.log("[max-connections] not applied:", error.message);
    }
  }
  function setMaxConnections(limit) {
    if (!Number.isInteger(limit) || limit < 0) return;
    maxConnections = limit > 0 ? Math.min(limit, 64) : 0;
    const { maxConnections: _old, ...settings } = loadList(SETTINGS, "settings");
    saveList(SETTINGS, "settings", maxConnections ? { ...settings, maxConnections } : settings);
    apply();
    for (const listener of listeners) listener(maxConnections);
  }
  // What a download asks the engine for: the usual 64, or the cap when one is set.
  function downloadConnections(requested = 64) {
    return maxConnections > 0 ? Math.min(requested, maxConnections) : requested;
  }
  function getMaxConnections() {
    return maxConnections;
  }
  function useMaxConnections() {
    const [limit, setLimit] = (0, useState)(maxConnections);
    (0, useEffect)(() => {
      listeners.add(setLimit);
      return () => {
        listeners.delete(setLimit);
      };
    }, []);
    return limit;
  }
  apply();

export { LIMITS, downloadConnections, getMaxConnections, setMaxConnections, useMaxConnections };
