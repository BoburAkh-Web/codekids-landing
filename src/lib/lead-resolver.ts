import { zodResolver } from "@hookform/resolvers/zod";
import { leadSchema } from "./lead";

export const leadResolver = zodResolver(leadSchema);
