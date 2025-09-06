
const summaryData = [
    { title: "Total Appointments", value: 132 },
    { title: "Total Doctors", value: 24 },
    { title: "Health State", value: "Stable" },
    { title: "Reports", value: 58 },
];

export default function SummaryCards() {
    return (
        <div className="flex flex-wrap gap-4 justify-between mb-6">
            {summaryData.map((item, index) => (
                <div
                    key={index}
                    className="flex-1 min-w-[200px] bg-white shadow p-6"
                >
                    <div className="text-sm text-gray-500 mb-1">{item.title}</div>
                    <div className="text-3xl font-semibold text-primary">
                        {item.value}
                    </div>
                </div>
            ))}
        </div>
    );
}
