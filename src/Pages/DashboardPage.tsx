import SummaryCards from "../Components/Dashboard/SummaryCards";
import AppointmentTable from "../Components/Dashboard/AppointmentTable";
import UpcomingAppointments from "../Components/Dashboard/UpcomingAppointments";

export default function DashboardPage() {
    return (
        <div className="p-6 min-h-screen font-poppins bg-b overflow-hidden">
            <SummaryCards />
            <div className="flex flex-col lg:flex-row gap-6 h-[600px]">
                <AppointmentTable />
                <UpcomingAppointments />
            </div>
        </div>
    );
}
