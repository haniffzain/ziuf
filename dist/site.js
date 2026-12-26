"use strict";
// Keep existing wiki deep links working after moving the wiki to its own directory.
(() => {
  const wikiIds = new Set(["home","principles","architecture","kernel","desktop","appearance","integration","bridge","ecosystems","connect","mode-manager","rage","privacy","tor","security","build","zorxr","zein","status","documentation"]);
  function preserveWikiLink() {
    const hash = location.hash.slice(1);
    const page = hash.split("--")[0];
    if (hash && wikiIds.has(page)) {
      location.replace("./wiki/" + location.search + location.hash);
    }
  }
  preserveWikiLink();
  window.addEventListener("hashchange", preserveWikiLink);
})();