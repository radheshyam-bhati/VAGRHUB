import { cn } from "@/lib/utils";

export const DATA_DISCLAIMER_TEXT =
  "Simulation only. All hospital names, capacities, and ratings are synthetic. Any resemblance to a real organization is coincidental, and no affiliation with or endorsement by any real hospital or health system is implied.";

interface DataDisclaimerProps {
  className?: string;
}

const DataDisclaimer = ({ className }: DataDisclaimerProps) => (
  <p
    role="note"
    data-testid="data-disclaimer"
    className={cn("text-xs leading-relaxed text-muted-foreground", className)}
  >
    {DATA_DISCLAIMER_TEXT}
  </p>
);

export default DataDisclaimer;
