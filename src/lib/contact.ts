import { z } from "zod";

export const projectTypes = ["Portfolio website", "Business website", "Web application", "Recruitment or collaboration", "Other"] as const;
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Please use fewer than 100 characters."),
  email: z.string().trim().email("Please enter a valid email.").max(255),
  projectType: z.enum(projectTypes, { error: "Please choose a project type." }),
  message: z.string().trim().min(1, "Please tell me about your project.").max(3000, "Please use fewer than 3,000 characters."),
});
export function emailFallback(data: z.infer<typeof contactSchema>) {
  const valid = contactSchema.parse(data);
  return `mailto:vigneshg1512@gmail.com?subject=${encodeURIComponent(`${valid.projectType} — ${valid.name}`)}&body=${encodeURIComponent(`Name: ${valid.name}\nEmail: ${valid.email}\n\n${valid.message}`)}`;
}