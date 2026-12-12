export const launch = {
  automatic: process.env.NEXT_PUBLIC_LAUNCH_AUTO !== "false",
  delay: 9000,
  cooldown: 30 * 86400000,
  routes: ["/", "/coverage", "/about", "/students", "/business"],
  name: "senderplus-launch-interest",
  consent: "I agree to receive launch and service availability updates from Sender+.",
  version: "v1",
};

export async function registerInterest(form: HTMLFormElement) {
  const data = new URLSearchParams();
  new FormData(form).forEach((value, key) => data.set(key, String(value).trim()));
  data.set("page-path", location.pathname);
  const query = new URLSearchParams(location.search);
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = query.get(key);
    if (value) data.set(key, value.slice(0, 150));
  }
  const response = await fetch("/__forms.html", {
    method: "POST", body: data, redirect: "error",
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error("Registration failed");
}
