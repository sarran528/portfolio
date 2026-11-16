const ANGLES = [0, 60, 120]

// the real asterisk: three rounded bars crossing at the centre.
// CSS decides whether it is filled (logo) or outlined (big background one)
function Asterisk({ className }) {
    const bars = ANGLES.map(angle => (
        <rect
            key={angle}
            x="41" y="2" width="18" height="96" rx="8"
            transform={`rotate(${angle} 50 50)`}
        />
    ))

    return (
        <svg className={className} viewBox="0 0 100 100">
            <g className="star-stroke">{bars}</g>
            <g className="star-fill">{bars}</g>
        </svg>
    )
}

export default function EmployeeIDCard({ employee, company }) {
    return (
        <div className="eid-card">
            <svg className="eid-defs" aria-hidden="true">
                <defs>
                    <linearGradient id="eidLime" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f4ff9e" />
                        <stop offset="50%" stopColor="#cdf23f" />
                        <stop offset="100%" stopColor="#8ed400" />
                    </linearGradient>
                </defs>
            </svg>

            {/* background decorations */}
            <span className="eid-lime"></span>
            <span className="eid-circle"></span>
            <span className="eid-blue"></span>
            <Asterisk className="eid-big-star" />
            <span className="eid-slot"></span>

            {/* all the text sits in one column on top */}
            <div className="eid-content">
                <div className="eid-brand">
                    {company.logo ? (
                        <img className="eid-logo" src={company.logo} alt="" />
                    ) : (
                        <Asterisk className="eid-logo-star" />
                    )}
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
                        {employee.startDate} – {employee.endDate}
                    </p>
                </div>
            </div>
        </div>
    )
}
