import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "柬埔寨国家";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "country_info",
    description: "返回 柬埔寨（Cambodia）的首都、人口（万）、货币、电话区号、顶级域与大洲。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Cambodia（柬埔寨）", capital: "金边", population_wan: 16770, currency: "KHR", phone_code: "855", tld: ".kh", continent: "亚洲" } }))(args),
  }));
}

export { apply, inject, name };
