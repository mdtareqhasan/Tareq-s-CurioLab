/* mountRefSection — mounts the ported reference route modules
   (practice / blueprints / cheatsheets) into their view containers.
   Same-section navigations (hub -> card -> card) are handled inside the
   module itself, so we only hide() when the section actually changes. */
import { makeContext } from "./ctx.js";

let active = null; // { section, mod, ctx }

export async function mountRefSection(section, id, sub) {
  const page = document.getElementById("view-" + section) || document.body;

  if (active && active.section !== section) unmountRefSection();

  const mod = await import("./" + section + ".js");
  if (mod.ready) {
    try {
      await mod.ready(id);
    } catch {
      /* ignore */
    }
  }
  const ctx = makeContext({ page });
  mod.show(ctx, id, sub);
  active = { section, mod, ctx };
}

/** Hide the active reference section and park its stage. */
export function unmountRefSection() {
  if (!active) return;
  try {
    active.mod.hide?.();
  } catch {
    /* ignore */
  }
  try {
    active.ctx.returnStage();
  } catch {
    /* ignore */
  }
  active = null;
}
