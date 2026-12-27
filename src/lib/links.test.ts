import { expect, it } from "vitest";
import { linkFaults } from "./links";

const exists = (path: string) => ["/gateways/", "/logos/hitpay.svg"].includes(path);

it("accepts pages with a slash, files, anchors and other sites", () => {
  expect(linkFaults('<a href="/gateways/?sort=fee#top"><img src="/logos/hitpay.svg"> <a href="//cdn.example/x"> https://malaysiapg.com.my/gateways/', exists)).toEqual([]);
});

it("reports a link that would redirect", () => {
  expect(linkFaults('<a href="/gateways">', exists)).toEqual(["/gateways needs a slash at the end"]);
});

it("reports a link to a page that is not there, also when written in full", () => {
  expect(linkFaults("https://malaysiapg.com.my/gateway/bizappay/", exists)).toEqual(["/gateway/bizappay/ is not a page or file of this site"]);
});
