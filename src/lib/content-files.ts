import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import { collections } from "../content.config";

const CONTENT = join(import.meta.dirname, "../content");

export function splitFrontmatter(text: string): { frontmatter: unknown; body: string } {
  const [, yaml, body] = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(text)!;
  return { frontmatter: parse(yaml), body };
}

export const schemaOf = <C extends { schema?: unknown }>({ schema }: C) => schema as Extract<C["schema"], z.ZodType>;

function read<C extends { schema?: unknown }>(folder: string, collection: C) {
  const schema = schemaOf(collection);
  return readdirSync(join(CONTENT, folder)).map((file) => {
    const { frontmatter, body } = splitFrontmatter(readFileSync(join(CONTENT, folder, file), "utf8"));
    const { data, error } = schema.safeParse(frontmatter);
    if (error) throw new Error(`src/content/${folder}/${file}\n${z.prettifyError(error)}`);
    return { id: file.replace(/\.md$/, ""), data: data as z.output<typeof schema>, body };
  });
}

export const gatewayFiles = () => read("gateways", collections.gateways);
export const gatewayMsFiles = () => read("gateways-ms", collections.gatewaysMs);
export const postFiles = () => read("posts", collections.posts);
export const postMsFiles = () => read("posts-ms", collections.postsMs);
