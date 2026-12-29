// Runs the student's Python away from the page, so an endless loop cannot freeze it
importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');

const HARNESS = `
import builtins, contextlib, copy, io, json, traceback

class _Out(io.StringIO):
    def write(self, s):
        if self.tell() < 5000:
            super().write(s[:5000])
        return len(s)

def _error(e):
    lines = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == "<code>"]
    line = lines[-1] if lines else getattr(e, "lineno", None)
    text = f"{type(e).__name__}: {e}"
    return f"Line {line}: {text}" if line else text

def run(payload):
    job = json.loads(payload)
    feed = iter(job.get("stdin", "").splitlines())
    def fake_input(prompt=""):
        print(prompt, end="")
        try:
            line = next(feed)
        except StopIteration:
            raise EOFError("input() needs a value. Type it in the Input box, one per line.")
        print(line)
        return line

    env = {"__name__": "__main__", "input": fake_input}
    out, result = _Out(), {"tests": [], "error": None}
    with contextlib.redirect_stdout(out):
        try:
            exec(compile(job["code"], "<code>", "exec"), env)
        except BaseException as e:
            result["error"] = _error(e)
    result["output"] = out.getvalue()[:5000]

    if result["error"] is None and job.get("tests"):
        fn = env.get(job["fn"])
        if not callable(fn):
            result["error"] = f"Define a function named {job['fn']}."
        else:
            for args, expected in job["tests"]:
                try:
                    with contextlib.redirect_stdout(_Out()):
                        got = fn(*copy.deepcopy(args))
                    ok = type(got) is type(expected) and got == expected
                    result["tests"].append({"ok": ok, "got": repr(got)[:200]})
                except BaseException as e:
                    result["tests"].append({"ok": False, "got": _error(e)})
    return json.dumps(result)
`;

const ready = (async () => {
  const py = await loadPyodide();
  py.runPython(HARNESS);
  postMessage({ ready: true });
  return py;
})();
ready.catch(() => postMessage({ failed: true }));

onmessage = async e => {
  const py = await ready;
  const run = py.globals.get('run');
  postMessage({ result: JSON.parse(run(JSON.stringify(e.data))) });
  run.destroy();
};