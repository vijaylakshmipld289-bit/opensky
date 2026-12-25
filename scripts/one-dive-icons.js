const fs = require("node:fs");
const { Resvg } = require("@resvg/resvg-js");
const svg = fs.readFileSync("assets/one-dive.svg");
for (const [name, value] of [["one-dive", 512], ["one-dive-tray", 32]]) {
  const icon = new Resvg(svg, { fitTo: { mode: "width", value } });
  fs.writeFileSync("assets/" + name + ".png", icon.render().asPng());
}
