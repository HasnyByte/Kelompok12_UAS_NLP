import { Badge } from "@/components/ui/badge";

const TECH_STACK = [
  "Next.js",
  "Tailwind CSS",
  "FastAPI",
  "PyTorch",
  "Hugging Face Transformers",
];

export function TechStackBadges() {
  return (
    <div className="flex flex-wrap gap-2">
      {TECH_STACK.map((tech) => (
        <Badge key={tech} variant="primary" size="lg">
          {tech}
        </Badge>
      ))}
    </div>
  );
}
