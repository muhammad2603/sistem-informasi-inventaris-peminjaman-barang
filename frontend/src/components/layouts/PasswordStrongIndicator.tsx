type PasswordStrongIndicatorProps = {
    score: 0 | 1 | 2 | 3 | 4
}

const LEVEL_COLORS: Record<number, string> = {
    1: "bg-failed",
    2: "bg-state-weak",
    3: "bg-state-medium",
    4: "bg-state-strong",
}

const LEVEL_LABELS: Record<number, string> = {
    1: "Sangat Lemah",
    2: "Lemah",
    3: "Sedang",
    4: "Kuat",
}

export default function PasswordStrongIndicator({ score }: PasswordStrongIndicatorProps) {
    const activeColor = LEVEL_COLORS[score] ?? 'bg-state-pending'

    return (
        <div
            role="status"
            aria-label={score ? `Kekuatan password: ${LEVEL_LABELS[score]}` : "Kekuatan password belum dinilai."}
            className="flex gap-3.5 mt-1 h-2"
        >
            {[1, 2, 3, 4].map((level) => (
                <div
                    key={level}
                    className={`indicator flex-1 rounded-full transition-colors duration-150 ${(level <= score) ? activeColor : 'bg-state-pending'}`}
                ></div>
            ))}
        </div>
    )
}