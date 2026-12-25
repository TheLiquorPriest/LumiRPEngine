// @bun
// src/studio/hud/proxy.ts
var localRpe = "http://127.0.0.1:7891";
var identifier = /^[a-zA-Z0-9_@.:-]{1,128}$/;
function playLink(link, turn) {
  const url = new URL(link, typeof location === "undefined" ? localRpe : location.href);
  if (!/^https?:$/.test(url.protocol) || url.username || url.password || !Number.isSafeInteger(turn) || turn < 0 || !/^#\/w\/[\w@.:-]+\/b\/[\w@.:-]+\/play(?:\?turn=\d+)?$/.test(url.hash))
    throw Error("Check your Studio link.");
  url.search = "";
  url.hash = url.hash.split("?")[0] + "?turn=" + turn;
  return url.href;
}
function parsePairing(address, seatId, registrationSecret) {
  const url = new URL(playLink(address, 0));
  const [, , worldId, , branchId] = url.hash.split("/");
  if (!identifier.test(worldId) || !identifier.test(branchId) || seatId && !identifier.test(seatId) || !registrationSecret.trim())
    throw Error("Check your pairing details.");
  url.hash = "";
  return { worldId, branchId, seatId: seatId || undefined, registrationSecret: registrationSecret.trim(), studioBase: url.href };
}
function createHudClient(base, send, initial) {
  const endpoint = new URL("/api/v1/hud/", base).href;
  let scope = initial;
  let token;
  let expiresAt = 0;
  let pending;
  async function exchange(input) {
    const { worldId, branchId, seatId, registrationSecret } = input;
    const res = await send(endpoint + "pair", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ worldId, branchId, seatId, registrationSecret })
    });
    if (!res.ok)
      throw Error("pair");
    const reply = await res.json();
    const automatic = !worldId && !branchId;
    if (reply.principalKind !== "hud_companion" || typeof reply.worldId !== "string" || !identifier.test(reply.worldId) || typeof reply.branchId !== "string" || !identifier.test(reply.branchId) || !automatic && (reply.worldId !== worldId || reply.branchId !== branchId) || (reply.seatId ?? undefined) !== seatId || !reply.token || !(reply.expiresAt > Date.now()))
      throw Error("pair");
    scope = { ...input, worldId: reply.worldId, branchId: reply.branchId };
    token = reply.token;
    expiresAt = reply.expiresAt;
  }
  function request(path, body) {
    const headers = { authorization: "Bearer " + token, "x-rpe-veil": "down", "content-type": "application/json" };
    return send(endpoint + path, { headers, method: body ? "POST" : "GET", body: body && JSON.stringify(body) });
  }
  function link(turn) {
    return playLink((scope.studioBase ?? new URL("/ui/", base).href) + "#/w/" + scope.worldId + "/b/" + scope.branchId + "/play", turn);
  }
  async function snapshot(input) {
    if (!input && !scope)
      throw Error("pair");
    if (input || !token || expiresAt <= Date.now())
      await exchange(input ?? scope);
    const { worldId, branchId } = scope;
    const query = "?" + new URLSearchParams({ worldId, branchId });
    const state = await request("state" + query);
    if (state.status === 401 || state.status === 403) {
      token = undefined;
      scope = undefined;
      throw Error("pair");
    }
    if (!state.ok)
      throw Error("offline");
    const data = await state.json();
    if (data.studioUrl.split("?")[0] !== "#/w/" + worldId + "/b/" + branchId + "/play")
      throw Error("pair");
    if (data.cast && data.cast.headSeq !== data.headSeq)
      throw Error("changed");
    return { ...data, studioUrl: link(data.headSeq) };
  }
  return {
    read(input) {
      if (pending && input)
        return pending.catch(() => {
          return;
        }).then(() => this.read(input));
      return pending ??= snapshot(input).finally(() => {
        pending = undefined;
      });
    },
    async castPage(cursor, headSeq) {
      if (!scope || !token || expiresAt <= Date.now())
        throw Error("pair");
      const response = await request("cast?" + new URLSearchParams({
        worldId: scope.worldId,
        branchId: scope.branchId,
        asOfStateSeq: String(headSeq),
        limit: "25",
        cursor
      }));
      if (!response.ok)
        throw Error(response.status === 409 ? "changed" : "unavailable");
      const data = await response.json();
      if (data.headSeq !== headSeq)
        throw Error("changed");
      return data;
    },
    async ask(question, expectedHeadSeq, studioUrl) {
      if (!scope || studioUrl !== link(expectedHeadSeq))
        throw Error("pair");
      if (!token || expiresAt <= Date.now())
        await exchange(scope);
      const response = await request("assistant/ask", { question, expectedHeadSeq });
      if (!response.ok)
        throw Error(response.status === 409 ? "changed" : "unavailable");
      return await response.json();
    }
  };
}
var tabTitle = "Story Companion";
var channel = "rpe.companion";
var stored = "rpe/registration.json";
function address(value) {
  const reg = value;
  if (typeof reg?.base !== "string" || typeof reg.key !== "string" || !reg.key || /[?#]/.test(reg.base))
    return;
  try {
    const url = new URL(reg.base);
    if (!/^https?:$/.test(url.protocol) || url.pathname !== "/" || url.username || url.password || !/^(?:localhost|\[::1\]|127(?:\.\d{1,3}){3})$/.test(url.hostname))
      return;
    return { ...reg, base: url.origin };
  } catch {
    return;
  }
}
function extension(send, userId, reg, path, data) {
  return send(reg.base + "/api/v1/ext/" + path, {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "content-type": "application/json", authorization: "Bearer " + reg.key, "x-rpe-user": userId }
  });
}
function upgrading(send, userId, reg, build, pairing) {
  let skew = false, checking, updating;
  async function start() {
    const response = await extension(send, userId, reg, "start", {});
    if (!response.ok)
      throw Error("unavailable");
    return response.json();
  }
  async function differs() {
    const info = await send(reg.base + "/api/v1/status", { method: "GET", headers: {} }).then((status) => status.ok ? status.json() : undefined).catch(() => {
      return;
    });
    const running = info?.build ?? info?.version ?? (await start()).build;
    return typeof running === "string" && !!running && running !== build;
  }
  const client = createHudClient(reg.base, async (url, options) => {
    const response = await send(url, options);
    if (response.status === 404) {
      checking ??= differs().finally(() => {
        checking = undefined;
      });
      if (await checking) {
        skew = true;
        throw Error("skew");
      }
    } else if (response.ok)
      skew = false;
    return response;
  }, pairing ?? { worldId: "", branchId: "", registrationSecret: reg.key, studioBase: reg.base + "/ui/" });
  async function restart() {
    if (!skew)
      throw Error("unavailable");
    const { token, build: running } = await start();
    if (typeof token !== "string" || !token || running === build)
      throw Error("unavailable");
    const post = (path) => send(reg.base + "/api/v1/" + path, { method: "POST", headers: { authorization: "Bearer " + token } });
    let result = await post("status/builds/restart");
    if (result.status === 404)
      result = await post("update");
    if (result.ok) {
      const { restart } = await result.json();
      if (["by hand", "waiting", "restarting", "off", "none"].includes(restart))
        return restart;
    }
    throw Error("unavailable");
  }
  client.update = () => updating ??= restart().finally(() => {
    updating = undefined;
  });
  return client;
}
function spindleBackendHelper(host, base = localRpe, registration, { build, hash } = { build: "dev" }) {
  const users = new Map;
  function state(userId) {
    let user = users.get(userId);
    if (!user) {
      if (users.size >= 64) {
        const first = users.keys().next().value;
        clearTimeout(users.get(first)?.retry);
        users.delete(first);
      }
      user = {};
      users.set(userId, user);
    }
    return user;
  }
  const send = async (url, options) => {
    const reply = await host.cors(url, options);
    return new Response(reply.status === 204 ? null : reply.body, { status: reply.status });
  };
  function announce(user, userId, reg) {
    if (!hash || users.get(userId) !== user || user.announced?.base === reg.base && user.announced.key === reg.key)
      return;
    user.announced = reg;
    clearTimeout(user.retry);
    const current = () => users.get(userId) === user && user.announced === reg;
    async function arrived(retry) {
      const response = await extension(send, userId, reg, "arrived", { hash });
      if (!retry || !current() || ![409, 503].includes(response.status))
        return;
      const { retryAfterMs, taken, user: owner, hash: digest } = await response.json();
      if (taken || !current() || owner != null && owner !== userId || digest != null && digest !== hash || !Number.isSafeInteger(retryAfterMs) || retryAfterMs < 0 || retryAfterMs > 2147483647)
        return;
      user.retry = setTimeout(() => {
        if (current())
          arrived(false).catch(() => {
            return;
          });
      }, retryAfterMs);
    }
    arrived(true).catch(() => {
      if (current())
        user.announced = undefined;
    });
  }
  async function register(user, userId, frontendSessionId, value) {
    const reg = address(value);
    if (!reg || reg.relay !== frontendSessionId || !host.userStorage || reg.connections != null && (!Array.isArray(reg.connections) || !reg.connections.every((c) => typeof c === "string")))
      throw Error("refused");
    const reply = await extension(send, userId, reg, "confirm", { relay: reg.relay, connections: reg.connections ?? [] });
    if (reply.status !== 404) {
      if (!reply.ok)
        throw Error("refused");
      const confirmed = await reply.json();
      if (confirmed.rpe !== "confirmed" || confirmed.user !== userId || confirmed.relay !== reg.relay)
        throw Error("refused");
    }
    if (users.get(userId) !== user)
      return;
    await host.userStorage.setJson(stored, { ...value, confirmed: true }, { userId });
    if (users.get(userId) !== user)
      return;
    user.client = undefined;
    host.sendToFrontend({ rpe: "registered", missing: [], build }, userId, { frontendSessionId });
    announce(user, userId, reg);
  }
  async function connect(user, userId) {
    const reg = address(await host.userStorage?.getJson(stored, { fallback: null, userId }));
    if (reg)
      announce(user, userId, reg);
    const explicit = await registration?.(userId).catch(() => {
      return;
    });
    const road = reg ?? (explicit && { base, key: explicit.registrationSecret });
    return road ? upgrading(send, userId, road, build, explicit) : createHudClient(base, send);
  }
  async function handle(msg, userId) {
    if (msg.action === "close")
      return host.ui.closeDrawer({ userId });
    if (msg.action === "open") {
      const tabs = await host.ui.getDrawerTabs({ userId });
      const tab = tabs.find((t) => t.extensionId === "lumi_rp_engine" && t.tabName === tabTitle);
      if (!tab)
        throw Error("unavailable");
      return host.ui.openDrawerTab(tab.id, { userId });
    }
    const user = state(userId);
    await user.registering;
    const client = user.client ??= connect(user, userId).catch((error) => {
      user.client = undefined;
      throw error;
    });
    if (msg.action === "cast" && typeof msg.cursor === "string" && msg.cursor.length <= 512 && typeof msg.turn === "number") {
      const companion = await client;
      if (!companion.castPage)
        throw Error("unavailable");
      return companion.castPage(msg.cursor, msg.turn);
    }
    if (msg.action === "read")
      return { ...await (await client).read(), transport: "relay" };
    if (msg.action === "update") {
      const companion = await client;
      if (companion.update)
        return companion.update();
      throw Error("unavailable");
    }
    if (msg.action === "pair" && msg.pairing) {
      const { worldId, branchId, seatId, registrationSecret, studioBase } = msg.pairing;
      if (typeof studioBase !== "string" || studioBase.length > 2048 || typeof registrationSecret !== "string" || registrationSecret.length > 4096 || typeof worldId !== "string" || typeof branchId !== "string" || seatId != null && typeof seatId !== "string")
        throw Error("pair");
      const binding = parsePairing(studioBase + "#/w/" + worldId + "/b/" + branchId + "/play", seatId ?? "", registrationSecret);
      return { ...await (await client).read(binding), transport: "relay" };
    }
    if (msg.action === "ask" && typeof msg.question === "string" && typeof msg.turn === "number" && typeof msg.link === "string")
      return (await client).ask(msg.question, msg.turn, msg.link);
    throw Error("unavailable");
  }
  const stop = host.onFrontendMessage((data, userId, frontendSessionId) => {
    const msg = data;
    if (userId && msg?.rpe === "register" && frontendSessionId) {
      const user = state(userId);
      user.registering = (user.registering ?? Promise.resolve()).then(() => register(user, userId, frontendSessionId, msg.registration)).catch(() => {
        if (users.get(userId) === user)
          host.sendToFrontend({ rpe: "refused", missing: [], why: "RPE could not confirm this registration." }, userId, { frontendSessionId });
      });
      return;
    }
    if (!userId || msg?.channel !== channel || typeof msg.id !== "string" || msg.id.length > 128)
      return;
    const reply = (payload) => host.sendToFrontend({ channel, id: msg.id, ...payload }, userId, frontendSessionId ? { frontendSessionId } : undefined);
    handle(msg, userId).then((value) => reply({ value }), (error) => reply({ error: ["pair", "changed", "unavailable", "skew"].includes(error?.message) ? error.message : "offline" }));
  });
  return () => {
    stop();
    for (const user of users.values())
      clearTimeout(user.retry);
    users.clear();
  };
}

// src/studio/hud/backend.ts
var teardown = spindleBackendHelper(spindle, localRpe, async (userId) => {
  const registration = await spindle.enclave.get("rpe.hud", userId);
  if (registration)
    return JSON.parse(registration);
}, { build: "f67beb45", hash: "598677d39a532c778a40dc971b3d59de2809b5a6f647a1eed5adfe85a350830f" });
export {
  teardown
};
