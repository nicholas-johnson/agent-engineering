// The inbox page. It only talks to the BFF, which signs people in and calls the services.

const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
const limit = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 });
const when = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });
const state = { user: null, rows: [], selected: null, drafts: {} };

// Build elements with textContent, never innerHTML: suppliers write these messages, not us.
function el(tag, attributes = {}, ...children) {
  const element = document.createElement(tag);
  Object.assign(element, attributes);
  element.append(...children.filter((child) => child !== null && child !== undefined));
  return element;
}

async function api(path, options = {}) {
  const response = await fetch(path, { headers: { "Content-Type": "application/json" }, ...options });
  const body = await response.json();
  if (!response.ok) throw new Error(body.detail || response.statusText);
  return body;
}

async function start() {
  state.user = await api("/api/me");
  if (state.user) showInbox();
  else showSignIn();
}

async function showSignIn() {
  document.querySelector("#inbox").hidden = true;
  document.querySelector("#who").hidden = true;
  document.querySelector("#sign-in").hidden = false;
  const users = await api("/api/users");
  document.querySelector("#users").replaceChildren(
    ...users.map((user) =>
      el("button", { onclick: () => signIn(user.id) }, user.name,
        el("small", {}, `${user.role}, approves up to ${limit.format(user.approval_limit)}`)),
    ),
  );
}

async function signIn(id) {
  state.user = await api("/api/sign-in", { method: "POST", body: JSON.stringify({ user: id }) });
  showInbox();
}

function showInbox() {
  document.querySelector("#sign-in").hidden = true;
  document.querySelector("#inbox").hidden = false;
  document.querySelector("#who").hidden = false;
  document.querySelector("#who-name").textContent =
    `${state.user.name}, ${state.user.role.toLowerCase()} (up to ${limit.format(state.user.approval_limit)})`;
  refresh();
}

async function refresh() {
  state.rows = await api("/api/inbox");
  renderRows();
  renderDetail();
  // Messages are read in the background: look again until they're all done.
  if (state.rows.some((row) => row.status === "new" || row.status === "reading")) setTimeout(refresh, 1500);
}

function badge(row) {
  if (row.approval) return el("span", { className: "badge approved" }, "approved");
  if (row.status !== "done") return el("span", { className: `badge ${row.status}` }, row.status);
  return el("span", { className: `badge ${row.action}` }, row.action);
}

function renderRows() {
  const counts = {};
  for (const row of state.rows) counts[row.action || row.status] = (counts[row.action || row.status] || 0) + 1;
  document.querySelector("#summary").textContent = Object.entries(counts).map(([k, n]) => `${n} ${k}`).join(" · ");
  document.querySelector("#rows").replaceChildren(
    ...state.rows.map((row) =>
      el("tr", { className: row.id === state.selected ? "selected" : "", onclick: () => select(row.id) },
        el("td", { className: "when" }, when.format(new Date(row.received))),
        el("td", {}, row.from),
        el("td", {}, row.subject),
        el("td", {}, badge(row)),
        el("td", { className: "money" }, row.amount == null ? "" : money.format(row.amount)),
      ),
    ),
  );
}

async function select(id) {
  state.selected = id;
  renderRows();
  await renderDetail();
  // On a narrow screen the detail sits below the table.
  if (window.innerWidth < 1000) document.querySelector("#detail").scrollIntoView({ behavior: "smooth" });
}

async function renderDetail() {
  const row = state.rows.find((r) => r.id === state.selected);
  const detail = document.querySelector("#detail");
  if (!row) return;
  const message = await api(`/api/messages/${row.id}`);
  if (state.selected !== row.id) return;

  const fresh = el("div", {},
    el("h2", {}, row.subject),
    el("div", { className: "meta" }, `${row.from} · ${when.format(new Date(row.received))}`),
    el("p", {}, badge(row), row.amount == null ? "" : `  ${money.format(row.amount)}`, row.due ? `, due ${day.format(new Date(row.due))}` : ""),
    row.reasons.length ? el("ul", {}, ...row.reasons.map((reason) => el("li", {}, reason))) : null,
    actions(row),
    el("h3", {}, "The message"),
    el("pre", {}, message.text),
  );
  detail.replaceChildren(...fresh.childNodes);
}

function actions(row) {
  if (row.approval) return el("p", { className: "note" }, `Approved by ${row.approval.by}, ${when.format(new Date(row.approval.at))}.`);
  if (row.action === "reply") return (state.drafts[row.id] ||= draftArea(row));
  if (row.action !== "pay") return null;
  if (!row.can_approve) return el("p", { className: "note" }, "Over your approval limit: a finance manager must approve it.");
  const result = el("p", { className: "error" });
  const button = el("button", {
    onclick: async () => {
      button.disabled = true;
      try {
        await api(`/api/messages/${row.id}/approve`, { method: "POST" });
        await refresh();
      } catch (error) {
        result.textContent = error.message;
        button.disabled = false;
      }
    },
  }, "Approve for payment");
  return el("div", {}, button, result);
}

// The agent's draft arrives as server-sent events: what it looked up, then the reply, a few words at a time.
// fetch, not EventSource: EventSource reconnects by itself, which would run the agent (and spend tokens) again.
function draftArea(row) {
  const steps = el("ul", { className: "steps" });
  const reply = el("pre", { className: "draft", hidden: true });
  const note = el("p", { className: "note" });
  const button = el("button", {
    onclick: async () => {
      button.disabled = true;
      steps.replaceChildren();
      reply.textContent = note.textContent = "";
      reply.hidden = false;
      const response = await fetch(`/api/messages/${row.id}/draft`, { method: "POST" });
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += value;
        const events = buffer.split("\n\n");
        buffer = events.pop();
        for (const raw of events) {
          const update = JSON.parse(raw.replace(/^data: /, ""));
          if (update.type === "tool") steps.append(el("li", {}, `${update.name}(${Object.values(update.arguments).join(", ")})`));
          if (update.type === "text") reply.textContent += update.text;
          if (update.type === "done") note.textContent = `A draft for you to check and send: ${update.tokens.toLocaleString()} tokens.`;
        }
      }
      button.textContent = "Draft again";
      button.disabled = false;
    },
  }, "Draft a reply");
  return el("div", {}, button, steps, reply, note);
}

document.querySelector("#check").onclick = async () => {
  await api("/api/inbox/check", { method: "POST" });
  refresh();
};
document.querySelector("#switch").onclick = showSignIn;

start();
