import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

// Render the actual component without loading Cloudflare or contacting FormSubmit.
const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null, ws: false },
  optimizeDeps: { noDiscovery: true },
});
after(() => vite.close());
const { default: HotelSite } = await vite.ssrLoadModule("/app/components/HotelSite.tsx");

for (const lang of ["en", "it", "de"]) {
  test(`${lang} keeps the hotel's contact details and request fields`, () => {
    const html = renderToStaticMarkup(createElement(HotelSite, { lang }));
    for (const link of [
      "#contact", "mailto:info@luispool.gr", "https://houses.luispoolmastichari.com/",
      "https://www.google.com/maps/search/?api=1&amp;query=Luis+Pool+Mastichari+Kos",
      lang === "it" ? "/menu/italian" : "/menu",
    ]) assert.ok(html.includes(`href="${link}"`), link);

    const forms = html.match(/<form\b[\s\S]*?<\/form>/g) ?? [];
    assert.equal(forms.length, 1);
    const [form] = forms;
    assert.match(form, /<form [^>]*action="https:\/\/formsubmit\.co\/info@luispool\.gr"/);
    assert.match(form, /<form [^>]*method="post"/i);
    assert.match(form, /<button [^>]*type="submit"/);
    const fields = Object.fromEntries([...form.matchAll(/<(?:input|select|textarea)\b[^>]*name="([^"]+)"[^>]*>/g)]
      .map(([tag, name]) => [name, tag]));
    const hidden = {
      _subject: "Luis Pool website availability request", _captcha: "false", _template: "table",
      _url: `https://luispoolmastichari.com/${lang}#contact`,
      _next: `https://luispoolmastichari.com/${lang}?sent=1#contact`,
    };
    for (const [name, value] of Object.entries(hidden)) {
      assert.match(fields[name], /type="hidden"/);
      assert.ok(fields[name].includes(`value="${value}"`), name);
    }
    assert.match(fields._honey, /tabindex="-1"/i);
    for (const name of ["name", "email", "arrival", "departure", "guests", "privacy_consent"]) {
      assert.match(fields[name], /\brequired\b/);
    }
    for (const name of ["phone", "preferred_stay", "message"]) {
      assert.doesNotMatch(fields[name], /\brequired\b/);
    }
    assert.match(fields.email, /type="email"/);
    assert.match(fields.arrival, /type="date"/);
    assert.match(fields.departure, /type="date"/);
    assert.match(fields.guests, /min="1" max="20"/);
    assert.match(fields.guests, /value="2"/);
    assert.match(fields.privacy_consent, /type="checkbox"/);
    assert.match(fields.privacy_consent, /value="yes"/);
    const options = [...form.matchAll(/<option>([^<]+)<\/option>/g)].map(match => match[1]);
    assert.deepEqual(options.slice(1), ["Luis Pool Studios", "Luis Pool Family", "Luis Pool Houses"]);
  });
}
