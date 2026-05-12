import {
  Banknote,
  BriefcaseBusiness,
  Clock3,
  Languages,
  UsersRound,
} from "lucide-react";
import type { QuickFacts } from "@/components/recruit/types";

export function getCountryFactCards(quickFacts: QuickFacts) {
  return [
    { label: "Currency", value: quickFacts.currency, icon: Banknote },
    { label: "Language", value: quickFacts.language, icon: Languages },
    { label: "Average Salary", value: quickFacts.avgSalary, icon: BriefcaseBusiness },
    { label: "Visa Time", value: quickFacts.visaTime, icon: Clock3 },
    { label: "Popular Roles", value: quickFacts.popularRoles, icon: UsersRound },
  ];
}
