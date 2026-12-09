import { Link } from "react-router-dom";
import { Ticket } from "lucide-react";
import { Section } from "@/components/ui/card";
import TicketsTable from "@/components/TicketsTable";
import { PageHeader, EmptyState } from "@/components/ui/page";
import { buttonStyles } from "@/components/ui/button";
import { useApp } from "@/store";
import { WHO_ME } from "@/lib/data";

export default function MyTickets() {
  const { tickets, role } = useApp();
  return (
    <>
      <PageHeader title="My tickets" description="Open one to see its status, conversation and SLA." />
      <Section>
        <TicketsTable
          rows={tickets.filter((t) => t.who === WHO_ME[role])}
          empty={
            <EmptyState
              icon={Ticket}
              title="No tickets yet"
              action={
                <Link to="/" className={buttonStyles({ variant: "primary", size: "sm" })}>
                  Ask CampusCare AI
                </Link>
              }
            >
              Describe the problem to CampusCare AI and it will find a fix or open a ticket for you.
            </EmptyState>
          }
        />
      </Section>
    </>
  );
}
