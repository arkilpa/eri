// Executa el Python (moonlit_sakura.py + flors.py) dins del navegador amb Pyodide
const BASE = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";
importScripts(BASE + "pyodide.js");
(async () => {
  try {
    const py = await loadPyodide({ indexURL: BASE });
    await py.loadPackage(["numpy", "pygame-ce"]);
    for (const f of ["moonlit_sakura.py", "flors.py"]) {
      const r = await fetch(f + "?v=4");
      if (!r.ok) throw new Error("No trobo " + f);
      py.FS.writeFile(f, await r.text());
    }
    py.runPython("import sys; sys.path.insert(0, '.')\nimport flors");
    const res = py.runPython("flors.crea()");
    const capes = res.toJs({ dict_converter: Object.fromEntries });
    res.destroy();
    postMessage({ capes });
  } catch (e) { postMessage({ error: String(e) }); }
})();
