const upcomingAppointments = Array.from({ length: 6 }).map((_, i) => ({
    doctor: "Maduka",
    category: i % 2 === 0 ? "Cardiology" : "Neurology",
    date: `2025-06-${15 + i}`,
    time: `${10 + (i % 3)}:30 AM`,
    channelNo: `${200 + i}`,
}));

export default function UpcomingAppointments() {
    return (
        <div className="w-full lg:w-1/2 bg-white shadow p-4 flex flex-col">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Upcoming Appointments
            </h2>
            <div className="overflow-y-auto flex-grow pr-2 scrollbar-thin scrollbar-thumb-primary">
                {upcomingAppointments.map((item, idx) => (
                    <div
                        key={idx}
                        className="border-l-4 border-primary pl-4 mb-4 py-2 relative"
                    >
                        <div className="text-sm font-medium text-gray-800 mb-1">
                            Channel Number: {item.channelNo}
                        </div>
                        <p className="text-sm text-gray-600">Doctor: {item.doctor}</p>
                        <p className="text-sm text-gray-600">Category: {item.category}</p>
                        <p className="text-sm text-blue-600">
                            Date: {item.date} | Time: {item.time}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
