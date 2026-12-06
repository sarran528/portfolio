import sarranLogo from "../assets/logo/sarranLogo.png"

export default function EmployeeIDCard({ employee, company }) {
    return (
        <div className="eid-card">
            <img className="eid-bg-logo" src={sarranLogo} alt="" aria-hidden="true" />
            <span className="eid-slot"></span>
            <div className="eid-content">
                <div className="eid-brand">
                    {company.logo ? (
                        <img className="eid-logo" src={company.logo} alt="" />
                    ) : null}
                    <span className="eid-company">{company.name}</span>
                </div>
                <span className="eid-line"></span>
                <div className="eid-bottom">
                    <h3 className="eid-role">{employee.role}</h3>
                    <span className="eid-line eid-line-short"></span>
                    <p className="eid-dates">
                        <svg className="eid-cal" viewBox="0 0 24 24">
                            <rect x="3" y="5" width="18" height="16" rx="2" />
                            <path d="M3 10h18M8 3v4M16 3v4" />
                        </svg>
                        {employee.startDate} - {employee.endDate}
                    </p>
                </div>
            </div>
        </div>
    )
}
