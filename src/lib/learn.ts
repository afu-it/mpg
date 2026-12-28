export const SKILLS_REPO = "https://github.com/afu-it/malaysia-payment-gateway";

export function skillRepoUrl(skill: string): string {
  return `${SKILLS_REPO}/tree/main/${skill}`;
}

export function skillInstallCommand(skill: string): string {
  return `npx skills@latest add afu-it/malaysia-payment-gateway --skill ${skill}`;
}

export function agentPrompt(name: string, skill: string): string {
  return (
    `Use $${skill} to integrate ${name} in this project: hosted checkout, ` +
    `callback/redirect handling, webhook signature verification, and idempotent ` +
    `settlement, with tests. Do not unlock paid access from a redirect alone; ` +
    `keep secrets server-side.`
  );
}
