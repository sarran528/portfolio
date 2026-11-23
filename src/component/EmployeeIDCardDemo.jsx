import EmployeeIDCard from "./EmployeeIDCard"

const employee = {
    name: "Aarav Mehta",
    role: "SENIOR PRODUCT DESIGNER",
    startDate: "Jan 2022",
    endDate: "Feb 2026",
    photo: "https://i.pravatar.cc/300?img=12",
}

const company = { name: "northwind", logo: "" }

export default function EmployeeIDCardDemo() {
    return (
        <div style={{ display: "flex", justifyContent: "center", padding: 60, background: "#d9d9db" }}>
            <div style={{ width: 380, height: 238, containerType: "inline-size" }}>
                <EmployeeIDCard employee={employee} company={company} />
            </div>
        </div>
    )
}
