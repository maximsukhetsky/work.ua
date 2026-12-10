import type { City } from "@models/city";
import type { Salary } from "@models/vacancy";

const amountFormat = new Intl.NumberFormat("uk-UA");

// "25 000 – 35 000 грн", "від 25 000 грн", "до 35 000 грн"; null when there is no salary
export const formatSalary = (salary: Salary | null): string | null => {
  const formatAmount = (amount: number) => amountFormat.format(amount);

  if (!!salary?.from && !!salary.to) {
    return `${formatAmount(salary.from)} – ${formatAmount(salary.to)} грн`;
  }

  if (salary?.from) {
    return `від ${formatAmount(salary.from)} грн`;
  }

  if (salary?.to) {
    return `до ${formatAmount(salary.to)} грн`;
  }

  return null;
};

// "Київ · Віддалено", "Київ", "Віддалено" or null when neither is known
export const formatLocation = (city: City | null, remote: boolean) => {
  if (city && remote) {
    return `${city.name} · Віддалено`;
  }

  if (city) {
    return city.name;
  }

  return remote ? "Віддалено" : null;
};
